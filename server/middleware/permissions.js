const { Permission } = require('../models/auth/Permission');
const logger = require('../utils/logger');

const checkPermission = (permissionName) => {
  return async (req, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).json({ message: 'Authentication required' });
      }

      const user = await req.user.reload({ include: [{ model: require('../models/auth/Role'), include: [Permission] }] });
      const role = user.role;
      
      if (!role) {
        return res.status(403).json({ message: 'No role assigned' });
      }

      const hasPermission = role.permissions?.some(p => p.name === permissionName);
      
      if (!hasPermission && role.name !== 'super_admin') {
        logger.warn(`Permission denied: ${req.user.email} attempted to access ${permissionName}`);
        return res.status(403).json({ message: 'Insufficient permissions' });
      }

      next();
    } catch (error) {
      logger.error('Permission check error:', error);
      return res.status(500).json({ message: 'Error checking permissions' });
    }
  };
};

const checkRole = (...roles) => {
  return async (req, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).json({ message: 'Authentication required' });
      }

      const user = await req.user.reload({ include: ['role'] });
      
      if (!user.role || !roles.includes(user.role.name)) {
        return res.status(403).json({ message: 'Insufficient role privileges' });
      }

      next();
    } catch (error) {
      logger.error('Role check error:', error);
      return res.status(500).json({ message: 'Error checking role' });
    }
  };
};

module.exports = { checkPermission, checkRole };
