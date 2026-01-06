const { BulkPurchase, BulkPurchaseItem, Inventory, Supplier } = require('../../models');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');
const { updateInventoryQuantity } = require('./inventoryService');

const createBulkPurchase = async (purchaseData, items, userId) => {
  try {
    const purchase = await BulkPurchase.create({
      ...purchaseData,
      createdBy: userId
    });

    for (const item of items) {
      await BulkPurchaseItem.create({
        ...item,
        bulkPurchaseId: purchase.id
      });
    }

    return await BulkPurchase.findByPk(purchase.id, {
      include: [
        { model: Supplier, as: 'supplier' },
        { model: BulkPurchaseItem, as: 'items', include: [{ model: Inventory, as: 'inventory' }] }
      ]
    });
  } catch (error) {
    logger.error('Create bulk purchase error:', error);
    throw error;
  }
};

const receiveBulkPurchase = async (purchaseId, userId) => {
  try {
    const purchase = await BulkPurchase.findByPk(purchaseId, {
      include: [{ model: BulkPurchaseItem, as: 'items' }]
    });

    if (!purchase) {
      throw new Error('Bulk purchase not found');
    }

    if (purchase.status !== 'pending') {
      throw new Error('Purchase already processed');
    }

    // Update inventory for each item
    for (const item of purchase.items) {
      await updateInventoryQuantity(
        item.inventoryId,
        parseFloat(item.quantity),
        'purchase',
        'bulk_purchase',
        purchaseId,
        userId,
        `Bulk purchase: ${purchase.purchaseNumber}`
      );
    }

    await purchase.update({
      status: 'received',
      receivedDate: new Date()
    });

    return purchase;
  } catch (error) {
    logger.error('Receive bulk purchase error:', error);
    throw error;
  }
};

const getAllBulkPurchases = async (filters = {}) => {
  try {
    const where = {};
    if (filters.status) where.status = filters.status;
    if (filters.supplierId) where.supplierId = filters.supplierId;
    if (filters.startDate && filters.endDate) {
      where.createdAt = {
        [Op.between]: [filters.startDate, filters.endDate]
      };
    }

    return await BulkPurchase.findAll({
      where,
      include: [
        { model: Supplier, as: 'supplier' },
        { model: BulkPurchaseItem, as: 'items' }
      ],
      order: [['createdAt', 'DESC']]
    });
  } catch (error) {
    logger.error('Get all bulk purchases error:', error);
    throw error;
  }
};

module.exports = {
  createBulkPurchase,
  receiveBulkPurchase,
  getAllBulkPurchases
};
