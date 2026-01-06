const { Leave, LeaveType, Employee, User } = require('../../models');
const { formatResponse, handleError, paginate } = require('../../utils/helpers');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');
const moment = require('moment');
const { STATUS } = require('../../utils/constants');

const getAllLeaves = async (req, res) => {
  try {
    const { page = 1, limit = 10, employeeId, leaveTypeId, status, startDate, endDate } = req.query;
    const { offset, limit: queryLimit } = paginate(page, limit);

    const where = {};
    if (employeeId) where.employeeId = employeeId;
    if (leaveTypeId) where.leaveTypeId = leaveTypeId;
    if (status) where.status = status;
    if (startDate || endDate) {
      where[Op.or] = [
        {
          startDate: {
            [Op.between]: [startDate || '1900-01-01', endDate || '2099-12-31']
          }
        },
        {
          endDate: {
            [Op.between]: [startDate || '1900-01-01', endDate || '2099-12-31']
          }
        }
      ];
    }

    const { count, rows } = await Leave.findAndCountAll({
      where,
      include: [
        { model: Employee, as: 'employee', attributes: ['id', 'employeeNumber', 'firstName', 'lastName'] },
        { model: LeaveType, as: 'leaveType' },
        { model: User, as: 'approver', attributes: ['id', 'firstName', 'lastName', 'email'], required: false }
      ],
      limit: queryLimit,
      offset,
      order: [['startDate', 'DESC']]
    });

    res.json(formatResponse({
      items: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: queryLimit,
        pages: Math.ceil(count / queryLimit)
      }
    }, 'Leaves retrieved successfully'));
  } catch (error) {
    logger.error('Get leaves error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getLeaveById = async (req, res) => {
  try {
    const { id } = req.params;
    const leave = await Leave.findByPk(id, {
      include: [
        { model: Employee, as: 'employee' },
        { model: LeaveType, as: 'leaveType' },
        { model: User, as: 'approver', attributes: ['id', 'firstName', 'lastName', 'email'], required: false }
      ]
    });

    if (!leave) {
      return res.status(404).json(formatResponse(null, 'Leave request not found', 404));
    }

    res.json(formatResponse(leave, 'Leave retrieved successfully'));
  } catch (error) {
    logger.error('Get leave by ID error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const createLeave = async (req, res) => {
  try {
    const {
      employeeId,
      leaveTypeId,
      startDate,
      endDate,
      reason
    } = req.body;

    // Validate dates
    if (moment(endDate).isBefore(startDate)) {
      return res.status(400).json(formatResponse(null, 'End date must be after start date', 400));
    }

    // Calculate days (excluding weekends)
    const start = moment(startDate);
    const end = moment(endDate);
    let days = 0;
    let current = start.clone();
    while (current.isSameOrBefore(end)) {
      if (current.day() !== 0 && current.day() !== 6) { // Exclude weekends
        days++;
      }
      current.add(1, 'day');
    }

    // Check leave type
    const leaveType = await LeaveType.findByPk(leaveTypeId);
    if (!leaveType) {
      return res.status(400).json(formatResponse(null, 'Invalid leave type', 400));
    }

    // Check leave balance
    const employeeLeaves = await Leave.findAll({
      where: {
        employeeId,
        leaveTypeId,
        status: { [Op.in]: ['approved', 'pending'] }
      }
    });

    const usedDays = employeeLeaves.reduce((sum, leave) => sum + parseFloat(leave.days), 0);
    const availableDays = leaveType.maxDays - usedDays;

    if (days > availableDays) {
      return res.status(400).json(formatResponse(null, `Insufficient leave balance. Available: ${availableDays} days`, 400));
    }

    // Check for overlapping leaves
    const overlapping = await Leave.findOne({
      where: {
        employeeId,
        status: { [Op.in]: ['pending', 'approved'] },
        [Op.or]: [
          {
            startDate: { [Op.between]: [startDate, endDate] }
          },
          {
            endDate: { [Op.between]: [startDate, endDate] }
          },
          {
            [Op.and]: [
              { startDate: { [Op.lte]: startDate } },
              { endDate: { [Op.gte]: endDate } }
            ]
          }
        ]
      }
    });

    if (overlapping) {
      return res.status(400).json(formatResponse(null, 'Leave request overlaps with existing leave', 400));
    }

    const leave = await Leave.create({
      employeeId,
      leaveTypeId,
      startDate,
      endDate,
      days: days.toFixed(2),
      reason,
      status: leaveType.requiresApproval ? STATUS.PENDING : STATUS.APPROVED
    });

    const createdLeave = await Leave.findByPk(leave.id, {
      include: [
        { model: Employee, as: 'employee' },
        { model: LeaveType, as: 'leaveType' }
      ]
    });

    res.status(201).json(formatResponse(createdLeave, 'Leave request created successfully'));
  } catch (error) {
    logger.error('Create leave error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const approveLeave = async (req, res) => {
  try {
    const { id } = req.params;
    const { comments } = req.body;

    const leave = await Leave.findByPk(id);
    if (!leave) {
      return res.status(404).json(formatResponse(null, 'Leave request not found', 404));
    }

    if (leave.status !== STATUS.PENDING) {
      return res.status(400).json(formatResponse(null, 'Leave request is not pending', 400));
    }

    await leave.update({
      status: STATUS.APPROVED,
      approvedBy: req.user.id,
      approvedAt: new Date(),
      comments: comments || leave.comments
    });

    const updatedLeave = await Leave.findByPk(id, {
      include: [
        { model: Employee, as: 'employee' },
        { model: LeaveType, as: 'leaveType' },
        { model: User, as: 'approver', attributes: ['id', 'firstName', 'lastName', 'email'] }
      ]
    });

    res.json(formatResponse(updatedLeave, 'Leave request approved successfully'));
  } catch (error) {
    logger.error('Approve leave error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const rejectLeave = async (req, res) => {
  try {
    const { id } = req.params;
    const { comments } = req.body;

    if (!comments) {
      return res.status(400).json(formatResponse(null, 'Rejection comments are required', 400));
    }

    const leave = await Leave.findByPk(id);
    if (!leave) {
      return res.status(404).json(formatResponse(null, 'Leave request not found', 404));
    }

    if (leave.status !== STATUS.PENDING) {
      return res.status(400).json(formatResponse(null, 'Leave request is not pending', 400));
    }

    await leave.update({
      status: STATUS.REJECTED,
      approvedBy: req.user.id,
      approvedAt: new Date(),
      comments
    });

    const updatedLeave = await Leave.findByPk(id, {
      include: [
        { model: Employee, as: 'employee' },
        { model: LeaveType, as: 'leaveType' },
        { model: User, as: 'approver', attributes: ['id', 'firstName', 'lastName', 'email'] }
      ]
    });

    res.json(formatResponse(updatedLeave, 'Leave request rejected successfully'));
  } catch (error) {
    logger.error('Reject leave error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const cancelLeave = async (req, res) => {
  try {
    const { id } = req.params;

    const leave = await Leave.findByPk(id);
    if (!leave) {
      return res.status(404).json(formatResponse(null, 'Leave request not found', 404));
    }

    if (leave.status !== STATUS.PENDING) {
      return res.status(400).json(formatResponse(null, 'Only pending leave requests can be cancelled', 400));
    }

    await leave.update({ status: STATUS.CANCELLED });

    res.json(formatResponse(leave, 'Leave request cancelled successfully'));
  } catch (error) {
    logger.error('Cancel leave error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getLeaveBalance = async (req, res) => {
  try {
    const { employeeId } = req.params;
    const { year } = req.query;
    const currentYear = year || moment().year();

    const leaveTypes = await LeaveType.findAll({ where: { status: 'active' } });
    const balances = [];

    for (const leaveType of leaveTypes) {
      const leaves = await Leave.findAll({
        where: {
          employeeId,
          leaveTypeId: leaveType.id,
          status: STATUS.APPROVED,
          startDate: {
            [Op.gte]: `${currentYear}-01-01`,
            [Op.lte]: `${currentYear}-12-31`
          }
        }
      });

      const usedDays = leaves.reduce((sum, leave) => sum + parseFloat(leave.days), 0);
      const availableDays = leaveType.maxDays - usedDays;

      balances.push({
        leaveType: {
          id: leaveType.id,
          name: leaveType.name,
          code: leaveType.code,
          maxDays: leaveType.maxDays
        },
        usedDays: usedDays.toFixed(2),
        availableDays: Math.max(0, availableDays).toFixed(2),
        totalDays: leaveType.maxDays
      });
    }

    res.json(formatResponse(balances, 'Leave balance retrieved successfully'));
  } catch (error) {
    logger.error('Get leave balance error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

module.exports = {
  getAllLeaves,
  getLeaveById,
  createLeave,
  approveLeave,
  rejectLeave,
  cancelLeave,
  getLeaveBalance
};
