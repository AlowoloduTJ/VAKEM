const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { checkPermission } = require('../middleware/permissions');
const { PERMISSIONS } = require('../utils/constants');
const validateRequest = require('../middleware/validateRequest');
const { body, param, query } = require('express-validator');

// Employee routes
const employeeController = require('../controllers/hr/employeeController');
router.get('/employees',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_HR),
  employeeController.getAllEmployees
);
router.get('/employees/:id',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_HR),
  [param('id').isUUID().withMessage('Invalid employee ID')],
  validateRequest,
  employeeController.getEmployeeById
);
router.post('/employees',
  authenticate,
  checkPermission(PERMISSIONS.MANAGE_EMPLOYEES),
  [
    body('firstName').notEmpty().withMessage('First name is required'),
    body('lastName').notEmpty().withMessage('Last name is required'),
    body('hireDate').optional().isISO8601().withMessage('Invalid date format')
  ],
  validateRequest,
  employeeController.createEmployee
);
router.put('/employees/:id',
  authenticate,
  checkPermission(PERMISSIONS.MANAGE_EMPLOYEES),
  [param('id').isUUID().withMessage('Invalid employee ID')],
  validateRequest,
  employeeController.updateEmployee
);
router.delete('/employees/:id',
  authenticate,
  checkPermission(PERMISSIONS.MANAGE_EMPLOYEES),
  [param('id').isUUID().withMessage('Invalid employee ID')],
  validateRequest,
  employeeController.deleteEmployee
);
router.get('/employees/:id/documents',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_HR),
  [param('id').isUUID().withMessage('Invalid employee ID')],
  validateRequest,
  employeeController.getEmployeeDocuments
);

// Attendance routes
const attendanceController = require('../controllers/hr/attendanceController');
router.get('/attendances',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_HR),
  attendanceController.getAllAttendances
);
router.get('/attendances/:id',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_HR),
  [param('id').isUUID().withMessage('Invalid attendance ID')],
  validateRequest,
  attendanceController.getAttendanceById
);
router.post('/attendances/check-in',
  authenticate,
  [
    body('employeeId').isUUID().withMessage('Valid employee ID is required')
  ],
  validateRequest,
  attendanceController.checkIn
);
router.post('/attendances/check-out',
  authenticate,
  [
    body('employeeId').isUUID().withMessage('Valid employee ID is required')
  ],
  validateRequest,
  attendanceController.checkOut
);
router.post('/attendances',
  authenticate,
  checkPermission(PERMISSIONS.MANAGE_ATTENDANCE),
  [
    body('employeeId').isUUID().withMessage('Valid employee ID is required'),
    body('date').isISO8601().withMessage('Valid date is required')
  ],
  validateRequest,
  attendanceController.createAttendance
);
router.put('/attendances/:id',
  authenticate,
  checkPermission(PERMISSIONS.MANAGE_ATTENDANCE),
  [param('id').isUUID().withMessage('Invalid attendance ID')],
  validateRequest,
  attendanceController.updateAttendance
);
router.get('/employees/:employeeId/attendance',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_HR),
  [param('employeeId').isUUID().withMessage('Invalid employee ID')],
  validateRequest,
  attendanceController.getEmployeeAttendance
);

