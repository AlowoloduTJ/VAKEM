const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/database');

const Retirement = sequelize.define('Retirement', {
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
  retirementNumber: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  retirementDate: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  totalAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0
  },
  receiptFiles: {
    type: DataTypes.JSON,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('pending', 'approved', 'rejected'),
    defaultValue: 'pending'
  },
  approvedBy: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  approvedAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'retirements'
});

module.exports = { Retirement };
