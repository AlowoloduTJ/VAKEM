const cron = require('node-cron');
const logger = require('../utils/logger');
const { reportService } = require('../services/reportService');

// Generate daily reports at 6 AM
const dailyReportJob = cron.schedule('0 6 * * *', async () => {
  try {
    logger.info('Starting daily report generation job');
    
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    // Generate various reports
    await reportService.generateDailySalesReport(yesterday);
    await reportService.generateDailyInventoryReport(yesterday);
    await reportService.generateDailyProductionReport(yesterday);

    logger.info('Daily report generation job completed');
  } catch (error) {
    logger.error('Daily report generation job error:', error);
  }
}, {
  scheduled: false,
  timezone: 'Africa/Lagos'
});

// Generate monthly reports on the 1st of each month at 8 AM
const monthlyReportJob = cron.schedule('0 8 1 * *', async () => {
  try {
    logger.info('Starting monthly report generation job');
    
    const now = new Date();
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);

    await reportService.generateMonthlyFinancialReport(lastMonth, lastMonthEnd);
    await reportService.generateMonthlyHRReport(lastMonth, lastMonthEnd);

    logger.info('Monthly report generation job completed');
  } catch (error) {
    logger.error('Monthly report generation job error:', error);
  }
}, {
  scheduled: false,
  timezone: 'Africa/Lagos'
});

module.exports = {
  startDailyReports: () => dailyReportJob.start(),
  stopDailyReports: () => dailyReportJob.stop(),
  startMonthlyReports: () => monthlyReportJob.start(),
  stopMonthlyReports: () => monthlyReportJob.stop()
};
