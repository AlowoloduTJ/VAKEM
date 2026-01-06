const { Attendance, Employee } = require('../../models');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');

const markAttendance = async (employeeId, attendanceData) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Check if attendance already marked
    const existing = await Attendance.findOne({
      where: {
        employeeId,
        date: {
          [Op.gte]: today,
          [Op.lt]: new Date(today.getTime() + 24 * 60 * 60 * 1000)
        }
      }
    });

    if (existing) {
      throw new Error('Attendance already marked for today');
    }

    return await Attendance.create({
      ...attendanceData,
      employeeId,
      date: today
    });
  } catch (error) {
    logger.error('Mark attendance error:', error);
    throw error;
  }
};

const getAttendanceReport = async (employeeId, startDate, endDate) => {
  try {
    const attendances = await Attendance.findAll({
      where: {
        employeeId,
        date: {
          [Op.between]: [startDate, endDate]
        }
      },
      include: [{ model: Employee, as: 'employee' }],
      order: [['date', 'DESC']]
    });

    const stats = {
      totalDays: attendances.length,
      present: attendances.filter(a => a.status === 'present').length,
      absent: attendances.filter(a => a.status === 'absent').length,
      late: attendances.filter(a => a.status === 'late').length,
      leave: attendances.filter(a => a.status === 'leave').length,
      overtimeHours: attendances.reduce((sum, a) => sum + parseFloat(a.overtimeHours || 0), 0)
    };

    return { attendances, stats };
  } catch (error) {
    logger.error('Get attendance report error:', error);
    throw error;
  }
};

module.exports = {
  markAttendance,
  getAttendanceReport
};
