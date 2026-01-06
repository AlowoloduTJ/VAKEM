const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/database');

const LeaveType = sequelize.define('LeaveType', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  code: {
    type: DataTypes.STRING,
    allowNull: true,
    unique: true
  },
  maxDays: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  carryForward: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  requiresApproval: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('active', 'inactive'),
    defaultValue: 'active'
  }
}, {
  tableName: 'leave_types'
});

module.exports = { LeaveType };
