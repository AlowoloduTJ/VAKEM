# Database Schema

## Overview

The database uses UUID primary keys and follows a relational model with proper foreign key constraints.

## Core Tables

### Authentication
- `users` - User accounts
- `roles` - User roles
- `permissions` - System permissions
- `sessions` - Active sessions

### Warehouse
- `inventory` - Inventory items
- `inventory_categories` - Item categories
- `suppliers` - Supplier information
- `bulk_purchases` - Purchase orders
- `stock_transfers` - Stock movements
- `reorder_levels` - Reorder configurations

### Production
- `production_orders` - Production orders
- `material_requisitions` - Material requests
- `work_in_progress` - WIP tracking
- `quality_control` - QC records
- `finished_goods` - Completed products

### Ledger
- `clients` - Client accounts
- `customers` - Customer accounts
- `expenses` - Expense records
- `reimbursements` - Reimbursement requests
- `accounts` - Chart of accounts
- `journal_entries` - Journal entries

### HR
- `employees` - Employee records
- `departments` - Department structure
- `attendance` - Attendance records
- `leaves` - Leave requests
- `payrolls` - Payroll records

### Audit
- `audit_trails` - System audit logs
- `audit_reviews` - Audit reviews
- `compliance_items` - Compliance checklist
- `system_logs` - System event logs

## Relationships

- Users belong to Roles
- Inventory belongs to Categories and Suppliers
- Production Orders have Material Requisitions
- Clients have Invoices and Payments
- Employees belong to Departments

## Indexes

Key indexes on:
- Email addresses
- Code fields
- Foreign keys
- Timestamp fields for queries
