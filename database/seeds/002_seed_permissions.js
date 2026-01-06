const { Permission } = require('../../server/models/auth/Permission');
const { PERMISSIONS } = require('../../server/utils/constants');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const permissions = Object.values(PERMISSIONS).map(name => ({
      name,
      description: `Permission to ${name.replace(/_/g, ' ')}`
    }));

    for (const permission of permissions) {
      await Permission.findOrCreate({
        where: { name: permission.name },
        defaults: permission
      });
    }
  },

  down: async (queryInterface, Sequelize) => {
    await Permission.destroy({ where: {} });
  }
};
