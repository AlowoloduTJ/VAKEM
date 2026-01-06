const { body, param, query } = require('express-validator');

const inventoryValidation = {
  create: [
    body('name').notEmpty().withMessage('Name is required'),
    body('code').notEmpty().withMessage('Code is required'),
    body('unit').notEmpty().withMessage('Unit is required'),
    body('quantity').isFloat({ min: 0 }).withMessage('Quantity must be a positive number'),
    body('unitPrice').isFloat({ min: 0 }).withMessage('Unit price must be a positive number')
  ],
  update: [
    param('id').isUUID().withMessage('Invalid inventory ID'),
    body('name').optional().notEmpty().withMessage('Name cannot be empty'),
    body('quantity').optional().isFloat({ min: 0 }).withMessage('Quantity must be a positive number')
  ],
  getById: [
    param('id').isUUID().withMessage('Invalid inventory ID')
  ]
};

const bulkPurchaseValidation = {
  create: [
    body('supplierId').isUUID().withMessage('Invalid supplier ID'),
    body('purchaseNumber').notEmpty().withMessage('Purchase number is required'),
    body('purchaseDate').isISO8601().withMessage('Invalid purchase date'),
    body('items').isArray({ min: 1 }).withMessage('At least one item is required'),
    body('items.*.inventoryId').isUUID().withMessage('Invalid inventory ID'),
    body('items.*.quantity').isFloat({ min: 0.01 }).withMessage('Quantity must be greater than 0'),
    body('items.*.unitPrice').isFloat({ min: 0 }).withMessage('Unit price must be a positive number')
  ]
};

const stockTransferValidation = {
  create: [
    body('inventoryId').isUUID().withMessage('Invalid inventory ID'),
    body('quantity').isFloat({ min: 0.01 }).withMessage('Quantity must be greater than 0'),
    body('sourceLocation').notEmpty().withMessage('Source location is required'),
    body('destinationLocation').notEmpty().withMessage('Destination location is required')
  ]
};

module.exports = {
  inventoryValidation,
  bulkPurchaseValidation,
  stockTransferValidation
};
