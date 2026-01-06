const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/database');

const ReorderLevel = sequelize.define('ReorderLevel', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  inventoryId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'inventory',
      key: 'id'
    }
  },
  minimumLevel: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  maximumLevel: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true
  },
  reorderQuantity: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  leadTime: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    comment: 'Lead time in days'
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  lastReorderDate: {
    type: DataTypes.DATE,
    allowNull: true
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
  tableName: 'reorder_levels',
  timestamps: true
});

module.exports = { ReorderLevel };
