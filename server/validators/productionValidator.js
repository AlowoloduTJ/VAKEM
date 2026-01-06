const { body, param } = require('express-validator');

const productionOrderValidation = {
  create: [
    body('productName').notEmpty().withMessage('Product name is required'),
    body('quantity').isFloat({ min: 0.01 }).withMessage('Quantity must be greater than 0'),
    body('unit').notEmpty().withMessage('Unit is required'),
    body('plannedStartDate').isISO8601().withMessage('Invalid planned start date'),
    body('plannedCompletionDate').isISO8601().withMessage('Invalid planned completion date')
  ],
  update: [
    param('id').isUUID().withMessage('Invalid production order ID'),
    body('status').optional().isIn(['pending', 'approved', 'in_progress', 'completed', 'cancelled'])
  ]
};

const materialRequisitionValidation = {
  create: [
    body('productionOrderId').isUUID().withMessage('Invalid production order ID'),
    body('requisitionNumber').notEmpty().withMessage('Requisition number is required'),
    body('items').isArray({ min: 1 }).withMessage('At least one item is required'),
    body('items.*.inventoryId').isUUID().withMessage('Invalid inventory ID'),
    body('items.*.quantity').isFloat({ min: 0.01 }).withMessage('Quantity must be greater than 0')
  ],
  approve: [
    param('id').isUUID().withMessage('Invalid requisition ID')
  ]
};

const qualityControlValidation = {
  create: [
    body('productionOrderId').isUUID().withMessage('Invalid production order ID'),
    body('testType').notEmpty().withMessage('Test type is required'),
    body('quantityTested').isFloat({ min: 0.01 }).withMessage('Quantity tested must be greater than 0'),
    body('quantityPassed').isFloat({ min: 0 }).withMessage('Quantity passed must be a positive number')
  ]
};

module.exports = {
  productionOrderValidation,
  materialRequisitionValidation,
  qualityControlValidation
};
