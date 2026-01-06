const wifiConfig = require('../config/wifi');
const logger = require('../utils/logger');

const validateIP = (ip) => {
  if (!wifiConfig.allowedIPs || wifiConfig.allowedIPs.length === 0) {
    return true;
  }
  
  return wifiConfig.allowedIPs.includes(ip);
};

const getClientIP = (req) => {
  if (wifiConfig.trustProxy) {
    return req.headers['x-forwarded-for']?.split(',')[0] || 
           req.headers['x-real-ip'] || 
           req.connection.remoteAddress;
  }
  
  return req.connection.remoteAddress || req.ip;
};

const logNetworkAccess = (req, allowed) => {
  const ip = getClientIP(req);
  const logData = {
    ip,
    path: req.path,
    method: req.method,
    allowed,
    timestamp: new Date().toISOString()
  };
  
  if (!allowed) {
    logger.warn('Network access denied:', logData);
  }
};

module.exports = {
  validateIP,
  getClientIP,
  logNetworkAccess
};
