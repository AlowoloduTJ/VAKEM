const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/database');

const ProductionSchedule = sequelize.define('ProductionSchedule', {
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
  scheduledDate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  scheduledStartTime: {
    type: DataTypes.TIME,
    allowNull: true
  },
  scheduledEndTime: {
    type: DataTypes.TIME,
    allowNull: true
  },
  actualStartTime: {
    type: DataTypes.DATE,
    allowNull: true
  },
  actualEndTime: {
    type: DataTypes.DATE,
    allowNull: true
  },
  productionLine: {
    type: DataTypes.STRING,
    allowNull: true
  },
  assignedTeam: {
    type: DataTypes.STRING,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('scheduled', 'in_progress', 'completed', 'cancelled', 'delayed'),
    defaultValue: 'scheduled'
  },
  priority: {
    type: DataTypes.ENUM('low', 'medium', 'high', 'urgent'),
    defaultValue: 'medium'
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'production_schedules',
  timestamps: true
});

module.exports = { ProductionSchedule };
