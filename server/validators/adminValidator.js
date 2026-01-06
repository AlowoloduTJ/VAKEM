const { body, param } = require('express-validator');

const userValidation = {
  create: [
    body('username').notEmpty().withMessage('Username is required'),
    body('email').isEmail().withMessage('Invalid email format'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('roleId').isUUID().withMessage('Invalid role ID')
  ],
  update: [
    param('id').isUUID().withMessage('Invalid user ID'),
    body('username').optional().notEmpty().withMessage('Username cannot be empty'),
    body('email').optional().isEmail().withMessage('Invalid email format')
  ]
};

const roleValidation = {
  create: [
    body('name').notEmpty().withMessage('Role name is required'),
    body('description').optional().notEmpty().withMessage('Description cannot be empty')
  ],
  update: [
    param('id').isUUID().withMessage('Invalid role ID'),
    body('name').optional().notEmpty().withMessage('Role name cannot be empty')
  ]
};

const settingsValidation = {
  update: [
    body('systemName').optional().notEmpty().withMessage('System name cannot be empty'),
    body('sessionTimeout').optional().isInt({ min: 1 }).withMessage('Session timeout must be a positive integer'),
    body('maxLoginAttempts').optional().isInt({ min: 1 }).withMessage('Max login attempts must be a positive integer')
  ]
};

const approvalValidation = {
  approve: [
    param('id').isUUID().withMessage('Invalid approval ID'),
    body('comments').optional().notEmpty().withMessage('Comments cannot be empty')
  ],
  reject: [
    param('id').isUUID().withMessage('Invalid approval ID'),
    body('reason').notEmpty().withMessage('Rejection reason is required')
  ]
};

module.exports = {
  userValidation,
  roleValidation,
  settingsValidation,
  approvalValidation
};
