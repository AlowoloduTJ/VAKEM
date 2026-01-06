const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/database');

const FinishedGoods = sequelize.define('FinishedGoods', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  productionOrderId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'production_orders',
      key: 'id'
    }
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
  batchNumber: {
    type: DataTypes.STRING,
    allowNull: true
  },
  productionDate: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  expiryDate: {
    type: DataTypes.DATE,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('pending', 'ready', 'dispatched', 'sold'),
    defaultValue: 'pending'
  },
  qualityStatus: {
    type: DataTypes.ENUM('pending', 'passed', 'failed'),
    defaultValue: 'pending'
  }
}, {
  tableName: 'finished_goods'
});

module.exports = { FinishedGoods };
