const cron = require('node-cron');
const { Session } = require('../models');
const { Op } = require('sequelize');
const logger = require('../utils/logger');

// Clean up expired sessions daily at 2 AM
const sessionCleanupJob = cron.schedule('0 2 * * *', async () => {
  try {
    logger.info('Starting session cleanup job');
    
    const now = new Date();
    const expiredSessions = await Session.findAll({
      where: {
        expiresAt: {
          [Op.lt]: now
        }
      }
    });

    const count = expiredSessions.length;
    
    if (count > 0) {
      await Session.destroy({
        where: {
          expiresAt: {
            [Op.lt]: now
          }
        }
      });
      logger.info(`Cleaned up ${count} expired sessions`);
    } else {
      logger.info('No expired sessions to clean up');
    }
  } catch (error) {
    logger.error('Session cleanup job error:', error);
  }
}, {
  scheduled: false,
  timezone: 'Africa/Lagos'
});

module.exports = {
  start: () => sessionCleanupJob.start(),
  stop: () => sessionCleanupJob.stop()
};
