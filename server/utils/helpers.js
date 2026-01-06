const crypto = require('crypto');

const generateId = () => {
  return crypto.randomBytes(16).toString('hex');
};

const generateCode = (prefix = '') => {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `${prefix}${timestamp}${random}`.toUpperCase();
};

const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  return input.trim().replace(/[<>]/g, '');
};

const paginate = (page = 1, limit = 10) => {
  const offset = (page - 1) * limit;
  return { offset, limit, page: parseInt(page), limit: parseInt(limit) };
};

const formatResponse = (data, message = 'Success', status = 200) => {
  return {
    status,
    message,
    data,
    timestamp: new Date().toISOString()
  };
};

const handleError = (error, defaultMessage = 'An error occurred') => {
  const message = error.message || defaultMessage;
  const status = error.status || 500;
  return { message, status, error: process.env.NODE_ENV === 'development' ? error.stack : undefined };
};

module.exports = {
  generateId,
  generateCode,
  sanitizeInput,
  paginate,
  formatResponse,
  handleError
};
