require('dotenv').config();

module.exports = {
  port: process.env.PORT || 5000,
  env: process.env.NODE_ENV || 'development',
  serverUrl: process.env.SERVER_URL || 'http://localhost:5000',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:3000',
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '24h',
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET,
  jwtRefreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  sessionSecret: process.env.SESSION_SECRET,
  sessionMaxAge: parseInt(process.env.SESSION_MAX_AGE) || 86400000,
  bcryptRounds: parseInt(process.env.BCRYPT_ROUNDS) || 10,
  maxFileSize: parseInt(process.env.MAX_FILE_SIZE) || 10485760,
  uploadPath: process.env.UPLOAD_PATH || './uploads',
  allowedDocumentTypes: (process.env.ALLOWED_DOCUMENT_TYPES || 'xlsx,xls,docx').split(','),
  allowedImageTypes: (process.env.ALLOWED_IMAGE_TYPES || 'jpeg,jpg,png,pdf').split(','),
  backupInterval: parseInt(process.env.BACKUP_INTERVAL) || 1800000,
  backupRetentionDays: parseInt(process.env.BACKUP_RETENTION_DAYS) || 30,
  backupPath: process.env.BACKUP_PATH || './database/backups',
  rateLimitWindowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 900000,
  rateLimitMaxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100
};
