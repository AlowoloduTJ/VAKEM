const { body, param } = require('express-validator');

const employeeValidation = {
  create: [
    body('firstName').notEmpty().withMessage('First name is required'),
    body('lastName').notEmpty().withMessage('Last name is required'),
    body('employeeNumber').notEmpty().withMessage('Employee number is required'),
    body('email').optional().isEmail().withMessage('Invalid email format'),
    body('phone').optional().notEmpty().withMessage('Phone cannot be empty'),
    body('departmentId').isUUID().withMessage('Invalid department ID'),
    body('hireDate').isISO8601().withMessage('Invalid hire date')
  ],
  update: [
    param('id').isUUID().withMessage('Invalid employee ID'),
    body('firstName').optional().notEmpty().withMessage('First name cannot be empty'),
    body('lastName').optional().notEmpty().withMessage('Last name cannot be empty')
  ]
};

const attendanceValidation = {
  mark: [
    body('employeeId').isUUID().withMessage('Invalid employee ID'),
    body('status').isIn(['present', 'absent', 'late', 'leave']).withMessage('Invalid attendance status'),
    body('checkInTime').optional().isISO8601().withMessage('Invalid check-in time'),
    body('checkOutTime').optional().isISO8601().withMessage('Invalid check-out time')
  ]
};

const leaveValidation = {
  create: [
    body('employeeId').isUUID().withMessage('Invalid employee ID'),
    body('leaveTypeId').isUUID().withMessage('Invalid leave type ID'),
    body('startDate').isISO8601().withMessage('Invalid start date'),
    body('endDate').isISO8601().withMessage('Invalid end date'),
    body('reason').notEmpty().withMessage('Reason is required')
  ],
  approve: [
    param('id').isUUID().withMessage('Invalid leave ID')
  ]
};

const payrollValidation = {
  process: [
    body('payPeriod').notEmpty().withMessage('Pay period is required'),
    body('payDate').isISO8601().withMessage('Invalid pay date'),
    body('employees').isArray({ min: 1 }).withMessage('At least one employee is required'),
    body('employees.*').isUUID().withMessage('Invalid employee ID')
  ]
};

module.exports = {
  employeeValidation,
  attendanceValidation,
  leaveValidation,
  payrollValidation
};
