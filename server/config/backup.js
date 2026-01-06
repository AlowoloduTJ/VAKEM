const config = require('./server');

module.exports = {
  interval: config.backupInterval,
  retentionDays: config.backupRetentionDays,
  path: config.backupPath,
  enabled: process.env.BACKUP_ENABLED !== 'false'
};
