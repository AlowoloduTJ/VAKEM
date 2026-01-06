const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/database');

const MaterialRequisitionItem = sequelize.define('MaterialRequisitionItem', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  materialRequisitionId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'material_requisitions',
      key: 'id'
    }
  },
  inventoryId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'inventory',
      key: 'id'
    }
  },
  quantity: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  issuedQuantity: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0
  }
}, {
  tableName: 'material_requisition_items'
});

module.exports = { MaterialRequisitionItem };
