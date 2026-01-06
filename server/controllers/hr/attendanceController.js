const { Attendance, Employee } = require('../../models');
const { formatResponse, handleError, paginate } = require('../../utils/helpers');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');
const moment = require('moment');

const getAllAttendances = async (req, res) => {
  try {
    const { page = 1, limit = 10, employeeId, startDate, endDate, status } = req.query;
    const { offset, limit: queryLimit } = paginate(page, limit);

    const where = {};
    if (employeeId) where.employeeId = employeeId;
    if (status) where.status = status;
    if (startDate || endDate) {
      where.date = {};
      if (startDate) where.date[Op.gte] = startDate;
      if (endDate) where.date[Op.lte] = endDate;
    }

    const { count, rows } = await Attendance.findAndCountAll({
      where,
      include: [{ model: Employee, as: 'employee', attributes: ['id', 'employeeNumber', 'firstName', 'lastName'] }],
      limit: queryLimit,
      offset,
      order: [['date', 'DESC'], ['checkIn', 'DESC']]
    });

    res.json(formatResponse({
      items: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: queryLimit,
        pages: Math.ceil(count / queryLimit)
      }
    }, 'Attendances retrieved successfully'));
  } catch (error) {
    logger.error('Get attendances error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getAttendanceById = async (req, res) => {
  try {
    const { id } = req.params;
    const attendance = await Attendance.findByPk(id, {
      include: [{ model: Employee, as: 'employee' }]
    });

    if (!attendance) {
      return res.status(404).json(formatResponse(null, 'Attendance record not found', 404));
    }

    res.json(formatResponse(attendance, 'Attendance retrieved successfully'));
  } catch (error) {
    logger.error('Get attendance by ID error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const checkIn = async (req, res) => {
  try {
    const { employeeId } = req.body;
    const today = moment().format('YYYY-MM-DD');
    const now = new Date();

    // Check if already checked in today
    const existing = await Attendance.findOne({
      where: {
        employeeId,
        date: today
      }
    });

    if (existing && existing.checkIn) {
      return res.status(400).json(formatResponse(null, 'Already checked in today', 400));
    }

    // Determine if late (assuming 9 AM is standard start time)
    const standardStartTime = moment(today + ' 09:00:00');
    const isLate = moment(now).isAfter(standardStartTime);
    const status = isLate ? 'late' : 'present';

    let attendance;
    if (existing) {
      await existing.update({
        checkIn: now,
        status
      });
      attendance = await Attendance.findByPk(existing.id, {
        include: [{ model: Employee, as: 'employee' }]
      });
    } else {
      attendance = await Attendance.create({
        employeeId,
        date: today,
        checkIn: now,
        status
      });

      attendance = await Attendance.findByPk(attendance.id, {
        include: [{ model: Employee, as: 'employee' }]
      });
    }

    res.status(201).json(formatResponse(attendance, 'Check-in recorded successfully'));
  } catch (error) {
    logger.error('Check-in error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const checkOut = async (req, res) => {
  try {
    const { employeeId } = req.body;
    const today = moment().format('YYYY-MM-DD');
    const now = new Date();

    const attendance = await Attendance.findOne({
      where: {
        employeeId,
        date: today
      }
    });

    if (!attendance || !attendance.checkIn) {
      return res.status(400).json(formatResponse(null, 'No check-in record found for today', 400));
    }

    if (attendance.checkOut) {
      return res.status(400).json(formatResponse(null, 'Already checked out today', 400));
    }

    // Calculate hours worked
    const checkInTime = moment(attendance.checkIn);
    const checkOutTime = moment(now);
    const hoursWorked = checkOutTime.diff(checkInTime, 'hours', true);

    // Calculate overtime (assuming 8 hours is standard)
    const standardHours = 8;
    const overtimeHours = Math.max(0, hoursWorked - standardHours);

    await attendance.update({
      checkOut: now,
      hoursWorked: hoursWorked.toFixed(2),
      overtimeHours: overtimeHours.toFixed(2)
    });

    const updatedAttendance = await Attendance.findByPk(attendance.id, {
      include: [{ model: Employee, as: 'employee' }]
    });

    res.json(formatResponse(updatedAttendance, 'Check-out recorded successfully'));
  } catch (error) {
    logger.error('Check-out error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const createAttendance = async (req, res) => {
  try {
    const {
      employeeId,
      date,
      checkIn,
      checkOut,
      status,
      notes
    } = req.body;

    // Check if attendance already exists for this date
    const existing = await Attendance.findOne({
      where: { employeeId, date }
    });

    if (existing) {
      return res.status(400).json(formatResponse(null, 'Attendance record already exists for this date', 400));
    }

    // Calculate hours worked if both check-in and check-out are provided
    let hoursWorked = 0;
    let overtimeHours = 0;
    if (checkIn && checkOut) {
      const checkInTime = moment(checkIn);
      const checkOutTime = moment(checkOut);
      hoursWorked = checkOutTime.diff(checkInTime, 'hours', true);
      overtimeHours = Math.max(0, hoursWorked - 8);
    }

    const attendance = await Attendance.create({
      employeeId,
      date,
      checkIn: checkIn ? new Date(checkIn) : null,
      checkOut: checkOut ? new Date(checkOut) : null,
      hoursWorked: hoursWorked.toFixed(2),
      overtimeHours: overtimeHours.toFixed(2),
      status: status || 'present',
      notes
    });

    const createdAttendance = await Attendance.findByPk(attendance.id, {
      include: [{ model: Employee, as: 'employee' }]
    });

    res.status(201).json(formatResponse(createdAttendance, 'Attendance created successfully'));
  } catch (error) {
    logger.error('Create attendance error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const updateAttendance = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      checkIn,
      checkOut,
      status,
      notes
    } = req.body;

    const attendance = await Attendance.findByPk(id);
    if (!attendance) {
      return res.status(404).json(formatResponse(null, 'Attendance record not found', 404));
    }

    // Recalculate hours if both times are provided
    let hoursWorked = attendance.hoursWorked;
    let overtimeHours = attendance.overtimeHours;
    
    const checkInTime = checkIn ? moment(checkIn) : (attendance.checkIn ? moment(attendance.checkIn) : null);
    const checkOutTime = checkOut ? moment(checkOut) : (attendance.checkOut ? moment(attendance.checkOut) : null);

    if (checkInTime && checkOutTime) {
      hoursWorked = checkOutTime.diff(checkInTime, 'hours', true);
      overtimeHours = Math.max(0, hoursWorked - 8);
    }

    await attendance.update({
      checkIn: checkIn ? new Date(checkIn) : attendance.checkIn,
      checkOut: checkOut ? new Date(checkOut) : attendance.checkOut,
      hoursWorked: hoursWorked.toFixed(2),
      overtimeHours: overtimeHours.toFixed(2),
      status: status || attendance.status,
      notes: notes !== undefined ? notes : attendance.notes
    });

    const updatedAttendance = await Attendance.findByPk(id, {
      include: [{ model: Employee, as: 'employee' }]
    });

    res.json(formatResponse(updatedAttendance, 'Attendance updated successfully'));
  } catch (error) {
    logger.error('Update attendance error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getEmployeeAttendance = async (req, res) => {
  try {
    const { employeeId } = req.params;
    const { startDate, endDate } = req.query;

    const where = { employeeId };
    if (startDate || endDate) {
      where.date = {};
      if (startDate) where.date[Op.gte] = startDate;
      if (endDate) where.date[Op.lte] = endDate;
    }

    const attendances = await Attendance.findAll({
      where,
      order: [['date', 'DESC']]
    });

    // Calculate summary statistics
    const totalDays = attendances.length;
    const presentDays = attendances.filter(a => a.status === 'present' || a.status === 'late').length;
    const absentDays = attendances.filter(a => a.status === 'absent').length;
    const totalHours = attendances.reduce((sum, a) => sum + parseFloat(a.hoursWorked || 0), 0);
    const totalOvertime = attendances.reduce((sum, a) => sum + parseFloat(a.overtimeHours || 0), 0);

    res.json(formatResponse({
      attendances,
      summary: {
        totalDays,
        presentDays,
        absentDays,
        totalHours: totalHours.toFixed(2),
        totalOvertime: totalOvertime.toFixed(2)
      }
    }, 'Employee attendance retrieved successfully'));
  } catch (error) {
    logger.error('Get employee attendance error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

module.exports = {
  getAllAttendances,
  getAttendanceById,
  checkIn,
  checkOut,
  createAttendance,
  updateAttendance,
  getEmployeeAttendance
};
