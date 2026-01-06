const { createBackup, cleanupOldBackups, listBackups, restoreBackup } = require('../../services/backupService');
const { Backup } = require('../../models/admin/Backup');
const { formatResponse, handleError } = require('../../utils/helpers');
const logger = require('../../utils/logger');
const fs = require('fs');
const path = require('path');

const createManualBackup = async (req, res) => {
  try {
    const result = await createBackup();
    
    if (result.success) {
      const stats = fs.statSync(result.file);
      await Backup.create({
        fileName: path.basename(result.file),
        filePath: result.file,
        fileSize: stats.size,
        backupType: 'manual',
        status: 'success',
        createdBy: req.user.id
      });
    }

    res.json(formatResponse(result, result.success ? 'Backup created successfully' : 'Backup failed'));
  } catch (error) {
    logger.error('Manual backup error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getBackups = async (req, res) => {
  try {
    const backups = await Backup.findAll({
      order: [['createdAt', 'DESC']],
      include: ['creator']
    });

    res.json(formatResponse(backups, 'Backups retrieved successfully'));
  } catch (error) {
    logger.error('Get backups error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const restoreFromBackup = async (req, res) => {
  try {
    const { backupId } = req.params;
    const backup = await Backup.findByPk(backupId);

    if (!backup) {
      return res.status(404).json(formatResponse(null, 'Backup not found', 404));
    }

    const result = await restoreBackup(backup.fileName);
    res.json(formatResponse(result, result.success ? 'Backup restored successfully' : 'Restore failed'));
  } catch (error) {
    logger.error('Restore backup error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const cleanupBackups = async (req, res) => {
  try {
    const result = await cleanupOldBackups();
    res.json(formatResponse(result, 'Backup cleanup completed'));
  } catch (error) {
    logger.error('Backup cleanup error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

module.exports = {
  createManualBackup,
  getBackups,
  restoreFromBackup,
  cleanupBackups
};
