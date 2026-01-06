const { User } = require('./auth/User');
const { Role } = require('./auth/Role');
const { Permission } = require('./auth/Permission');
const { Session } = require('./auth/Session');
const { Inventory } = require('./warehouse/Inventory');
const { InventoryCategory } = require('./warehouse/InventoryCategory');
const { BulkPurchase } = require('./warehouse/BulkPurchase');
const { BulkPurchaseItem } = require('./warehouse/BulkPurchaseItem');
const { Supplier } = require('./warehouse/Supplier');
const { StockTransfer } = require('./warehouse/StockTransfer');
const { StockMovement } = require('./warehouse/StockMovement');
const { ProductionOrder } = require('./production/ProductionOrder');
const { MaterialRequisition } = require('./production/MaterialRequisition');
const { MaterialRequisitionItem } = require('./production/MaterialRequisitionItem');
const { FinishedGoods } = require('./production/FinishedGoods');
const { WorkInProgress } = require('./production/WorkInProgress');
const { QualityControl } = require('./production/QualityControl');
const { ProductionSchedule } = require('./production/ProductionSchedule');
const { Wastage } = require('./production/Wastage');
const { ReorderLevel } = require('./warehouse/ReorderLevel');
const { Client } = require('./ledger/clients/Client');
const { ClientTransaction } = require('./ledger/clients/ClientTransaction');
const { ClientInvoice } = require('./ledger/clients/ClientInvoice');
const { ClientPayment } = require('./ledger/clients/ClientPayment');
const { Customer } = require('./ledger/customers/Customer');
const { CustomerTransaction } = require('./ledger/customers/CustomerTransaction');
const { CustomerOrder } = require('./ledger/customers/CustomerOrder');
const { CustomerPayment } = require('./ledger/customers/CustomerPayment');
const { Division } = require('./ledger/divisions/Division');
const { DivisionBudget } = require('./ledger/divisions/DivisionBudget');
const { DivisionTransaction } = require('./ledger/divisions/DivisionTransaction');
const { Expense } = require('./ledger/expenses/Expense');
const { ExpenseCategory } = require('./ledger/expenses/ExpenseCategory');
const { RecurringExpense } = require('./ledger/expenses/RecurringExpense');
const { Reimbursement } = require('./ledger/reimbursements/Reimbursement');
const { ReimbursementItem } = require('./ledger/reimbursements/ReimbursementItem');
const { Retirement } = require('./ledger/reimbursements/Retirement');
const { Account } = require('./ledger/Account');
const { JournalEntry } = require('./ledger/JournalEntry');
const { Transaction } = require('./ledger/Transaction');
const { Employee } = require('./hr/Employee');
const { Department } = require('./hr/Department');
const { Attendance } = require('./hr/Attendance');
const { Leave } = require('./hr/Leave');
const { LeaveType } = require('./hr/LeaveType');
const { Payroll } = require('./hr/Payroll');
const { SalaryStructure } = require('./hr/SalaryStructure');
const { EmployeeDocument } = require('./hr/EmployeeDocument');
const { AuditTrail } = require('./audit/AuditTrail');
const { AuditReview } = require('./audit/AuditReview');
const { ComplianceItem } = require('./audit/ComplianceItem');
const { SystemLog } = require('./audit/SystemLog');
const { Setting } = require('./admin/Setting');
const { Backup } = require('./admin/Backup');
const { Approval } = require('./admin/Approval');
const { ApprovalWorkflow } = require('./admin/ApprovalWorkflow');
const { Notification } = require('./admin/Notification');

// Define associations
User.belongsTo(Role, { foreignKey: 'roleId', as: 'role' });
Role.hasMany(User, { foreignKey: 'roleId', as: 'users' });

Role.belongsToMany(Permission, { through: 'role_permissions', as: 'permissions' });
Permission.belongsToMany(Role, { through: 'role_permissions', as: 'roles' });

Session.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(Session, { foreignKey: 'userId', as: 'sessions' });

Inventory.belongsTo(InventoryCategory, { foreignKey: 'categoryId', as: 'category' });
InventoryCategory.hasMany(Inventory, { foreignKey: 'categoryId', as: 'inventory' });

