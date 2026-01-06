const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/database');

const DivisionBudget = sequelize.define('DivisionBudget', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  divisionId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'divisions',
      key: 'id'
    }
  },
  fiscalYear: {
    type: DataTypes.STRING,
    allowNull: false
  },
  budgetCategory: {
    type: DataTypes.STRING,
    allowNull: false
  },
  allocatedAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  spentAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0
  },
  remainingAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0
  },
  currency: {
    type: DataTypes.STRING,
    defaultValue: 'NGN'
  },
  approvedBy: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  approvalDate: {
    type: DataTypes.DATE,
    allowNull: true
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'division_budgets',
  timestamps: true
});

module.exports = { DivisionBudget };
