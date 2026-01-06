const logger = require('../utils/logger');
const { AuditTrail } = require('../models/audit/AuditTrail');

const auditLog = async (req, res, next) => {
  const originalSend = res.send;
  
  res.send = function (data) {
    res.send = originalSend;
    
    if (req.user && req.method !== 'GET') {
      const auditData = {
        userId: req.user.id,
        action: `${req.method} ${req.path}`,
        resource: req.path,
        method: req.method,
        ipAddress: req.ip || req.connection.remoteAddress,
        userAgent: req.get('user-agent'),
        statusCode: res.statusCode,
        requestBody: req.method !== 'GET' ? JSON.stringify(req.body) : null,
        responseStatus: res.statusCode
      };

      AuditTrail.create(auditData).catch(err => {
        logger.error('Failed to create audit trail:', err);
      });
    }
    
    return res.send(data);
  };
  
  next();
};

module.exports = auditLog;
