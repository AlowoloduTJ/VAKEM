const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/database');

const CustomerTransaction = sequelize.define('CustomerTransaction', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  customerId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'customers',
      key: 'id'
    }
  },
  transactionType: {
    type: DataTypes.ENUM('sale', 'payment', 'return', 'credit_note', 'debit_note', 'adjustment'),
    allowNull: false
  },
  referenceNumber: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  currency: {
    type: DataTypes.STRING,
    defaultValue: 'NGN'
  },
  transactionDate: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  dueDate: {
    type: DataTypes.DATE,
    allowNull: true
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('pending', 'completed', 'cancelled', 'overdue'),
    defaultValue: 'pending'
  },
  balance: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0
  },
  relatedOrderId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'customer_orders',
      key: 'id'
    }
  },
  relatedPaymentId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'customer_payments',
      key: 'id'
    }
  },
  createdBy: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  }
}, {
  tableName: 'customer_transactions',
  timestamps: true
});

module.exports = { CustomerTransaction };
