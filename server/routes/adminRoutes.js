const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');
const validateRequest = require('../middleware/validateRequest');
const { body, param, query } = require('express-validator');

// Backup routes
const {
  createManualBackup,
  getBackups,
  restoreFromBackup,
  cleanupBackups
} = require('../controllers/admin/backupController');

router.post('/backups', authenticate, adminOnly, createManualBackup);
router.get('/backups', authenticate, adminOnly, getBackups);
router.post('/backups/:backupId/restore', authenticate, adminOnly, restoreFromBackup);
router.post('/backups/cleanup', authenticate, adminOnly, cleanupBackups);

// User routes
const userController = require('../controllers/admin/userController');
router.get('/users',
  authenticate,
  adminOnly,
  userController.getAllUsers
);
router.get('/users/:id',
  authenticate,
  adminOnly,
  [param('id').isUUID().withMessage('Invalid user ID')],
  validateRequest,
  userController.getUserById
);
router.post('/users',
  authenticate,
  adminOnly,
  [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('firstName').notEmpty().withMessage('First name is required'),
    body('lastName').notEmpty().withMessage('Last name is required'),
    body('roleId').isUUID().withMessage('Valid role ID is required')
  ],
  validateRequest,
  userController.createUser
);
router.put('/users/:id',
  authenticate,
  adminOnly,
  [param('id').isUUID().withMessage('Invalid user ID')],
  validateRequest,
  userController.updateUser
);
router.delete('/users/:id',
  authenticate,
  adminOnly,
  [param('id').isUUID().withMessage('Invalid user ID')],
  validateRequest,
  userController.deleteUser
);
router.post('/users/:id/reset-password',
  authenticate,
  adminOnly,
  [
    param('id').isUUID().withMessage('Invalid user ID'),
    body('newPassword').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
  ],
  validateRequest,
  userController.resetUserPassword
);
router.get('/users/:id/activity',
  authenticate,
  adminOnly,
  [param('id').isUUID().withMessage('Invalid user ID')],
  validateRequest,
  userController.getUserActivity
);

// Role routes
const roleController = require('../controllers/admin/roleController');
router.get('/roles',
  authenticate,
  adminOnly,
  roleController.getAllRoles
);
router.get('/roles/:id',
  authenticate,
  adminOnly,
  [param('id').isUUID().withMessage('Invalid role ID')],
  validateRequest,
  roleController.getRoleById
);
router.post('/roles',
  authenticate,
  adminOnly,
  [
    body('name').notEmpty().withMessage('Role name is required'),
    body('permissionIds').optional().isArray()
  ],
  validateRequest,
  roleController.createRole
);
router.put('/roles/:id',
  authenticate,
  adminOnly,
  [param('id').isUUID().withMessage('Invalid role ID')],
  validateRequest,
  roleController.updateRole
);
router.delete('/roles/:id',
  authenticate,
  adminOnly,
  [param('id').isUUID().withMessage('Invalid role ID')],
  validateRequest,
  roleController.deleteRole
);
router.get('/roles/:id/permissions',
  authenticate,
  adminOnly,
  [param('id').isUUID().withMessage('Invalid role ID')],
  validateRequest,
  roleController.getRolePermissions
);

// Permission routes
const permissionController = require('../controllers/admin/permissionController');
router.get('/permissions',
  authenticate,
  adminOnly,
  permissionController.getAllPermissions
);
router.get('/permissions/:id',
  authenticate,
  adminOnly,
  [param('id').isUUID().withMessage('Invalid permission ID')],
  validateRequest,
  permissionController.getPermissionById
);
router.post('/permissions',
  authenticate,
  adminOnly,
  [
    body('name').notEmpty().withMessage('Permission name is required')
  ],
  validateRequest,
  permissionController.createPermission
);
router.put('/permissions/:id',
  authenticate,
  adminOnly,
  [param('id').isUUID().withMessage('Invalid permission ID')],
  validateRequest,
  permissionController.updatePermission
);
router.delete('/permissions/:id',
  authenticate,
  adminOnly,
  [param('id').isUUID().withMessage('Invalid permission ID')],
  validateRequest,
  permissionController.deletePermission
);
router.get('/permissions/resource/:resource',
  authenticate,
  adminOnly,
  permissionController.getPermissionsByResource
);

// Settings routes
const settingsController = require('../controllers/admin/settingsController');
router.get('/settings',
  authenticate,
  adminOnly,
  settingsController.getAllSettings
);
router.get('/settings/category/:category',
  authenticate,
  adminOnly,
  settingsController.getSettingsByCategory
);
router.get('/settings/key/:key',
  authenticate,
  adminOnly,
  settingsController.getSettingByKey
);
router.post('/settings',
  authenticate,
  adminOnly,
  [
    body('key').notEmpty().withMessage('Setting key is required'),
    body('value').notEmpty().withMessage('Setting value is required')
  ],
  validateRequest,
  settingsController.createSetting
);
router.put('/settings/key/:key',
  authenticate,
  adminOnly,
  validateRequest,
  settingsController.updateSetting
);
router.put('/settings/bulk',
  authenticate,
  adminOnly,
  [
    body('settings').isArray({ min: 1 }).withMessage('Settings array is required')
  ],
  validateRequest,
  settingsController.updateMultipleSettings
);
router.delete('/settings/key/:key',
  authenticate,
  adminOnly,
  settingsController.deleteSetting
);

// Approval routes
const approvalController = require('../controllers/admin/approvalController');
router.get('/approvals',
  authenticate,
  approvalController.getAllApprovals
);
router.get('/approvals/pending',
  authenticate,
  approvalController.getPendingApprovals
);
router.get('/approvals/:id',
  authenticate,
  [param('id').isUUID().withMessage('Invalid approval ID')],
  validateRequest,
  approvalController.getApprovalById
);
router.post('/approvals',
  authenticate,
  [
    body('type').notEmpty().withMessage('Approval type is required'),
    body('title').notEmpty().withMessage('Title is required')
  ],
  validateRequest,
  approvalController.createApproval
);
router.post('/approvals/:id/approve',
  authenticate,
  [param('id').isUUID().withMessage('Invalid approval ID')],
  validateRequest,
  approvalController.approveRequest
);
router.post('/approvals/:id/reject',
  authenticate,
  [
    param('id').isUUID().withMessage('Invalid approval ID'),
    body('comments').notEmpty().withMessage('Rejection comments are required')
  ],
  validateRequest,
  approvalController.rejectRequest
);
router.post('/approvals/:id/cancel',
  authenticate,
  [param('id').isUUID().withMessage('Invalid approval ID')],
  validateRequest,
  approvalController.cancelApproval
);

module.exports = router;