Inventory.belongsTo(Supplier, { foreignKey: 'supplierId', as: 'supplier' });
Supplier.hasMany(Inventory, { foreignKey: 'supplierId', as: 'inventory' });

BulkPurchase.belongsTo(Supplier, { foreignKey: 'supplierId', as: 'supplier' });
Supplier.hasMany(BulkPurchase, { foreignKey: 'supplierId', as: 'purchases' });

BulkPurchase.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });
BulkPurchaseItem.belongsTo(BulkPurchase, { foreignKey: 'bulkPurchaseId', as: 'purchase' });
BulkPurchase.hasMany(BulkPurchaseItem, { foreignKey: 'bulkPurchaseId', as: 'items' });

BulkPurchaseItem.belongsTo(Inventory, { foreignKey: 'inventoryId', as: 'inventory' });

StockTransfer.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });
StockMovement.belongsTo(Inventory, { foreignKey: 'inventoryId', as: 'inventory' });
StockMovement.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });

ProductionOrder.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });
MaterialRequisition.belongsTo(ProductionOrder, { foreignKey: 'productionOrderId', as: 'productionOrder' });
MaterialRequisition.belongsTo(User, { foreignKey: 'requestedBy', as: 'requester' });
MaterialRequisition.belongsTo(User, { foreignKey: 'approvedBy', as: 'approver' });

MaterialRequisitionItem.belongsTo(MaterialRequisition, { foreignKey: 'materialRequisitionId', as: 'requisition' });
MaterialRequisition.hasMany(MaterialRequisitionItem, { foreignKey: 'materialRequisitionId', as: 'items' });

MaterialRequisitionItem.belongsTo(Inventory, { foreignKey: 'inventoryId', as: 'inventory' });

FinishedGoods.belongsTo(ProductionOrder, { foreignKey: 'productionOrderId', as: 'productionOrder' });
WorkInProgress.belongsTo(ProductionOrder, { foreignKey: 'productionOrderId', as: 'productionOrder' });
WorkInProgress.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });
QualityControl.belongsTo(ProductionOrder, { foreignKey: 'productionOrderId', as: 'productionOrder' });
QualityControl.belongsTo(FinishedGoods, { foreignKey: 'finishedGoodsId', as: 'finishedGoods' });
QualityControl.belongsTo(User, { foreignKey: 'inspectorId', as: 'inspector' });
ProductionSchedule.belongsTo(ProductionOrder, { foreignKey: 'productionOrderId', as: 'productionOrder' });
Wastage.belongsTo(ProductionOrder, { foreignKey: 'productionOrderId', as: 'productionOrder' });
Wastage.belongsTo(Inventory, { foreignKey: 'materialId', as: 'material' });
Wastage.belongsTo(User, { foreignKey: 'recordedBy', as: 'recorder' });
Wastage.belongsTo(User, { foreignKey: 'approvedBy', as: 'approver' });
ReorderLevel.belongsTo(Inventory, { foreignKey: 'inventoryId', as: 'inventory' });
ReorderLevel.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });

// Client Ledger Associations
ClientTransaction.belongsTo(Client, { foreignKey: 'clientId', as: 'client' });
ClientTransaction.belongsTo(ClientInvoice, { foreignKey: 'relatedInvoiceId', as: 'invoice' });
ClientTransaction.belongsTo(ClientPayment, { foreignKey: 'relatedPaymentId', as: 'payment' });
ClientTransaction.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });
Client.hasMany(ClientTransaction, { foreignKey: 'clientId', as: 'transactions' });
ClientInvoice.belongsTo(Client, { foreignKey: 'clientId', as: 'client' });
ClientInvoice.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });
Client.hasMany(ClientInvoice, { foreignKey: 'clientId', as: 'invoices' });
ClientPayment.belongsTo(Client, { foreignKey: 'clientId', as: 'client' });
ClientPayment.belongsTo(ClientInvoice, { foreignKey: 'invoiceId', as: 'invoice' });
ClientPayment.belongsTo(User, { foreignKey: 'receivedBy', as: 'receiver' });
Client.hasMany(ClientPayment, { foreignKey: 'clientId', as: 'payments' });

