const cron = require('node-cron');
const { Notification, Inventory, ReorderLevel } = require('../models');
const { Op } = require('sequelize');
const logger = require('../utils/logger');
const { notificationService } = require('../services/notificationService');
const { processRecurringExpenses } = require('../services/ledger/expenseService');

// Check for low stock and send notifications every hour
const lowStockNotificationJob = cron.schedule('0 * * * *', async () => {
  try {
    logger.info('Starting low stock notification job');
    
    const inventories = await Inventory.findAll({
      include: [{ model: ReorderLevel, as: 'reorderLevel' }],
      where: {
        status: { [Op.in]: ['low_stock', 'out_of_stock'] }
      }
    });

    for (const inventory of inventories) {
      if (inventory.quantity <= inventory.reorderLevel) {
        await notificationService.createNotification({
          type: 'warning',
          title: 'Low Stock Alert',
          message: `${inventory.name} is running low. Current quantity: ${inventory.quantity} ${inventory.unit}`,
          category: 'inventory',
          entityType: 'inventory',
          entityId: inventory.id,
          priority: 'high'
        });
      }
    }

    logger.info(`Checked ${inventories.length} inventory items for low stock`);
  } catch (error) {
    logger.error('Low stock notification job error:', error);
  }
}, {
  scheduled: false,
  timezone: 'Africa/Lagos'
});

// Process recurring expenses daily at 1 AM
const recurringExpenseJob = cron.schedule('0 1 * * *', async () => {
  try {
    logger.info('Starting recurring expense processing job');
    
    const expenses = await processRecurringExpenses();
    
    if (expenses.length > 0) {
      logger.info(`Created ${expenses.length} expenses from recurring expenses`);
      
      // Notify relevant users
      await notificationService.createNotification({
        type: 'info',
        title: 'Recurring Expenses Processed',
        message: `${expenses.length} recurring expenses have been processed`,
        category: 'finance',
        priority: 'medium'
      });
    } else {
      logger.info('No recurring expenses to process');
    }
  } catch (error) {
    logger.error('Recurring expense job error:', error);
  }
}, {
  scheduled: false,
  timezone: 'Africa/Lagos'
});

module.exports = {
  startLowStockNotifications: () => lowStockNotificationJob.start(),
  stopLowStockNotifications: () => lowStockNotificationJob.stop(),
  startRecurringExpenses: () => recurringExpenseJob.start(),
  stopRecurringExpenses: () => recurringExpenseJob.stop()
};
