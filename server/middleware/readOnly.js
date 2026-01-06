const { checkRole } = require('./permissions');
const { ROLES } = require('../utils/constants');

const readOnlyAccess = (req, res, next) => {
  if (req.method !== 'GET') {
    const allowedRoles = [ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.MANAGER];
    
    if (!req.user || !allowedRoles.includes(req.user.role?.name)) {
      return res.status(403).json({ 
        message: 'Read-only access. Contact administrator for write permissions.' 
      });
    }
  }
  
  next();
};

module.exports = readOnlyAccess;
