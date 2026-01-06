const { Role } = require('../../server/models/auth/Role');
const { ROLES } = require('../../server/utils/constants');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const roles = [
      { name: ROLES.SUPER_ADMIN, description: 'Super Administrator with full system access' },
      { name: ROLES.ADMIN, description: 'Administrator with management access' },
      { name: ROLES.MANAGER, description: 'Manager with department oversight' },
      { name: ROLES.WAREHOUSE_STAFF, description: 'Warehouse staff member' },
      { name: ROLES.PRODUCTION_STAFF, description: 'Production staff member' },
      { name: ROLES.HR_STAFF, description: 'HR staff member' },
      { name: ROLES.ACCOUNTANT, description: 'Accountant with financial access' },
      { name: ROLES.AUDITOR, description: 'Auditor with read-only access' },
      { name: ROLES.USER, description: 'Regular user with limited access' }
    ];

    for (const role of roles) {
      await Role.findOrCreate({
        where: { name: role.name },
        defaults: role
      });
    }
  },

  down: async (queryInterface, Sequelize) => {
    await Role.destroy({ where: {} });
  }
};
