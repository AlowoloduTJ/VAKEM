const { Inventory, InventoryCategory, Supplier, StockMovement } = require('../../models');
const { formatResponse, handleError, paginate } = require('../../utils/helpers');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');
const { generateCode } = require('../../utils/generateId');

const getAllInventory = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, categoryId, status, supplierId } = req.query;
    const { offset, limit: queryLimit } = paginate(page, limit);

    const where = {};
    if (search) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { code: { [Op.iLike]: `%${search}%` } }
      ];
    }
    if (categoryId) where.categoryId = categoryId;
    if (status) where.status = status;
    if (supplierId) where.supplierId = supplierId;

    const { count, rows } = await Inventory.findAndCountAll({
      where,
      include: [
        { model: InventoryCategory, as: 'category' },
        { model: Supplier, as: 'supplier' }
      ],
      limit: queryLimit,
      offset,
      order: [['createdAt', 'DESC']]
    });

    res.json(formatResponse({
      items: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: queryLimit,
        pages: Math.ceil(count / queryLimit)
      }
    }, 'Inventory retrieved successfully'));
  } catch (error) {
    logger.error('Get inventory error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getInventoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const inventory = await Inventory.findByPk(id, {
      include: [
        { model: InventoryCategory, as: 'category' },
        { model: Supplier, as: 'supplier' }
      ]
    });

    if (!inventory) {
      return res.status(404).json(formatResponse(null, 'Inventory item not found', 404));
    }

    res.json(formatResponse(inventory, 'Inventory item retrieved successfully'));
  } catch (error) {
    logger.error('Get inventory by ID error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const createInventory = async (req, res) => {
  try {
    const {
      name,
      categoryId,
      description,
      unit,
      quantity,
      reorderLevel,
      unitPrice,
      location,
      supplierId
    } = req.body;

    // Generate unique code if not provided
    const code = req.body.code || generateCode('INV');

    // Check if code already exists
    const existing = await Inventory.findOne({ where: { code } });
    if (existing) {
      return res.status(400).json(formatResponse(null, 'Inventory code already exists', 400));
    }

    // Determine status based on quantity and reorder level
    let status = 'in_stock';
    if (quantity <= 0) {
      status = 'out_of_stock';
    } else if (quantity <= reorderLevel) {
      status = 'low_stock';
    }

    const inventory = await Inventory.create({
      name,
      code,
      categoryId,
      description,
      unit: unit || 'pcs',
      quantity: quantity || 0,
      reorderLevel: reorderLevel || 0,
      unitPrice: unitPrice || 0,
      status,
      location,
      supplierId
    });

    const createdInventory = await Inventory.findByPk(inventory.id, {
      include: [
        { model: InventoryCategory, as: 'category' },
        { model: Supplier, as: 'supplier' }
      ]
    });

    res.status(201).json(formatResponse(createdInventory, 'Inventory item created successfully'));
  } catch (error) {
    logger.error('Create inventory error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const updateInventory = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      categoryId,
      description,
      unit,
      quantity,
      reorderLevel,
      unitPrice,
      location,
      supplierId
    } = req.body;

    const inventory = await Inventory.findByPk(id);
    if (!inventory) {
      return res.status(404).json(formatResponse(null, 'Inventory item not found', 404));
    }

    // Update status based on quantity and reorder level
    const newQuantity = quantity !== undefined ? quantity : inventory.quantity;
    const newReorderLevel = reorderLevel !== undefined ? reorderLevel : inventory.reorderLevel;
    
    let status = 'in_stock';
    if (newQuantity <= 0) {
      status = 'out_of_stock';
    } else if (newQuantity <= newReorderLevel) {
      status = 'low_stock';
    }

    await inventory.update({
      name,
      categoryId,
      description,
      unit,
      quantity: newQuantity,
      reorderLevel: newReorderLevel,
      unitPrice,
      status,
      location,
      supplierId
    });

    const updatedInventory = await Inventory.findByPk(id, {
      include: [
        { model: InventoryCategory, as: 'category' },
        { model: Supplier, as: 'supplier' }
      ]
    });

    res.json(formatResponse(updatedInventory, 'Inventory item updated successfully'));
  } catch (error) {
    logger.error('Update inventory error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const deleteInventory = async (req, res) => {
  try {
    const { id } = req.params;
    const inventory = await Inventory.findByPk(id);

    if (!inventory) {
      return res.status(404).json(formatResponse(null, 'Inventory item not found', 404));
    }

    await inventory.destroy();
    res.json(formatResponse(null, 'Inventory item deleted successfully'));
  } catch (error) {
    logger.error('Delete inventory error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getInventoryMovements = async (req, res) => {
  try {
    const { id } = req.params;
    const { page = 1, limit = 20 } = req.query;
    const { offset, limit: queryLimit } = paginate(page, limit);

    const movements = await StockMovement.findAndCountAll({
      where: { inventoryId: id },
      limit: queryLimit,
      offset,
      order: [['createdAt', 'DESC']],
      include: [{ model: require('../../models/auth/User').User, as: 'creator', attributes: ['id', 'firstName', 'lastName', 'email'] }]
    });

    res.json(formatResponse({
      items: movements.rows,
      pagination: {
        total: movements.count,
        page: parseInt(page),
        limit: queryLimit,
        pages: Math.ceil(movements.count / queryLimit)
      }
    }, 'Inventory movements retrieved successfully'));
  } catch (error) {
    logger.error('Get inventory movements error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getLowStockItems = async (req, res) => {
  try {
    const lowStockItems = await Inventory.findAll({
      where: {
        status: { [Op.in]: ['low_stock', 'out_of_stock'] }
      },
      include: [
        { model: InventoryCategory, as: 'category' },
        { model: Supplier, as: 'supplier' }
      ],
      order: [['quantity', 'ASC']]
    });

    res.json(formatResponse(lowStockItems, 'Low stock items retrieved successfully'));
  } catch (error) {
    logger.error('Get low stock items error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

module.exports = {
  getAllInventory,
  getInventoryById,
  createInventory,
  updateInventory,
  deleteInventory,
  getInventoryMovements,
  getLowStockItems
};
