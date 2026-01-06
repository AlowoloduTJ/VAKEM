const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { checkPermission } = require('../middleware/permissions');
const { PERMISSIONS } = require('../utils/constants');
const validateRequest = require('../middleware/validateRequest');
const { param, query } = require('express-validator');

// Audit Trail routes
const auditTrailController = require('../controllers/audit/auditTrailController');
router.get('/trails',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_AUDIT),
  auditTrailController.getAuditTrails
);
router.get('/trails/:id',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_AUDIT),
  [param('id').isUUID().withMessage('Invalid audit trail ID')],
  validateRequest,
  auditTrailController.getAuditTrailById
);
router.get('/users/:userId/activity',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_AUDIT),
  [param('userId').isUUID().withMessage('Invalid user ID')],
  validateRequest,
  auditTrailController.getUserActivity
);
router.get('/system/activity',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_AUDIT),
  auditTrailController.getSystemActivity
);
router.get('/login-history',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_AUDIT),
  auditTrailController.getLoginHistory
);

// Audit Reports routes
const auditReportController = require('../controllers/audit/auditReportController');
router.get('/reports',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_AUDIT),
  auditReportController.getReports
);
router.get('/reports/compliance',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_AUDIT),
  auditReportController.getComplianceReport
);
router.get('/reports/exceptions',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_AUDIT),
  auditReportController.getExceptionReport
);
router.get('/reports/reconciliation',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_AUDIT),
  auditReportController.getReconciliationReport
);
router.get('/reports/anomalies',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_AUDIT),
  auditReportController.getAnomalyDetection
);

// Audit Reviews routes
const auditReviewController = require('../controllers/audit/auditReviewController');
router.get('/reviews/pending',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_AUDIT),
  auditReviewController.getPendingReviews
);
router.get('/reviews/:id',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_AUDIT),
  [param('id').isUUID().withMessage('Invalid review ID')],
  validateRequest,
  auditReviewController.getReviewById
);
router.post('/reviews/:id/comments',
  authenticate,
  checkPermission(PERMISSIONS.CREATE_AUDIT),
  [param('id').isUUID().withMessage('Invalid review ID')],
  validateRequest,
  auditReviewController.addComment
);
router.get('/reviews/history',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_AUDIT),
  auditReviewController.getReviewHistory
);

// Compliance routes
const complianceController = require('../controllers/audit/complianceController');
router.get('/compliance/checklist',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_AUDIT),
  complianceController.getChecklist
);
router.put('/compliance/checklist/:id',
  authenticate,
  checkPermission(PERMISSIONS.UPDATE_AUDIT),
  [param('id').isUUID().withMessage('Invalid compliance item ID')],
  validateRequest,
  complianceController.updateComplianceItem
);
router.get('/compliance/policies',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_AUDIT),
  complianceController.getPolicyDocuments
);
router.get('/compliance/calendar',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_AUDIT),
  complianceController.getComplianceCalendar
);

module.exports = router;
