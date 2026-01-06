const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/database');

const ProductionOrder = sequelize.define('ProductionOrder', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  orderNumber: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  productName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  quantity: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  unit: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'pcs'
  },
  plannedStartDate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  plannedEndDate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  actualStartDate: {
    type: DataTypes.DATE,
    allowNull: true
  },
  actualEndDate: {
    type: DataTypes.DATE,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('planned', 'in_progress', 'completed', 'on_hold', 'cancelled'),
    defaultValue: 'planned'
  },
  notes: {
    type: DataTypes.TEXT,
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
  tableName: 'production_orders'
});

module.exports = { ProductionOrder };
