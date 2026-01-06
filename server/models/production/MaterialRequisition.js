const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/database');

const MaterialRequisition = sequelize.define('MaterialRequisition', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  requisitionNumber: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  productionOrderId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'production_orders',
      key: 'id'
    }
  },
  requisitionDate: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  status: {
    type: DataTypes.ENUM('pending', 'approved', 'issued', 'rejected'),
    defaultValue: 'pending'
  },
  approvedBy: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  approvedAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  requestedBy: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  }
}, {
  tableName: 'material_requisitions'
});

module.exports = { MaterialRequisition };