// Leave routes
const leaveController = require('../controllers/hr/leaveController');
router.get('/leaves',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_HR),
  leaveController.getAllLeaves
);
router.get('/leaves/:id',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_HR),
  [param('id').isUUID().withMessage('Invalid leave ID')],
  validateRequest,
  leaveController.getLeaveById
);
router.post('/leaves',
  authenticate,
  [
    body('employeeId').isUUID().withMessage('Valid employee ID is required'),
    body('leaveTypeId').isUUID().withMessage('Valid leave type ID is required'),
    body('startDate').isISO8601().withMessage('Valid start date is required'),
    body('endDate').isISO8601().withMessage('Valid end date is required')
  ],
  validateRequest,
  leaveController.createLeave
);
router.post('/leaves/:id/approve',
  authenticate,
  checkPermission(PERMISSIONS.MANAGE_LEAVE),
  [param('id').isUUID().withMessage('Invalid leave ID')],
  validateRequest,
  leaveController.approveLeave
);
router.post('/leaves/:id/reject',
  authenticate,
  checkPermission(PERMISSIONS.MANAGE_LEAVE),
  [
    param('id').isUUID().withMessage('Invalid leave ID'),
    body('comments').notEmpty().withMessage('Rejection comments are required')
  ],
  validateRequest,
  leaveController.rejectLeave
);
router.post('/leaves/:id/cancel',
  authenticate,
  [param('id').isUUID().withMessage('Invalid leave ID')],
  validateRequest,
  leaveController.cancelLeave
);
router.get('/employees/:employeeId/leave-balance',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_HR),
  [param('employeeId').isUUID().withMessage('Invalid employee ID')],
  validateRequest,
  leaveController.getLeaveBalance
);

// Payroll routes
const payrollController = require('../controllers/hr/payrollController');
router.get('/payrolls',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_HR),
  payrollController.getAllPayrolls
);
router.get('/payrolls/:id',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_HR),
  [param('id').isUUID().withMessage('Invalid payroll ID')],
  validateRequest,
  payrollController.getPayrollById
);
router.post('/payrolls/process',
  authenticate,
  checkPermission(PERMISSIONS.MANAGE_PAYROLL),
  [
    body('employeeId').isUUID().withMessage('Valid employee ID is required'),
    body('payPeriod').notEmpty().withMessage('Pay period is required'),
    body('payDate').isISO8601().withMessage('Valid pay date is required')
  ],
  validateRequest,
  payrollController.processPayroll
);
router.put('/payrolls/:id',
  authenticate,
  checkPermission(PERMISSIONS.MANAGE_PAYROLL),
  [param('id').isUUID().withMessage('Invalid payroll ID')],
  validateRequest,
  payrollController.updatePayroll
);
router.post('/payrolls/:id/mark-paid',
  authenticate,
  checkPermission(PERMISSIONS.MANAGE_PAYROLL),
  [param('id').isUUID().withMessage('Invalid payroll ID')],
  validateRequest,
  payrollController.markAsPaid
);
router.get('/employees/:employeeId/payrolls',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_HR),
  [param('employeeId').isUUID().withMessage('Invalid employee ID')],
  validateRequest,
  payrollController.getEmployeePayrolls
);

// Department routes
const departmentController = require('../controllers/hr/departmentController');
router.get('/departments',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_HR),
  departmentController.getAllDepartments
);
router.get('/departments/structure',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_HR),
  departmentController.getDepartmentStructure
);
router.get('/departments/:id',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_HR),
  [param('id').isUUID().withMessage('Invalid department ID')],
  validateRequest,
  departmentController.getDepartmentById
);
router.post('/departments',
  authenticate,
  checkPermission(PERMISSIONS.MANAGE_EMPLOYEES),
  [
    body('name').notEmpty().withMessage('Department name is required')
  ],
  validateRequest,
  departmentController.createDepartment
);
router.put('/departments/:id',
  authenticate,
  checkPermission(PERMISSIONS.MANAGE_EMPLOYEES),
  [param('id').isUUID().withMessage('Invalid department ID')],
  validateRequest,
  departmentController.updateDepartment
);
router.delete('/departments/:id',
  authenticate,
  checkPermission(PERMISSIONS.MANAGE_EMPLOYEES),
  [param('id').isUUID().withMessage('Invalid department ID')],
  validateRequest,
  departmentController.deleteDepartment
);

// HR Reports routes
const hrReportController = require('../controllers/hr/hrReportController');
router.get('/reports/headcount',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_HR),
  hrReportController.getHeadcountReport
);
router.get('/reports/attendance',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_HR),
  hrReportController.getAttendanceReport
);
router.get('/reports/leave',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_HR),
  hrReportController.getLeaveReport
);
router.get('/reports/payroll',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_HR),
  hrReportController.getPayrollReport
);
router.get('/reports/turnover',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_HR),
  hrReportController.getTurnoverReport
);

module.exports = router;
