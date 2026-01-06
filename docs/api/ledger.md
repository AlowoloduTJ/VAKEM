# Ledger Management API

## Clients

### GET /api/ledger/clients
Get all clients.

### POST /api/ledger/clients
Create client.

**Request Body:**
```json
{
  "name": "Client ABC",
  "code": "CL-001",
  "email": "client@example.com",
  "phone": "+1234567890",
  "address": "123 Client St"
}
```

### GET /api/ledger/clients/:id/invoices
Get client invoices.

### POST /api/ledger/clients/:id/invoices
Create invoice for client.

**Request Body:**
```json
{
  "invoiceNumber": "INV-001",
  "invoiceDate": "2024-01-15",
  "dueDate": "2024-01-30",
  "items": [
    {
      "description": "Product A",
      "quantity": 10,
      "unitPrice": 100.00
    }
  ],
  "tax": 10.00,
  "discount": 0.00
}
```

### GET /api/ledger/clients/:id/payments
Get client payments.

### POST /api/ledger/clients/:id/payments
Record client payment.

**Request Body:**
```json
{
  "paymentNumber": "PAY-001",
  "paymentDate": "2024-01-20",
  "amount": 1000.00,
  "paymentMethod": "bank_transfer",
  "referenceNumber": "TXN-123456"
}
```

## Customers

### GET /api/ledger/customers
Get all customers.

### POST /api/ledger/customers
Create customer.

### GET /api/ledger/customers/:id/orders
Get customer orders.

### POST /api/ledger/customers/:id/orders
Create customer order.

### GET /api/ledger/customers/:id/payments
Get customer payments.

### POST /api/ledger/customers/:id/payments
Record customer payment.

## Expenses

### GET /api/ledger/expenses
Get all expenses.

### POST /api/ledger/expenses
Create expense.

**Request Body:**
```json
{
  "expenseNumber": "EXP-001",
  "categoryId": "category-uuid",
  "amount": 500.00,
  "expenseDate": "2024-01-15",
  "description": "Office supplies",
  "paymentMethod": "cash"
}
```

### GET /api/ledger/expenses/categories
Get expense categories.

### GET /api/ledger/expenses/recurring
Get recurring expenses.

## Reimbursements

### GET /api/ledger/reimbursements
Get all reimbursements.

### POST /api/ledger/reimbursements
Create reimbursement request.

**Request Body:**
```json
{
  "reimbursementNumber": "REIM-001",
  "items": [
    {
      "description": "Travel expense",
      "amount": 200.00,
      "expenseDate": "2024-01-10",
      "category": "Transportation"
    }
  ]
}
```

### GET /api/ledger/reimbursements/:id/retirements
Get retirements for reimbursement.

## General Ledger

### GET /api/ledger/accounts
Get chart of accounts.

### GET /api/ledger/journal-entries
Get journal entries.

### POST /api/ledger/journal-entries
Create journal entry.

**Request Body:**
```json
{
  "entryNumber": "JE-001",
  "entryDate": "2024-01-15",
  "description": "Monthly adjustment",
  "transactions": [
    {
      "accountId": "account-uuid-1",
      "debit": 1000.00,
      "credit": 0.00
    },
    {
      "accountId": "account-uuid-2",
      "debit": 0.00,
      "credit": 1000.00
    }
  ]
}
```

### GET /api/ledger/trial-balance
Get trial balance report.
