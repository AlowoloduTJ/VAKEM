const { checkRole } = require('./permissions');
const { ROLES } = require('../utils/constants');

module.exports = checkRole(ROLES.SUPER_ADMIN, ROLES.ADMIN);
