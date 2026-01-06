const { body, param } = require('express-validator');

const clientValidation = {
  create: [
    body('name').notEmpty().withMessage('Client name is required'),
    body('email').optional().isEmail().withMessage('Invalid email format'),
    body('phone').optional().notEmpty().withMessage('Phone cannot be empty')
  ],
  createInvoice: [
    param('id').isUUID().withMessage('Invalid client ID'),
    body('invoiceNumber').notEmpty().withMessage('Invoice number is required'),
    body('invoiceDate').isISO8601().withMessage('Invalid invoice date'),
    body('dueDate').isISO8601().withMessage('Invalid due date'),
    body('totalAmount').isFloat({ min: 0 }).withMessage('Total amount must be a positive number'),
    body('items').optional().isArray().withMessage('Items must be an array')
  ],
  createPayment: [
    param('id').isUUID().withMessage('Invalid client ID'),
    body('paymentNumber').notEmpty().withMessage('Payment number is required'),
    body('amount').isFloat({ min: 0.01 }).withMessage('Amount must be greater than 0'),
    body('paymentMethod').isIn(['cash', 'bank_transfer', 'cheque', 'card', 'other']).withMessage('Invalid payment method'),
    body('paymentDate').isISO8601().withMessage('Invalid payment date')
  ]
};

const customerValidation = {
  create: [
    body('name').notEmpty().withMessage('Customer name is required'),
    body('email').optional().isEmail().withMessage('Invalid email format'),
    body('phone').optional().notEmpty().withMessage('Phone cannot be empty')
  ],
  createOrder: [
    param('id').isUUID().withMessage('Invalid customer ID'),
    body('orderNumber').notEmpty().withMessage('Order number is required'),
    body('totalAmount').isFloat({ min: 0 }).withMessage('Total amount must be a positive number'),
    body('items').optional().isArray().withMessage('Items must be an array')
  ]
};

const expenseValidation = {
  create: [
    body('expenseNumber').notEmpty().withMessage('Expense number is required'),
    body('categoryId').isUUID().withMessage('Invalid category ID'),
    body('amount').isFloat({ min: 0.01 }).withMessage('Amount must be greater than 0'),
    body('expenseDate').isISO8601().withMessage('Invalid expense date'),
    body('paymentMethod').isIn(['cash', 'bank_transfer', 'cheque', 'card', 'other']).withMessage('Invalid payment method')
  ]
};

const reimbursementValidation = {
  create: [
    body('reimbursementNumber').notEmpty().withMessage('Reimbursement number is required'),
    body('totalAmount').isFloat({ min: 0.01 }).withMessage('Total amount must be greater than 0'),
    body('items').isArray({ min: 1 }).withMessage('At least one item is required'),
    body('items.*.description').notEmpty().withMessage('Item description is required'),
    body('items.*.amount').isFloat({ min: 0.01 }).withMessage('Item amount must be greater than 0')
  ]
};

const journalEntryValidation = {
  create: [
    body('entryNumber').notEmpty().withMessage('Entry number is required'),
    body('entryDate').isISO8601().withMessage('Invalid entry date'),
    body('transactions').isArray({ min: 2 }).withMessage('At least two transactions are required'),
    body('transactions.*.accountId').isUUID().withMessage('Invalid account ID'),
    body('transactions.*.debit').optional().isFloat({ min: 0 }).withMessage('Debit must be a positive number'),
    body('transactions.*.credit').optional().isFloat({ min: 0 }).withMessage('Credit must be a positive number')
  ]
};

module.exports = {
  clientValidation,
  customerValidation,
  expenseValidation,
  reimbursementValidation,
  journalEntryValidation
};
