const { Inventory, StockMovement } = require('../../models');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');

const updateInventoryQuantity = async (inventoryId, quantityChange, movementType, referenceType, referenceId, userId, notes = null) => {
  try {
    const inventory = await Inventory.findByPk(inventoryId);
    if (!inventory) {
      throw new Error('Inventory item not found');
    }

    const currentQuantity = parseFloat(inventory.quantity);
    const newQuantity = currentQuantity + quantityChange;

    if (newQuantity < 0) {
      throw new Error('Insufficient inventory quantity');
    }

    // Update inventory quantity
    await inventory.update({ quantity: newQuantity });

    // Create stock movement record
    await StockMovement.create({
      inventoryId,
      movementType,
      quantity: quantityChange,
      referenceType,
      referenceId,
      notes,
      createdBy: userId
    });

    // Update inventory status based on new quantity
    let status = 'in_stock';
    if (newQuantity <= 0) {
      status = 'out_of_stock';
    } else if (newQuantity <= inventory.reorderLevel) {
      status = 'low_stock';
    }

    await inventory.update({ status });

    return inventory;
  } catch (error) {
    logger.error('Update inventory quantity error:', error);
    throw error;
  }
};

const checkLowStock = async () => {
  try {
    const lowStockItems = await Inventory.findAll({
      where: {
        [Op.or]: [
          { status: 'low_stock' },
          { status: 'out_of_stock' }
        ]
      },
      include: ['supplier', 'category']
    });

    return lowStockItems;
  } catch (error) {
    logger.error('Check low stock error:', error);
    throw error;
  }
};

const getInventoryValuation = async () => {
  try {
    const inventory = await Inventory.findAll({
      attributes: [
        'id',
        'name',
        'code',
        'quantity',
        'unitPrice',
        [require('sequelize').literal('quantity * unit_price'), 'totalValue']
      ],
      where: {
        quantity: { [Op.gt]: 0 }
      }
    });

    const totalValue = inventory.reduce((sum, item) => {
      return sum + (parseFloat(item.quantity) * parseFloat(item.unitPrice));
    }, 0);

    return {
      items: inventory,
      totalValue
    };
  } catch (error) {
    logger.error('Get inventory valuation error:', error);
    throw error;
  }
};

module.exports = {
  updateInventoryQuantity,
  checkLowStock,
  getInventoryValuation
};
