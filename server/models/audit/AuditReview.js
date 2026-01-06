const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/database');

const AuditReview = sequelize.define('AuditReview', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  reviewDate: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  reviewType: {
    type: DataTypes.ENUM('financial', 'operational', 'compliance', 'security', 'other'),
    allowNull: false
  },
  entity: {
    type: DataTypes.STRING,
    allowNull: false
  },
  entityId: {
    type: DataTypes.UUID,
    allowNull: false
  },
  reviewerId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  status: {
    type: DataTypes.ENUM('pending', 'in_progress', 'completed', 'cancelled'),
    defaultValue: 'pending'
  },
  priority: {
    type: DataTypes.ENUM('low', 'medium', 'high', 'urgent'),
    defaultValue: 'medium'
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  findings: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  recommendations: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  comments: {
    type: DataTypes.JSON,
    allowNull: true
  },
  completedDate: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'audit_reviews',
  timestamps: true
});

module.exports = { AuditReview };
