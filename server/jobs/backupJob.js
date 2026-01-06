const cron = require('node-cron');
const { createBackup, cleanupOldBackups } = require('../services/backupService');
const { Backup } = require('../models/admin/Backup');
const backupConfig = require('../config/backup');
const logger = require('../utils/logger');
const fs = require('fs');
const path = require('path');

const runBackup = async () => {
  try {
    logger.info('Starting scheduled backup...');
    const result = await createBackup();
    
    if (result.success) {
      const stats = fs.statSync(result.file);
      await Backup.create({
        fileName: path.basename(result.file),
        filePath: result.file,
        fileSize: stats.size,
        backupType: 'automatic',
        status: 'success'
      });
      logger.info('Scheduled backup completed successfully');
    } else {
      await Backup.create({
        fileName: 'failed',
        filePath: '',
        fileSize: 0,
        backupType: 'automatic',
        status: 'failed'
      });
      logger.error('Scheduled backup failed');
    }

    // Cleanup old backups
    await cleanupOldBackups();
  } catch (error) {
    logger.error('Backup job error:', error);
  }
};

const startBackupJob = () => {
  if (!backupConfig.enabled) {
    logger.info('Backup job is disabled');
    return;
  }

  // Run backup every 30 minutes
  const intervalMs = backupConfig.interval || 1800000;
  const intervalMinutes = intervalMs / 60000;
  
  // Schedule backup using cron (every 30 minutes)
  cron.schedule(`*/${intervalMinutes} * * * *`, () => {
    runBackup();
  });

  // Also run immediately on startup
  runBackup();
  
  logger.info(`Backup job started - running every ${intervalMinutes} minutes`);
};

module.exports = { startBackupJob, runBackup };
