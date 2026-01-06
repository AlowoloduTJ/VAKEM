const { Leave, LeaveType, Employee } = require('../../models');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');

const createLeaveRequest = async (leaveData, employeeId) => {
  try {
    // Check leave balance
    const leaveType = await LeaveType.findByPk(leaveData.leaveTypeId);
    if (!leaveType) {
      throw new Error('Leave type not found');
    }

    const existingLeaves = await Leave.findAll({
      where: {
        employeeId,
        leaveTypeId: leaveData.leaveTypeId,
        status: { [Op.in]: ['pending', 'approved'] }
      }
    });

    const usedDays = existingLeaves.reduce((sum, l) => {
      const start = new Date(l.startDate);
      const end = new Date(l.endDate);
      const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
      return sum + days;
    }, 0);

    const requestedDays = Math.ceil((new Date(leaveData.endDate) - new Date(leaveData.startDate)) / (1000 * 60 * 60 * 24)) + 1;

    if (usedDays + requestedDays > leaveType.maxDays) {
      throw new Error('Insufficient leave balance');
    }

    return await Leave.create({
      ...leaveData,
      employeeId,
      status: 'pending'
    });
  } catch (error) {
    logger.error('Create leave request error:', error);
    throw error;
  }
};

const approveLeave = async (leaveId, userId) => {
  try {
    const leave = await Leave.findByPk(leaveId);

    if (!leave) {
      throw new Error('Leave request not found');
    }

    await leave.update({
      status: 'approved',
      approvedBy: userId,
      approvalDate: new Date()
    });

    return leave;
  } catch (error) {
    logger.error('Approve leave error:', error);
    throw error;
  }
};

const getLeaveBalance = async (employeeId) => {
  try {
    const leaveTypes = await LeaveType.findAll({ where: { isActive: true } });
    const balances = [];

    for (const type of leaveTypes) {
      const leaves = await Leave.findAll({
        where: {
          employeeId,
          leaveTypeId: type.id,
          status: 'approved'
        }
      });

      const usedDays = leaves.reduce((sum, l) => {
        const start = new Date(l.startDate);
        const end = new Date(l.endDate);
        const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
        return sum + days;
      }, 0);

      balances.push({
        leaveType: type.name,
        totalDays: type.maxDays,
        usedDays,
        remainingDays: type.maxDays - usedDays
      });
    }

    return balances;
  } catch (error) {
    logger.error('Get leave balance error:', error);
    throw error;
  }
};

module.exports = {
  createLeaveRequest,
  approveLeave,
  getLeaveBalance
};
