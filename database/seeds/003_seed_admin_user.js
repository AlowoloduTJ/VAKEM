const { User } = require('../../server/models/auth/User');
const { Role } = require('../../server/models/auth/Role');
const { ROLES } = require('../../server/utils/constants');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const adminRole = await Role.findOne({ where: { name: ROLES.SUPER_ADMIN } });
    
    if (adminRole) {
      await User.findOrCreate({
        where: { email: 'admin@vakem.com' },
        defaults: {
          email: 'admin@vakem.com',
          password: 'Admin@123', // Should be changed on first login
          firstName: 'System',
          lastName: 'Administrator',
          roleId: adminRole.id,
          status: 'active'
        }
      });
    }
  },

  down: async (queryInterface, Sequelize) => {
    await User.destroy({ where: { email: 'admin@vakem.com' } });
  }
};
