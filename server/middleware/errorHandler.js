const logger = require('../utils/logger');
const { formatResponse, handleError } = require('../utils/helpers');

const errorHandler = (err, req, res, next) => {
  logger.error('Error:', {
    error: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
    userId: req.user?.id
  });

  const error = handleError(err, 'An unexpected error occurred');
  
  res.status(error.status).json(formatResponse(null, error.message, error.status));
};

const notFoundHandler = (req, res) => {
  res.status(404).json(formatResponse(null, 'Route not found', 404));
};

module.exports = { errorHandler, notFoundHandler };
