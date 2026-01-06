require('dotenv').config();
const app = require('./app');
const { sequelize, testConnection } = require('./config/database');
const config = require('./config/server');
const { startBackupJob } = require('./jobs/backupJob');
const { startDailyReports, startMonthlyReports } = require('./jobs/reportGenerationJob');
const { start: startSessionCleanup } = require('./jobs/sessionCleanupJob');
const { start: startAuditArchive } = require('./jobs/auditArchiveJob');
const { startLowStockNotifications, startRecurringExpenses } = require('./jobs/notificationJob');
const logger = require('./utils/logger');

const startServer = async () => {
  try {
    // Test database connection
    await testConnection();
    
    // Sync database (use with caution in production)
    if (process.env.SYNC_DB === 'true') {
      logger.warn('Database sync enabled - this will alter database structure');
      await sequelize.sync({ alter: false });
    }

    // Start scheduled jobs
    startBackupJob();
    startDailyReports();
    startMonthlyReports();
    startSessionCleanup();
    startAuditArchive();
    startLowStockNotifications();
    startRecurringExpenses();
    
    logger.info('All scheduled jobs started');

    // Start server
    const server = app.listen(config.port, () => {
      logger.info(`Server running on port ${config.port}`);
      logger.info(`Environment: ${config.env}`);
      logger.info(`Server URL: ${config.serverUrl}`);
    });

    // Graceful shutdown
    process.on('SIGTERM', () => {
      logger.info('SIGTERM signal received: closing HTTP server');
      server.close(() => {
        logger.info('HTTP server closed');
        sequelize.close();
        process.exit(0);
      });
    });

    process.on('SIGINT', () => {
      logger.info('SIGINT signal received: closing HTTP server');
      server.close(() => {
        logger.info('HTTP server closed');
        sequelize.close();
        process.exit(0);
      });
    });

  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
