const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/database');

const QualityControl = sequelize.define('QualityControl', {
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
  finishedGoodsId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'finished_goods',
      key: 'id'
    }
  },
  inspectionDate: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  inspectorId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  testType: {
    type: DataTypes.STRING,
    allowNull: false
  },
  quantityTested: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  quantityPassed: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0
  },
  quantityFailed: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0
  },
  passRate: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('pending', 'passed', 'failed', 'conditional'),
    defaultValue: 'pending'
  },
  remarks: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  testResults: {
    type: DataTypes.JSON,
    allowNull: true
  }
}, {
  tableName: 'quality_control',
  timestamps: true
});

module.exports = { QualityControl };
