const { LeaveType } = require('../../server/models/hr/LeaveType');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const leaveTypes = [
      {
        name: 'Annual Leave',
        maxDays: 21,
        description: 'Annual vacation leave'
      },
      {
        name: 'Sick Leave',
        maxDays: 10,
        description: 'Medical leave'
      },
      {
        name: 'Casual Leave',
        maxDays: 5,
        description: 'Casual leave for personal matters'
      },
      {
        name: 'Maternity Leave',
        maxDays: 90,
        description: 'Maternity leave for female employees'
      },
      {
        name: 'Paternity Leave',
        maxDays: 5,
        description: 'Paternity leave for male employees'
      },
      {
        name: 'Bereavement Leave',
        maxDays: 3,
        description: 'Leave for family bereavement'
      },
      {
        name: 'Study Leave',
        maxDays: 7,
        description: 'Leave for educational purposes'
      },
      {
        name: 'Unpaid Leave',
        maxDays: 0,
        description: 'Unpaid leave (no limit)'
      }
    ];

    for (const leaveType of leaveTypes) {
      await LeaveType.findOrCreate({
        where: { name: leaveType.name },
        defaults: leaveType
      });
    }
  },

  down: async (queryInterface, Sequelize) => {
    await LeaveType.destroy({ where: {} });
  }
};
