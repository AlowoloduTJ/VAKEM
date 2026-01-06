const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/database');

const ClientTransaction = sequelize.define('ClientTransaction', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  clientId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'clients',
      key: 'id'
    }
  },
  transactionType: {
    type: DataTypes.ENUM('invoice', 'payment', 'credit_note', 'debit_note', 'adjustment'),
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
  relatedInvoiceId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'client_invoices',
      key: 'id'
    }
  },
  relatedPaymentId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'client_payments',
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
  tableName: 'client_transactions',
  timestamps: true
});

module.exports = { ClientTransaction };
