const { BulkPurchase, BulkPurchaseItem, Inventory, Supplier, StockMovement } = require('../../models');
const { User } = require('../../models/auth/User');
const { formatResponse, handleError, paginate } = require('../../utils/helpers');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');
const { generateCode } = require('../../utils/generateId');

const getAllBulkPurchases = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, status, supplierId, startDate, endDate } = req.query;
    const { offset, limit: queryLimit } = paginate(page, limit);

    const where = {};
    if (search) {
      where[Op.or] = [
        { purchaseNumber: { [Op.iLike]: `%${search}%` } }
      ];
    }
    if (status) where.status = status;
    if (supplierId) where.supplierId = supplierId;
    if (startDate || endDate) {
      where.purchaseDate = {};
      if (startDate) where.purchaseDate[Op.gte] = new Date(startDate);
      if (endDate) where.purchaseDate[Op.lte] = new Date(endDate);
    }

    const { count, rows } = await BulkPurchase.findAndCountAll({
      where,
      include: [
        { model: Supplier, as: 'supplier' },
        { model: User, as: 'creator', attributes: ['id', 'firstName', 'lastName', 'email'] },
        { model: BulkPurchaseItem, as: 'items', include: [{ model: Inventory, as: 'inventory' }] }
      ],
      limit: queryLimit,
      offset,
      order: [['purchaseDate', 'DESC']]
    });

    res.json(formatResponse({
      items: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: queryLimit,
        pages: Math.ceil(count / queryLimit)
      }
    }, 'Bulk purchases retrieved successfully'));
  } catch (error) {
    logger.error('Get bulk purchases error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getBulkPurchaseById = async (req, res) => {
  try {
    const { id } = req.params;
    const purchase = await BulkPurchase.findByPk(id, {
      include: [
        { model: Supplier, as: 'supplier' },
        { model: User, as: 'creator', attributes: ['id', 'firstName', 'lastName', 'email'] },
        { model: BulkPurchaseItem, as: 'items', include: [{ model: Inventory, as: 'inventory' }] }
      ]
    });

    if (!purchase) {
      return res.status(404).json(formatResponse(null, 'Bulk purchase not found', 404));
    }

    res.json(formatResponse(purchase, 'Bulk purchase retrieved successfully'));
  } catch (error) {
    logger.error('Get bulk purchase by ID error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const createBulkPurchase = async (req, res) => {
  try {
    const { supplierId, purchaseDate, items, notes } = req.body;

    const purchaseNumber = generateCode('BP');

    // Calculate total amount
    let totalAmount = 0;
    const purchaseItems = [];

    for (const item of items) {
      const inventory = await Inventory.findByPk(item.inventoryId);
      if (!inventory) {
        return res.status(400).json(formatResponse(null, `Inventory item ${item.inventoryId} not found`, 400));
      }

      const itemTotal = item.quantity * item.unitPrice;
      totalAmount += itemTotal;

      purchaseItems.push({
        inventoryId: item.inventoryId,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        totalAmount: itemTotal
      });
    }

    const purchase = await BulkPurchase.create({
      purchaseNumber,
      supplierId,
      purchaseDate: purchaseDate || new Date(),
      totalAmount,
      status: 'pending',
      notes,
      createdBy: req.user.id
    });

    // Create purchase items
    for (const item of purchaseItems) {
      await BulkPurchaseItem.create({
        bulkPurchaseId: purchase.id,
        ...item
      });
    }

    const createdPurchase = await BulkPurchase.findByPk(purchase.id, {
      include: [
        { model: Supplier, as: 'supplier' },
        { model: User, as: 'creator', attributes: ['id', 'firstName', 'lastName', 'email'] },
        { model: BulkPurchaseItem, as: 'items', include: [{ model: Inventory, as: 'inventory' }] }
      ]
    });

    res.status(201).json(formatResponse(createdPurchase, 'Bulk purchase created successfully'));
  } catch (error) {
    logger.error('Create bulk purchase error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const updateBulkPurchase = async (req, res) => {
  try {
    const { id } = req.params;
    const { supplierId, purchaseDate, items, notes, status } = req.body;

    const purchase = await BulkPurchase.findByPk(id);
    if (!purchase) {
      return res.status(404).json(formatResponse(null, 'Bulk purchase not found', 404));
    }

    // If status is being changed to 'received', update inventory
    if (status === 'received' && purchase.status !== 'received') {
      const purchaseItems = await BulkPurchaseItem.findAll({
        where: { bulkPurchaseId: id },
        include: [{ model: Inventory, as: 'inventory' }]
      });

      for (const item of purchaseItems) {
        const inventory = item.inventory;
        const newQuantity = parseFloat(inventory.quantity) + parseFloat(item.quantity);

        // Update inventory quantity
        await inventory.update({ quantity: newQuantity });

        // Create stock movement record
        await StockMovement.create({
          inventoryId: inventory.id,
          movementType: 'in',
          quantity: item.quantity,
          referenceType: 'bulk_purchase',
          referenceId: purchase.id,
          notes: `Bulk purchase ${purchase.purchaseNumber}`,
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
    }

    // Update purchase if items are provided
    if (items && items.length > 0) {
      // Delete existing items
      await BulkPurchaseItem.destroy({ where: { bulkPurchaseId: id } });

      // Calculate new total
      let totalAmount = 0;
      for (const item of items) {
        const itemTotal = item.quantity * item.unitPrice;
        totalAmount += itemTotal;

        await BulkPurchaseItem.create({
          bulkPurchaseId: id,
          inventoryId: item.inventoryId,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          totalAmount: itemTotal
        });
      }

      await purchase.update({
        supplierId,
        purchaseDate,
        totalAmount,
        notes,
        status
      });
    } else {
      await purchase.update({
        supplierId,
        purchaseDate,
        notes,
        status
      });
    }

    const updatedPurchase = await BulkPurchase.findByPk(id, {
      include: [
        { model: Supplier, as: 'supplier' },
        { model: User, as: 'creator', attributes: ['id', 'firstName', 'lastName', 'email'] },
        { model: BulkPurchaseItem, as: 'items', include: [{ model: Inventory, as: 'inventory' }] }
      ]
    });

    res.json(formatResponse(updatedPurchase, 'Bulk purchase updated successfully'));
  } catch (error) {
    logger.error('Update bulk purchase error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const deleteBulkPurchase = async (req, res) => {
  try {
    const { id } = req.params;
    const purchase = await BulkPurchase.findByPk(id);

    if (!purchase) {
      return res.status(404).json(formatResponse(null, 'Bulk purchase not found', 404));
    }

    if (purchase.status === 'received') {
      return res.status(400).json(formatResponse(null, 'Cannot delete received purchase', 400));
    }

    await BulkPurchaseItem.destroy({ where: { bulkPurchaseId: id } });
    await purchase.destroy();

    res.json(formatResponse(null, 'Bulk purchase deleted successfully'));
  } catch (error) {
    logger.error('Delete bulk purchase error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

module.exports = {
  getAllBulkPurchases,
  getBulkPurchaseById,
  createBulkPurchase,
  updateBulkPurchase,
  deleteBulkPurchase
};
