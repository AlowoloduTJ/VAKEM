const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { checkPermission } = require('../middleware/permissions');
const { PERMISSIONS } = require('../utils/constants');
const validateRequest = require('../middleware/validateRequest');
const { body, param, query } = require('express-validator');

// Inventory routes
const inventoryController = require('../controllers/warehouse/inventoryController');
router.get('/inventory',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_WAREHOUSE),
  inventoryController.getAllInventory
);
router.get('/inventory/low-stock',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_WAREHOUSE),
  inventoryController.getLowStockItems
);
router.get('/inventory/:id',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_WAREHOUSE),
  [param('id').isUUID().withMessage('Invalid inventory ID')],
  validateRequest,
  inventoryController.getInventoryById
);
router.get('/inventory/:id/movements',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_WAREHOUSE),
  [param('id').isUUID().withMessage('Invalid inventory ID')],
  validateRequest,
  inventoryController.getInventoryMovements
);
router.post('/inventory',
  authenticate,
  checkPermission(PERMISSIONS.MANAGE_INVENTORY),
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('unit').optional().isString(),
    body('quantity').optional().isFloat({ min: 0 }),
    body('reorderLevel').optional().isFloat({ min: 0 }),
    body('unitPrice').optional().isFloat({ min: 0 })
  ],
  validateRequest,
  inventoryController.createInventory
);
router.put('/inventory/:id',
  authenticate,
  checkPermission(PERMISSIONS.MANAGE_INVENTORY),
  [param('id').isUUID().withMessage('Invalid inventory ID')],
  validateRequest,
  inventoryController.updateInventory
);
router.delete('/inventory/:id',
  authenticate,
  checkPermission(PERMISSIONS.MANAGE_INVENTORY),
  [param('id').isUUID().withMessage('Invalid inventory ID')],
  validateRequest,
  inventoryController.deleteInventory
);

// Supplier routes
const supplierController = require('../controllers/warehouse/supplierController');
router.get('/suppliers',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_WAREHOUSE),
  supplierController.getAllSuppliers
);
router.get('/suppliers/:id',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_WAREHOUSE),
  [param('id').isUUID().withMessage('Invalid supplier ID')],
  validateRequest,
  supplierController.getSupplierById
);
router.post('/suppliers',
  authenticate,
  checkPermission(PERMISSIONS.MANAGE_SUPPLIERS),
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').optional().isEmail().withMessage('Invalid email'),
    body('phone').optional().isString()
  ],
  validateRequest,
  supplierController.createSupplier
);
router.put('/suppliers/:id',
  authenticate,
  checkPermission(PERMISSIONS.MANAGE_SUPPLIERS),
  [param('id').isUUID().withMessage('Invalid supplier ID')],
  validateRequest,
  supplierController.updateSupplier
);
router.delete('/suppliers/:id',
  authenticate,
  checkPermission(PERMISSIONS.MANAGE_SUPPLIERS),
  [param('id').isUUID().withMessage('Invalid supplier ID')],
  validateRequest,
  supplierController.deleteSupplier
);

// Bulk Purchase routes
const bulkPurchaseController = require('../controllers/warehouse/bulkPurchaseController');
router.get('/bulk-purchases',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_WAREHOUSE),
  bulkPurchaseController.getAllBulkPurchases
);
router.get('/bulk-purchases/:id',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_WAREHOUSE),
  [param('id').isUUID().withMessage('Invalid purchase ID')],
  validateRequest,
  bulkPurchaseController.getBulkPurchaseById
);
router.post('/bulk-purchases',
  authenticate,
  checkPermission(PERMISSIONS.MANAGE_BULK_PURCHASES),
  [
    body('supplierId').isUUID().withMessage('Valid supplier ID is required'),
    body('items').isArray({ min: 1 }).withMessage('At least one item is required'),
    body('items.*.inventoryId').isUUID().withMessage('Valid inventory ID is required'),
    body('items.*.quantity').isFloat({ min: 0.01 }).withMessage('Valid quantity is required'),
    body('items.*.unitPrice').isFloat({ min: 0 }).withMessage('Valid unit price is required')
  ],
  validateRequest,
  bulkPurchaseController.createBulkPurchase
);
router.put('/bulk-purchases/:id',
  authenticate,
  checkPermission(PERMISSIONS.MANAGE_BULK_PURCHASES),
  [param('id').isUUID().withMessage('Invalid purchase ID')],
  validateRequest,
  bulkPurchaseController.updateBulkPurchase
);
router.delete('/bulk-purchases/:id',
  authenticate,
  checkPermission(PERMISSIONS.MANAGE_BULK_PURCHASES),
  [param('id').isUUID().withMessage('Invalid purchase ID')],
  validateRequest,
  bulkPurchaseController.deleteBulkPurchase
);

// Stock Transfer routes
const stockTransferController = require('../controllers/warehouse/stockTransferController');
router.get('/stock-transfers',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_WAREHOUSE),
  stockTransferController.getAllStockTransfers
);
router.get('/stock-transfers/:id',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_WAREHOUSE),
  [param('id').isUUID().withMessage('Invalid transfer ID')],
  validateRequest,
  stockTransferController.getStockTransferById
);
router.post('/stock-transfers',
  authenticate,
  checkPermission(PERMISSIONS.MANAGE_INVENTORY),
  [
    body('fromLocation').notEmpty().withMessage('From location is required'),
    body('toLocation').notEmpty().withMessage('To location is required'),
    body('items').isArray({ min: 1 }).withMessage('At least one item is required'),
    body('items.*.inventoryId').isUUID().withMessage('Valid inventory ID is required'),
    body('items.*.quantity').isFloat({ min: 0.01 }).withMessage('Valid quantity is required')
  ],
  validateRequest,
  stockTransferController.createStockTransfer
);
router.put('/stock-transfers/:id',
  authenticate,
  checkPermission(PERMISSIONS.MANAGE_INVENTORY),
  [param('id').isUUID().withMessage('Invalid transfer ID')],
  validateRequest,
  stockTransferController.updateStockTransfer
);
router.delete('/stock-transfers/:id',
  authenticate,
  checkPermission(PERMISSIONS.MANAGE_INVENTORY),
  [param('id').isUUID().withMessage('Invalid transfer ID')],
  validateRequest,
  stockTransferController.deleteStockTransfer
);

module.exports = router;
