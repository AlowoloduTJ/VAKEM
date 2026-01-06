module.exports = {
  ROLES: {
    SUPER_ADMIN: 'super_admin',
    ADMIN: 'admin',
    MANAGER: 'manager',
    WAREHOUSE_STAFF: 'warehouse_staff',
    PRODUCTION_STAFF: 'production_staff',
    HR_STAFF: 'hr_staff',
    ACCOUNTANT: 'accountant',
    AUDITOR: 'auditor',
    USER: 'user'
  },
  PERMISSIONS: {
    // Warehouse
    VIEW_WAREHOUSE: 'view_warehouse',
    MANAGE_INVENTORY: 'manage_inventory',
    MANAGE_SUPPLIERS: 'manage_suppliers',
    MANAGE_BULK_PURCHASES: 'manage_bulk_purchases',
    
    // Production
    VIEW_PRODUCTION: 'view_production',
    MANAGE_PRODUCTION_ORDERS: 'manage_production_orders',
    MANAGE_MATERIAL_REQUISITIONS: 'manage_material_requisitions',
    MANAGE_QUALITY_CONTROL: 'manage_quality_control',
    
    // Ledger
    VIEW_LEDGER: 'view_ledger',
    MANAGE_CLIENTS: 'manage_clients',
    MANAGE_CUSTOMERS: 'manage_customers',
    MANAGE_EXPENSES: 'manage_expenses',
    MANAGE_REIMBURSEMENTS: 'manage_reimbursements',
    
    // HR
    VIEW_HR: 'view_hr',
    MANAGE_EMPLOYEES: 'manage_employees',
    MANAGE_ATTENDANCE: 'manage_attendance',
    MANAGE_LEAVE: 'manage_leave',
    MANAGE_PAYROLL: 'manage_payroll',
    
    // Audit
    VIEW_AUDIT: 'view_audit',
    MANAGE_AUDIT_TRAILS: 'manage_audit_trails',
    
    // Admin
    MANAGE_USERS: 'manage_users',
    MANAGE_ROLES: 'manage_roles',
    MANAGE_SETTINGS: 'manage_settings',
    MANAGE_BACKUPS: 'manage_backups'
  },
  STATUS: {
    ACTIVE: 'active',
    INACTIVE: 'inactive',
    PENDING: 'pending',
    APPROVED: 'approved',
    REJECTED: 'rejected',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled'
  },
  INVENTORY_STATUS: {
    IN_STOCK: 'in_stock',
    LOW_STOCK: 'low_stock',
    OUT_OF_STOCK: 'out_of_stock',
    RESERVED: 'reserved'
  },
  PRODUCTION_STATUS: {
    PLANNED: 'planned',
    IN_PROGRESS: 'in_progress',
    COMPLETED: 'completed',
    ON_HOLD: 'on_hold',
    CANCELLED: 'cancelled'
  },
  TRANSACTION_TYPES: {
    DEBIT: 'debit',
    CREDIT: 'credit'
  },
  PAYMENT_METHODS: {
    CASH: 'cash',
    BANK_TRANSFER: 'bank_transfer',
    CHEQUE: 'cheque',
    CARD: 'card',
    MOBILE_MONEY: 'mobile_money'
  }
};