// Customer Ledger Associations
CustomerTransaction.belongsTo(Customer, { foreignKey: 'customerId', as: 'customer' });
CustomerTransaction.belongsTo(CustomerOrder, { foreignKey: 'relatedOrderId', as: 'order' });
CustomerTransaction.belongsTo(CustomerPayment, { foreignKey: 'relatedPaymentId', as: 'payment' });
CustomerTransaction.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });
Customer.hasMany(CustomerTransaction, { foreignKey: 'customerId', as: 'transactions' });
CustomerOrder.belongsTo(Customer, { foreignKey: 'customerId', as: 'customer' });
CustomerOrder.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });
Customer.hasMany(CustomerOrder, { foreignKey: 'customerId', as: 'orders' });
CustomerPayment.belongsTo(Customer, { foreignKey: 'customerId', as: 'customer' });
CustomerPayment.belongsTo(CustomerOrder, { foreignKey: 'orderId', as: 'order' });
CustomerPayment.belongsTo(User, { foreignKey: 'receivedBy', as: 'receiver' });
Customer.hasMany(CustomerPayment, { foreignKey: 'customerId', as: 'payments' });

// Division Ledger Associations
Division.belongsTo(User, { foreignKey: 'managerId', as: 'manager' });
DivisionBudget.belongsTo(Division, { foreignKey: 'divisionId', as: 'division' });
DivisionBudget.belongsTo(User, { foreignKey: 'approvedBy', as: 'approver' });
Division.hasMany(DivisionBudget, { foreignKey: 'divisionId', as: 'budgets' });
DivisionTransaction.belongsTo(Division, { foreignKey: 'divisionId', as: 'division' });
DivisionTransaction.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });
DivisionTransaction.belongsTo(User, { foreignKey: 'approvedBy', as: 'approver' });
Division.hasMany(DivisionTransaction, { foreignKey: 'divisionId', as: 'transactions' });

// Expense Associations
Expense.belongsTo(ExpenseCategory, { foreignKey: 'categoryId', as: 'category' });
Expense.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });
Expense.belongsTo(User, { foreignKey: 'approvedBy', as: 'approver' });
ExpenseCategory.hasMany(Expense, { foreignKey: 'categoryId', as: 'expenses' });
ExpenseCategory.belongsTo(ExpenseCategory, { foreignKey: 'parentCategoryId', as: 'parent' });
ExpenseCategory.hasMany(ExpenseCategory, { foreignKey: 'parentCategoryId', as: 'children' });
RecurringExpense.belongsTo(ExpenseCategory, { foreignKey: 'categoryId', as: 'category' });
RecurringExpense.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });

// Reimbursement Associations
Reimbursement.belongsTo(User, { foreignKey: 'approvedBy', as: 'approver' });
ReimbursementItem.belongsTo(Reimbursement, { foreignKey: 'reimbursementId', as: 'reimbursement' });
Reimbursement.hasMany(ReimbursementItem, { foreignKey: 'reimbursementId', as: 'items' });
Retirement.belongsTo(Reimbursement, { foreignKey: 'reimbursementId', as: 'reimbursement' });
Retirement.belongsTo(User, { foreignKey: 'approvedBy', as: 'approver' });

// General Ledger Associations
Account.belongsTo(Account, { foreignKey: 'parentAccountId', as: 'parent' });
Account.hasMany(Account, { foreignKey: 'parentAccountId', as: 'children' });
JournalEntry.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });
JournalEntry.belongsTo(User, { foreignKey: 'postedBy', as: 'poster' });
Transaction.belongsTo(JournalEntry, { foreignKey: 'journalEntryId', as: 'journalEntry' });
Transaction.belongsTo(Account, { foreignKey: 'accountId', as: 'account' });
Transaction.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });
JournalEntry.hasMany(Transaction, { foreignKey: 'journalEntryId', as: 'transactions' });
Account.hasMany(Transaction, { foreignKey: 'accountId', as: 'transactions' });

