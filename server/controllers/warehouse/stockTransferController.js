const { StockTransfer, StockMovement, Inventory } = require('../../models');
const { User } = require('../../models/auth/User');
const { formatResponse, handleError, paginate } = require('../../utils/helpers');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');
const { generateCode } = require('../../utils/generateId');

const getAllStockTransfers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, status, fromLocation, toLocation } = req.query;
    const { offset, limit: queryLimit } = paginate(page, limit);

    const where = {};
    if (search) {
      where[Op.or] = [
        { transferNumber: { [Op.iLike]: `%${search}%` } }
      ];
    }
    if (status) where.status = status;
    if (fromLocation) where.fromLocation = fromLocation;
    if (toLocation) where.toLocation = toLocation;

    const { count, rows } = await StockTransfer.findAndCountAll({
      where,
      include: [
        { model: User, as: 'creator', attributes: ['id', 'firstName', 'lastName', 'email'] }
      ],
      limit: queryLimit,
      offset,
      order: [['transferDate', 'DESC']]
    });

    res.json(formatResponse({
      items: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: queryLimit,
        pages: Math.ceil(count / queryLimit)
      }
    }, 'Stock transfers retrieved successfully'));
  } catch (error) {
    logger.error('Get stock transfers error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getStockTransferById = async (req, res) => {
  try {
    const { id } = req.params;
    const transfer = await StockTransfer.findByPk(id, {
      include: [
        { model: User, as: 'creator', attributes: ['id', 'firstName', 'lastName', 'email'] }
      ]
    });

    if (!transfer) {
      return res.status(404).json(formatResponse(null, 'Stock transfer not found', 404));
    }

    res.json(formatResponse(transfer, 'Stock transfer retrieved successfully'));
  } catch (error) {
    logger.error('Get stock transfer by ID error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const createStockTransfer = async (req, res) => {
  try {
    const { fromLocation, toLocation, transferDate, items, notes } = req.body;

    const transferNumber = generateCode('ST');

    const transfer = await StockTransfer.create({
      transferNumber,
      fromLocation,
      toLocation,
      transferDate: transferDate || new Date(),
      status: 'pending',
      notes,
      createdBy: req.user.id
    });

    // Create stock movements for each item
    for (const item of items) {
      const inventory = await Inventory.findByPk(item.inventoryId);
      if (!inventory) {
        return res.status(400).json(formatResponse(null, `Inventory item ${item.inventoryId} not found`, 400));
      }

      // Check if sufficient quantity available
      if (parseFloat(inventory.quantity) < parseFloat(item.quantity)) {
        return res.status(400).json(formatResponse(null, `Insufficient quantity for ${inventory.name}`, 400));
      }

      // Update inventory location and quantity
      const newQuantity = parseFloat(inventory.quantity) - parseFloat(item.quantity);
      await inventory.update({
        quantity: newQuantity,
        location: toLocation
      });

      // Create out movement from source
      await StockMovement.create({
        inventoryId: item.inventoryId,
        movementType: 'out',
        quantity: -item.quantity,
        referenceType: 'stock_transfer',
        referenceId: transfer.id,
        notes: `Transfer from ${fromLocation} to ${toLocation}`,
        createdBy: req.user.id
      });

      // Create in movement to destination
      await StockMovement.create({
        inventoryId: item.inventoryId,
        movementType: 'in',
        quantity: item.quantity,
        referenceType: 'stock_transfer',
        referenceId: transfer.id,
        notes: `Transfer from ${fromLocation} to ${toLocation}`,
        createdBy: req.user.id
      });

      // Update inventory status
      let inventoryStatus = 'in_stock';
      if (newQuantity <= 0) {
        inventoryStatus = 'out_of_stock';
      } else if (newQuantity <= inventory.reorderLevel) {
        inventoryStatus = 'low_stock';
      }
      await inventory.update({ status: inventoryStatus });
    }

    await transfer.update({ status: 'completed' });

    const createdTransfer = await StockTransfer.findByPk(transfer.id, {
      include: [
        { model: User, as: 'creator', attributes: ['id', 'firstName', 'lastName', 'email'] }
      ]
    });

    res.status(201).json(formatResponse(createdTransfer, 'Stock transfer created successfully'));
  } catch (error) {
    logger.error('Create stock transfer error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const updateStockTransfer = async (req, res) => {
  try {
    const { id } = req.params;
    const { fromLocation, toLocation, transferDate, status, notes } = req.body;

    const transfer = await StockTransfer.findByPk(id);
    if (!transfer) {
      return res.status(404).json(formatResponse(null, 'Stock transfer not found', 404));
    }

    if (transfer.status === 'completed') {
      return res.status(400).json(formatResponse(null, 'Cannot update completed transfer', 400));
    }

    await transfer.update({
      fromLocation,
      toLocation,
      transferDate,
      status,
      notes
    });

    res.json(formatResponse(transfer, 'Stock transfer updated successfully'));
  } catch (error) {
    logger.error('Update stock transfer error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const deleteStockTransfer = async (req, res) => {
  try {
    const { id } = req.params;
    const transfer = await StockTransfer.findByPk(id);

    if (!transfer) {
      return res.status(404).json(formatResponse(null, 'Stock transfer not found', 404));
    }

    if (transfer.status === 'completed') {
      return res.status(400).json(formatResponse(null, 'Cannot delete completed transfer', 400));
    }

    await transfer.destroy();
    res.json(formatResponse(null, 'Stock transfer deleted successfully'));
  } catch (error) {
    logger.error('Delete stock transfer error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

module.exports = {
  getAllStockTransfers,
  getStockTransferById,
  createStockTransfer,
  updateStockTransfer,
  deleteStockTransfer
};
