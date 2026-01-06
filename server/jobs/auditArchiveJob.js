const cron = require('node-cron');
const { AuditTrail } = require('../models');
const { Op } = require('sequelize');
const logger = require('../utils/logger');
const fs = require('fs').promises;
const path = require('path');

// Archive old audit trails monthly on the 1st at 3 AM
const auditArchiveJob = cron.schedule('0 3 1 * *', async () => {
  try {
    logger.info('Starting audit archive job');
    
    const archiveDate = new Date();
    archiveDate.setMonth(archiveDate.getMonth() - 6); // Archive records older than 6 months

    const oldTrails = await AuditTrail.findAll({
      where: {
        timestamp: {
          [Op.lt]: archiveDate
        }
      },
      limit: 10000 // Process in batches
    });

    if (oldTrails.length > 0) {
      const archiveDir = path.join(__dirname, '../../database/archives');
      await fs.mkdir(archiveDir, { recursive: true });

      const archiveFile = path.join(archiveDir, `audit_trails_${archiveDate.toISOString().split('T')[0]}.json`);
      const archiveData = oldTrails.map(trail => trail.toJSON());

      await fs.writeFile(archiveFile, JSON.stringify(archiveData, null, 2));

      // Delete archived records
      await AuditTrail.destroy({
        where: {
          timestamp: {
            [Op.lt]: archiveDate
          }
        }
      });

      logger.info(`Archived ${oldTrails.length} audit trails to ${archiveFile}`);
    } else {
      logger.info('No audit trails to archive');
    }
  } catch (error) {
    logger.error('Audit archive job error:', error);
  }
}, {
  scheduled: false,
  timezone: 'Africa/Lagos'
});

module.exports = {
  start: () => auditArchiveJob.start(),
  stop: () => auditArchiveJob.stop()
};
