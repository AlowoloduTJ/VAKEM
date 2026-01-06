const { Supplier, Inventory } = require('../../models');
const { formatResponse, handleError, paginate } = require('../../utils/helpers');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');
const { generateCode } = require('../../utils/generateId');

const getAllSuppliers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, status } = req.query;
    const { offset, limit: queryLimit } = paginate(page, limit);

    const where = {};
    if (search) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { code: { [Op.iLike]: `%${search}%` } },
        { email: { [Op.iLike]: `%${search}%` } }
      ];
    }
    if (status) where.status = status;

    const { count, rows } = await Supplier.findAndCountAll({
      where,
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
    }, 'Suppliers retrieved successfully'));
  } catch (error) {
    logger.error('Get suppliers error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getSupplierById = async (req, res) => {
  try {
    const { id } = req.params;
    const supplier = await Supplier.findByPk(id, {
      include: [
        {
          model: Inventory,
          as: 'inventory',
          attributes: ['id', 'name', 'code', 'quantity', 'status']
        }
      ]
    });

    if (!supplier) {
      return res.status(404).json(formatResponse(null, 'Supplier not found', 404));
    }

    res.json(formatResponse(supplier, 'Supplier retrieved successfully'));
  } catch (error) {
    logger.error('Get supplier by ID error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const createSupplier = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      address,
      contactPerson
    } = req.body;

    const code = req.body.code || generateCode('SUP');

    // Check if code already exists
    const existing = await Supplier.findOne({ where: { code } });
    if (existing) {
      return res.status(400).json(formatResponse(null, 'Supplier code already exists', 400));
    }

    const supplier = await Supplier.create({
      name,
      code,
      email,
      phone,
      address,
      contactPerson,
      status: 'active'
    });

    res.status(201).json(formatResponse(supplier, 'Supplier created successfully'));
  } catch (error) {
    logger.error('Create supplier error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const updateSupplier = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      email,
      phone,
      address,
      contactPerson,
      status
    } = req.body;

    const supplier = await Supplier.findByPk(id);
    if (!supplier) {
      return res.status(404).json(formatResponse(null, 'Supplier not found', 404));
    }

    await supplier.update({
      name,
      email,
      phone,
      address,
      contactPerson,
      status
    });

    res.json(formatResponse(supplier, 'Supplier updated successfully'));
  } catch (error) {
    logger.error('Update supplier error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const deleteSupplier = async (req, res) => {
  try {
    const { id } = req.params;
    const supplier = await Supplier.findByPk(id);

    if (!supplier) {
      return res.status(404).json(formatResponse(null, 'Supplier not found', 404));
    }

    // Check if supplier has associated inventory
    const inventoryCount = await Inventory.count({ where: { supplierId: id } });
    if (inventoryCount > 0) {
      return res.status(400).json(formatResponse(null, 'Cannot delete supplier with associated inventory items', 400));
    }

    await supplier.destroy();
    res.json(formatResponse(null, 'Supplier deleted successfully'));
  } catch (error) {
    logger.error('Delete supplier error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

module.exports = {
  getAllSuppliers,
  getSupplierById,
  createSupplier,
  updateSupplier,
  deleteSupplier
};
