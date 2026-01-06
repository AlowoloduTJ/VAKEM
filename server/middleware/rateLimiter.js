const rateLimit = require('express-rate-limit');
const config = require('../config/server');

const createRateLimiter = (windowMs, maxRequests, message) => {
  return rateLimit({
    windowMs: windowMs || config.rateLimitWindowMs,
    max: maxRequests || config.rateLimitMaxRequests,
    message: message || 'Too many requests from this IP, please try again later.',
    standardHeaders: true,
    legacyHeaders: false
  });
};

const apiLimiter = createRateLimiter();
const authLimiter = createRateLimiter(15 * 60 * 1000, 5, 'Too many login attempts, please try again after 15 minutes.');
const uploadLimiter = createRateLimiter(60 * 60 * 1000, 50, 'Too many upload requests, please try again later.');

module.exports = {
  apiLimiter,
  authLimiter,
  uploadLimiter
};
