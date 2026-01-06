const wifiConfig = require('../config/wifi');
const logger = require('../utils/logger');

const validateNetwork = (req, res, next) => {
  if (!wifiConfig.networkValidation) {
    return next();
  }

  const clientIP = req.ip || req.connection.remoteAddress || req.headers['x-forwarded-for'];
  
  if (wifiConfig.allowedIPs.length > 0 && !wifiConfig.allowedIPs.includes(clientIP)) {
    logger.warn(`Unauthorized network access attempt from IP: ${clientIP}`);
    return res.status(403).json({ message: 'Access denied from this network' });
  }

  next();
};

module.exports = validateNetwork;
