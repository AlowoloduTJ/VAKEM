const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { checkPermission } = require('../middleware/permissions');
const { PERMISSIONS } = require('../utils/constants');
const validateRequest = require('../middleware/validateRequest');
const { param, query } = require('express-validator');

// Production Order routes
const productionOrderController = require('../controllers/production/productionOrderController');
router.get('/orders',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_PRODUCTION),
  productionOrderController.getAllOrders
);
router.get('/orders/:id',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_PRODUCTION),
  [param('id').isUUID().withMessage('Invalid order ID')],
  validateRequest,
  productionOrderController.getOrderById
);
router.post('/orders',
  authenticate,
  checkPermission(PERMISSIONS.CREATE_PRODUCTION),
  productionOrderController.createOrder
);
router.put('/orders/:id',
  authenticate,
  checkPermission(PERMISSIONS.UPDATE_PRODUCTION),
  [param('id').isUUID().withMessage('Invalid order ID')],
  validateRequest,
  productionOrderController.updateOrder
);
router.delete('/orders/:id',
  authenticate,
  checkPermission(PERMISSIONS.DELETE_PRODUCTION),
  [param('id').isUUID().withMessage('Invalid order ID')],
  validateRequest,
  productionOrderController.deleteOrder
);

// Material Requisition routes
const materialRequisitionController = require('../controllers/production/materialRequisitionController');
router.get('/requisitions',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_PRODUCTION),
  materialRequisitionController.getAllRequisitions
);
router.get('/requisitions/:id',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_PRODUCTION),
  [param('id').isUUID().withMessage('Invalid requisition ID')],
  validateRequest,
  materialRequisitionController.getRequisitionById
);
router.post('/requisitions',
  authenticate,
  checkPermission(PERMISSIONS.CREATE_PRODUCTION),
  materialRequisitionController.createRequisition
);
router.put('/requisitions/:id/approve',
  authenticate,
  checkPermission(PERMISSIONS.APPROVE_PRODUCTION),
  [param('id').isUUID().withMessage('Invalid requisition ID')],
  validateRequest,
  materialRequisitionController.approveRequisition
);
router.put('/requisitions/:id/reject',
  authenticate,
  checkPermission(PERMISSIONS.APPROVE_PRODUCTION),
  [param('id').isUUID().withMessage('Invalid requisition ID')],
  validateRequest,
  materialRequisitionController.rejectRequisition
);

// Finished Goods routes
const finishedGoodsController = require('../controllers/production/finishedGoodsController');
router.get('/finished-goods',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_PRODUCTION),
  finishedGoodsController.getAllFinishedGoods
);
router.get('/finished-goods/:id',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_PRODUCTION),
  [param('id').isUUID().withMessage('Invalid finished goods ID')],
  validateRequest,
  finishedGoodsController.getFinishedGoodsById
);
router.post('/finished-goods',
  authenticate,
  checkPermission(PERMISSIONS.CREATE_PRODUCTION),
  finishedGoodsController.createFinishedGoods
);

// Work In Progress routes
router.get('/wip',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_PRODUCTION),
  productionOrderController.getWorkInProgress
);

// Quality Control routes
router.get('/quality-control',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_PRODUCTION),
  productionOrderController.getQualityControl
);
router.post('/quality-control',
  authenticate,
  checkPermission(PERMISSIONS.CREATE_PRODUCTION),
  productionOrderController.createQualityControl
);

// Production Schedule routes
router.get('/schedules',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_PRODUCTION),
  productionOrderController.getSchedules
);
router.post('/schedules',
  authenticate,
  checkPermission(PERMISSIONS.CREATE_PRODUCTION),
  productionOrderController.createSchedule
);

// Wastage routes
router.get('/wastage',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_PRODUCTION),
  productionOrderController.getWastage
);
router.post('/wastage',
  authenticate,
  checkPermission(PERMISSIONS.CREATE_PRODUCTION),
  productionOrderController.createWastage
);

module.exports = router;
