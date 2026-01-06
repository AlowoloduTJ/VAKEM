const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { checkPermission } = require('../middleware/permissions');
const { PERMISSIONS } = require('../utils/constants');
const validateRequest = require('../middleware/validateRequest');
const { param } = require('express-validator');

// Client Ledger routes
const clientLedgerController = require('../controllers/ledger/clientLedgerController');
router.get('/clients',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_LEDGER),
  clientLedgerController.getAllClients
);
router.get('/clients/:id',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_LEDGER),
  [param('id').isUUID().withMessage('Invalid client ID')],
  validateRequest,
  clientLedgerController.getClientById
);
router.post('/clients',
  authenticate,
  checkPermission(PERMISSIONS.CREATE_LEDGER),
  clientLedgerController.createClient
);
router.put('/clients/:id',
  authenticate,
  checkPermission(PERMISSIONS.UPDATE_LEDGER),
  [param('id').isUUID().withMessage('Invalid client ID')],
  validateRequest,
  clientLedgerController.updateClient
);
router.get('/clients/:id/transactions',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_LEDGER),
  [param('id').isUUID().withMessage('Invalid client ID')],
  validateRequest,
  clientLedgerController.getClientTransactions
);
router.get('/clients/:id/invoices',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_LEDGER),
  [param('id').isUUID().withMessage('Invalid client ID')],
  validateRequest,
  clientLedgerController.getClientInvoices
);
router.post('/clients/:id/invoices',
  authenticate,
  checkPermission(PERMISSIONS.CREATE_LEDGER),
  [param('id').isUUID().withMessage('Invalid client ID')],
  validateRequest,
  clientLedgerController.createInvoice
);
router.get('/clients/:id/payments',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_LEDGER),
  [param('id').isUUID().withMessage('Invalid client ID')],
  validateRequest,
  clientLedgerController.getClientPayments
);
router.post('/clients/:id/payments',
  authenticate,
  checkPermission(PERMISSIONS.CREATE_LEDGER),
  [param('id').isUUID().withMessage('Invalid client ID')],
  validateRequest,
  clientLedgerController.createPayment
);

// Customer Ledger routes
const customerLedgerController = require('../controllers/ledger/customerLedgerController');
router.get('/customers',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_LEDGER),
  customerLedgerController.getAllCustomers
);
router.get('/customers/:id',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_LEDGER),
  [param('id').isUUID().withMessage('Invalid customer ID')],
  validateRequest,
  customerLedgerController.getCustomerById
);
router.post('/customers',
  authenticate,
  checkPermission(PERMISSIONS.CREATE_LEDGER),
  customerLedgerController.createCustomer
);
router.put('/customers/:id',
  authenticate,
  checkPermission(PERMISSIONS.UPDATE_LEDGER),
  [param('id').isUUID().withMessage('Invalid customer ID')],
  validateRequest,
  customerLedgerController.updateCustomer
);
router.get('/customers/:id/orders',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_LEDGER),
  [param('id').isUUID().withMessage('Invalid customer ID')],
  validateRequest,
  customerLedgerController.getCustomerOrders
);
router.post('/customers/:id/orders',
  authenticate,
  checkPermission(PERMISSIONS.CREATE_LEDGER),
  [param('id').isUUID().withMessage('Invalid customer ID')],
  validateRequest,
  customerLedgerController.createOrder
);
router.get('/customers/:id/payments',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_LEDGER),
  [param('id').isUUID().withMessage('Invalid customer ID')],
  validateRequest,
  customerLedgerController.getCustomerPayments
);
router.post('/customers/:id/payments',
  authenticate,
  checkPermission(PERMISSIONS.CREATE_LEDGER),
  [param('id').isUUID().withMessage('Invalid customer ID')],
  validateRequest,
  customerLedgerController.createPayment
);

// Division Ledger routes
const divisionLedgerController = require('../controllers/ledger/divisionLedgerController');
router.get('/divisions',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_LEDGER),
  divisionLedgerController.getAllDivisions
);
router.get('/divisions/:id',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_LEDGER),
  [param('id').isUUID().withMessage('Invalid division ID')],
  validateRequest,
  divisionLedgerController.getDivisionById
);
router.post('/divisions',
  authenticate,
  checkPermission(PERMISSIONS.CREATE_LEDGER),
  divisionLedgerController.createDivision
);
router.get('/divisions/:id/budget',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_LEDGER),
  [param('id').isUUID().withMessage('Invalid division ID')],
  validateRequest,
  divisionLedgerController.getDivisionBudget
);
router.get('/divisions/:id/transactions',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_LEDGER),
  [param('id').isUUID().withMessage('Invalid division ID')],
  validateRequest,
  divisionLedgerController.getDivisionTransactions
);

// Expense routes
const expenseController = require('../controllers/ledger/expenseController');
router.get('/expenses',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_LEDGER),
  expenseController.getAllExpenses
);
router.post('/expenses',
  authenticate,
  checkPermission(PERMISSIONS.CREATE_LEDGER),
  expenseController.createExpense
);
router.get('/expenses/categories',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_LEDGER),
  expenseController.getCategories
);
router.get('/expenses/recurring',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_LEDGER),
  expenseController.getRecurringExpenses
);

// Reimbursement routes
const reimbursementController = require('../controllers/ledger/reimbursementController');
router.get('/reimbursements',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_LEDGER),
  reimbursementController.getAllReimbursements
);
router.post('/reimbursements',
  authenticate,
  checkPermission(PERMISSIONS.CREATE_LEDGER),
  reimbursementController.createReimbursement
);
router.get('/reimbursements/:id/retirements',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_LEDGER),
  [param('id').isUUID().withMessage('Invalid reimbursement ID')],
  validateRequest,
  reimbursementController.getRetirements
);

// General Ledger routes
const generalLedgerController = require('../controllers/ledger/generalLedgerController');
router.get('/accounts',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_LEDGER),
  generalLedgerController.getAccounts
);
router.get('/journal-entries',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_LEDGER),
  generalLedgerController.getJournalEntries
);
router.post('/journal-entries',
  authenticate,
  checkPermission(PERMISSIONS.CREATE_LEDGER),
  generalLedgerController.createJournalEntry
);
router.get('/transactions',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_LEDGER),
  generalLedgerController.getTransactions
);
router.get('/trial-balance',
  authenticate,
  checkPermission(PERMISSIONS.VIEW_LEDGER),
  generalLedgerController.getTrialBalance
);

module.exports = router;
