const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/database');

const WorkInProgress = sequelize.define('WorkInProgress', {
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
  stage: {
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
  startDate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  expectedCompletionDate: {
    type: DataTypes.DATE,
    allowNull: true
  },
  actualCompletionDate: {
    type: DataTypes.DATE,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('in_progress', 'on_hold', 'completed', 'cancelled'),
    defaultValue: 'in_progress'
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
  tableName: 'work_in_progress',
  timestamps: true
});

module.exports = { WorkInProgress };