AuditTrail.belongsTo(User, { foreignKey: 'userId', as: 'user' });
Backup.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });

Approval.belongsTo(User, { foreignKey: 'requestedBy', as: 'requester' });
Approval.belongsTo(User, { foreignKey: 'approvedBy', as: 'approver' });
Approval.belongsTo(ApprovalWorkflow, { foreignKey: 'workflowId', as: 'workflow' });
ApprovalWorkflow.hasMany(Approval, { foreignKey: 'workflowId', as: 'approvals' });

// HR Associations
Employee.belongsTo(Department, { foreignKey: 'departmentId', as: 'department' });
Department.hasMany(Employee, { foreignKey: 'departmentId', as: 'employees' });
Employee.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasOne(Employee, { foreignKey: 'userId', as: 'employee' });

Department.belongsTo(Employee, { foreignKey: 'headId', as: 'head' });
Department.belongsTo(Department, { foreignKey: 'parentId', as: 'parent' });
Department.hasMany(Department, { foreignKey: 'parentId', as: 'children' });

Attendance.belongsTo(Employee, { foreignKey: 'employeeId', as: 'employee' });
Employee.hasMany(Attendance, { foreignKey: 'employeeId', as: 'attendances' });

Leave.belongsTo(Employee, { foreignKey: 'employeeId', as: 'employee' });
Employee.hasMany(Leave, { foreignKey: 'employeeId', as: 'leaves' });
Leave.belongsTo(LeaveType, { foreignKey: 'leaveTypeId', as: 'leaveType' });
LeaveType.hasMany(Leave, { foreignKey: 'leaveTypeId', as: 'leaves' });
Leave.belongsTo(User, { foreignKey: 'approvedBy', as: 'approver' });

Payroll.belongsTo(Employee, { foreignKey: 'employeeId', as: 'employee' });
Employee.hasMany(Payroll, { foreignKey: 'employeeId', as: 'payrolls' });
Payroll.belongsTo(User, { foreignKey: 'processedBy', as: 'processor' });

SalaryStructure.belongsTo(Employee, { foreignKey: 'employeeId', as: 'employee' });
Employee.hasOne(SalaryStructure, { foreignKey: 'employeeId', as: 'salaryStructure' });

EmployeeDocument.belongsTo(Employee, { foreignKey: 'employeeId', as: 'employee' });
Employee.hasMany(EmployeeDocument, { foreignKey: 'employeeId', as: 'documents' });

// Audit Associations
AuditTrail.belongsTo(User, { foreignKey: 'userId', as: 'user' });
AuditReview.belongsTo(User, { foreignKey: 'reviewerId', as: 'reviewer' });
SystemLog.belongsTo(User, { foreignKey: 'userId', as: 'user' });
SystemLog.belongsTo(User, { foreignKey: 'resolvedBy', as: 'resolver' });

// Notification Associations
Notification.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(Notification, { foreignKey: 'userId', as: 'notifications' });

module.exports = {
  User,
  Role,
  Permission,
  Session,
  Inventory,
  InventoryCategory,
  BulkPurchase,
  BulkPurchaseItem,
  Supplier,
  StockTransfer,
  StockMovement,
  ReorderLevel,
  ProductionOrder,
  MaterialRequisition,
  MaterialRequisitionItem,
  FinishedGoods,
  WorkInProgress,
  QualityControl,
  ProductionSchedule,
  Wastage,
  Client,
  ClientTransaction,
  ClientInvoice,
  ClientPayment,
  Customer,
  CustomerTransaction,
  CustomerOrder,
  CustomerPayment,
  Division,
  DivisionBudget,
  DivisionTransaction,
  Expense,
  ExpenseCategory,
  RecurringExpense,
  Reimbursement,
  ReimbursementItem,
  Retirement,
  Account,
  JournalEntry,
  Transaction,
  Employee,
  Department,
  Attendance,
  Leave,
  LeaveType,
  Payroll,
  SalaryStructure,
  EmployeeDocument,
  AuditTrail,
  AuditReview,
  ComplianceItem,
  SystemLog,
  Setting,
  Backup,
  Approval,
  ApprovalWorkflow,
  Notification
};
