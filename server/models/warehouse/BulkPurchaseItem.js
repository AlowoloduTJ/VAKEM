const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/database');

const BulkPurchaseItem = sequelize.define('BulkPurchaseItem', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  bulkPurchaseId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'bulk_purchases',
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
  unitPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  totalAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  }
}, {
  tableName: 'bulk_purchase_items'
});

module.exports = { BulkPurchaseItem };
