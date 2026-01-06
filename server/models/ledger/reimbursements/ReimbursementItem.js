const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/database');

const ReimbursementItem = sequelize.define('ReimbursementItem', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  reimbursementId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'reimbursements',
      key: 'id'
    }
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  currency: {
    type: DataTypes.STRING,
    defaultValue: 'NGN'
  },
  expenseDate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  category: {
    type: DataTypes.STRING,
    allowNull: true
  },
  receiptFile: {
    type: DataTypes.STRING,
    allowNull: true
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'reimbursement_items',
  timestamps: true
});

module.exports = { ReimbursementItem };
