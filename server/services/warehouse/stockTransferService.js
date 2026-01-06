const { StockTransfer, StockMovement, Inventory } = require('../../models');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');
const { updateInventoryQuantity } = require('./inventoryService');

const createStockTransfer = async (transferData, userId) => {
  try {
    const transfer = await StockTransfer.create({
      ...transferData,
      createdBy: userId,
      status: 'pending'
    });

    return transfer;
  } catch (error) {
    logger.error('Create stock transfer error:', error);
    throw error;
  }
};

const approveStockTransfer = async (transferId, userId) => {
  try {
    const transfer = await StockTransfer.findByPk(transferId);

    if (!transfer) {
      throw new Error('Stock transfer not found');
    }

    if (transfer.status !== 'pending') {
      throw new Error('Transfer already processed');
    }

    // Deduct from source location
    await updateInventoryQuantity(
      transfer.inventoryId,
      -parseFloat(transfer.quantity),
      'transfer_out',
      'stock_transfer',
      transferId,
      userId,
      `Transfer to ${transfer.destinationLocation}`
    );

    // Add to destination (if different inventory item)
    // Note: This assumes destination has a separate inventory record
    // Adjust based on your inventory structure

    await transfer.update({
      status: 'approved',
      approvedBy: userId,
      approvedDate: new Date()
    });

    return transfer;
  } catch (error) {
    logger.error('Approve stock transfer error:', error);
    throw error;
  }
};

const getAllStockTransfers = async (filters = {}) => {
  try {
    const where = {};
    if (filters.status) where.status = filters.status;
    if (filters.inventoryId) where.inventoryId = filters.inventoryId;
    if (filters.startDate && filters.endDate) {
      where.createdAt = {
        [Op.between]: [filters.startDate, filters.endDate]
      };
    }

    return await StockTransfer.findAll({
      where,
      include: [
        { model: Inventory, as: 'inventory' }
      ],
      order: [['createdAt', 'DESC']]
    });
  } catch (error) {
    logger.error('Get all stock transfers error:', error);
    throw error;
  }
};

module.exports = {
  createStockTransfer,
  approveStockTransfer,
  getAllStockTransfers
};
