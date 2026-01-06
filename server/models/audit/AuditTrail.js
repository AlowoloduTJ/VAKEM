const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/database');

const AuditTrail = sequelize.define('AuditTrail', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  action: {
    type: DataTypes.STRING,
    allowNull: false
  },
  resource: {
    type: DataTypes.STRING,
    allowNull: true
  },
  method: {
    type: DataTypes.STRING,
    allowNull: true
  },
  ipAddress: {
    type: DataTypes.STRING,
    allowNull: true
  },
  userAgent: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  requestBody: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  responseStatus: {
    type: DataTypes.INTEGER,
    allowNull: true
  }
}, {
  tableName: 'audit_trails',
  indexes: [
    { fields: ['userId'] },
    { fields: ['action'] },
    { fields: ['createdAt'] }
  ]
});

module.exports = { AuditTrail };
