const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const { promisify } = require('util');
const backupConfig = require('../config/backup');
const { sequelize } = require('../config/database');
const logger = require('../utils/logger');
const { getCurrentDateTime } = require('../utils/dateUtils');

const execAsync = promisify(exec);

const ensureBackupDirectory = () => {
  if (!fs.existsSync(backupConfig.path)) {
    fs.mkdirSync(backupConfig.path, { recursive: true });
  }
};

const createBackup = async () => {
  try {
    ensureBackupDirectory();
    
    const timestamp = getCurrentDateTime().replace(/[: ]/g, '-');
    const dbName = process.env.DB_NAME || 'vakem_db';
    const backupFileName = `backup_${dbName}_${timestamp}.sql`;
    const backupFilePath = path.join(backupConfig.path, backupFileName);

    const dbDialect = process.env.DB_DIALECT || 'postgres';
    
    let backupCommand;
    
    if (dbDialect === 'postgres') {
      const pgDumpPath = process.env.PG_DUMP_PATH || 'pg_dump';
      backupCommand = `${pgDumpPath} -h ${process.env.DB_HOST} -p ${process.env.DB_PORT} -U ${process.env.DB_USER} -d ${dbName} -F c -f "${backupFilePath}"`;
      
      // Set PGPASSWORD environment variable for non-interactive backup
      process.env.PGPASSWORD = process.env.DB_PASSWORD;
    } else if (dbDialect === 'mysql') {
      backupCommand = `mysqldump -h ${process.env.DB_HOST} -P ${process.env.DB_PORT} -u ${process.env.DB_USER} -p${process.env.DB_PASSWORD} ${dbName} > "${backupFilePath}"`;
    } else {
      throw new Error(`Unsupported database dialect: ${dbDialect}`);
    }

    await execAsync(backupCommand);
    
    logger.info(`Database backup created successfully: ${backupFileName}`);
    
    // Compress backup file
    if (fs.existsSync(backupFilePath)) {
      const compressedFile = `${backupFilePath}.gz`;
      await execAsync(`gzip "${backupFilePath}"`);
      logger.info(`Backup compressed: ${compressedFile}`);
      return { success: true, file: compressedFile };
    }
    
    return { success: true, file: backupFilePath };
  } catch (error) {
    logger.error('Backup failed:', error);
    return { success: false, error: error.message };
  }
};

const cleanupOldBackups = async () => {
  try {
    ensureBackupDirectory();
    
    const files = fs.readdirSync(backupConfig.path);
    const now = Date.now();
    const maxAge = backupConfig.retentionDays * 24 * 60 * 60 * 1000;
    
    let deletedCount = 0;
    
    for (const file of files) {
      const filePath = path.join(backupConfig.path, file);
      const stats = fs.statSync(filePath);
      const fileAge = now - stats.mtimeMs;
      
      if (fileAge > maxAge) {
        fs.unlinkSync(filePath);
        deletedCount++;
        logger.info(`Deleted old backup: ${file}`);
      }
    }
    
    if (deletedCount > 0) {
      logger.info(`Cleaned up ${deletedCount} old backup(s)`);
    }
    
    return { deletedCount };
  } catch (error) {
    logger.error('Backup cleanup failed:', error);
    return { deletedCount: 0, error: error.message };
  }
};

const listBackups = () => {
  try {
    ensureBackupDirectory();
    const files = fs.readdirSync(backupConfig.path)
      .filter(file => file.startsWith('backup_'))
      .map(file => {
        const filePath = path.join(backupConfig.path, file);
        const stats = fs.statSync(filePath);
        return {
          name: file,
          size: stats.size,
          created: stats.birthtime,
          modified: stats.mtime
        };
      })
      .sort((a, b) => b.modified - a.modified);
    
    return files;
  } catch (error) {
    logger.error('Failed to list backups:', error);
    return [];
  }
};

const restoreBackup = async (backupFileName) => {
  try {
    const backupFilePath = path.join(backupConfig.path, backupFileName);
    
    if (!fs.existsSync(backupFilePath)) {
      throw new Error(`Backup file not found: ${backupFileName}`);
    }
    
    const dbName = process.env.DB_NAME || 'vakem_db';
    const dbDialect = process.env.DB_DIALECT || 'postgres';
    
    let restoreCommand;
    
    if (dbDialect === 'postgres') {
      const pgRestorePath = process.env.PG_RESTORE_PATH || 'pg_restore';
      restoreCommand = `${pgRestorePath} -h ${process.env.DB_HOST} -p ${process.env.DB_PORT} -U ${process.env.DB_USER} -d ${dbName} -c "${backupFilePath}"`;
      process.env.PGPASSWORD = process.env.DB_PASSWORD;
    } else if (dbDialect === 'mysql') {
      restoreCommand = `mysql -h ${process.env.DB_HOST} -P ${process.env.DB_PORT} -u ${process.env.DB_USER} -p${process.env.DB_PASSWORD} ${dbName} < "${backupFilePath}"`;
    } else {
      throw new Error(`Unsupported database dialect: ${dbDialect}`);
    }
    
    await execAsync(restoreCommand);
    logger.info(`Database restored from backup: ${backupFileName}`);
    
    return { success: true };
  } catch (error) {
    logger.error('Backup restore failed:', error);
    return { success: false, error: error.message };
  }
};

module.exports = {
  createBackup,
  cleanupOldBackups,
  listBackups,
  restoreBackup
};
