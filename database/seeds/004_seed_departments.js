const { Department } = require('../../server/models/hr/Department');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const departments = [
      {
        name: 'Administration',
        code: 'ADMIN',
        description: 'Administrative department'
      },
      {
        name: 'Warehouse',
        code: 'WH',
        description: 'Warehouse operations department'
      },
      {
        name: 'Production',
        code: 'PROD',
        description: 'Production department'
      },
      {
        name: 'Human Resources',
        code: 'HR',
        description: 'Human resources department'
      },
      {
        name: 'Finance',
        code: 'FIN',
        description: 'Finance and accounting department'
      },
      {
        name: 'Sales & Marketing',
        code: 'SALES',
        description: 'Sales and marketing department'
      },
      {
        name: 'Quality Control',
        code: 'QC',
        description: 'Quality control department'
      },
      {
        name: 'IT',
        code: 'IT',
        description: 'Information technology department'
      }
    ];

    for (const dept of departments) {
      await Department.findOrCreate({
        where: { code: dept.code },
        defaults: dept
      });
    }
  },

  down: async (queryInterface, Sequelize) => {
    await Department.destroy({ where: {} });
  }
};
