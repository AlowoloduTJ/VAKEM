const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/database');

const ComplianceItem = sequelize.define('ComplianceItem', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  category: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  requirement: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  compliant: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  lastCheckedDate: {
    type: DataTypes.DATE,
    allowNull: true
  },
  nextCheckDate: {
    type: DataTypes.DATE,
    allowNull: true
  },
  checkedBy: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'compliance_items',
  timestamps: true
});

module.exports = { ComplianceItem };
