const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/database');

const Backup = sequelize.define('Backup', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  fileName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  filePath: {
    type: DataTypes.STRING,
    allowNull: false
  },
  fileSize: {
    type: DataTypes.BIGINT,
    allowNull: false
  },
  backupType: {
    type: DataTypes.ENUM('automatic', 'manual'),
    defaultValue: 'automatic'
  },
  status: {
    type: DataTypes.ENUM('success', 'failed'),
    allowNull: false
  },
  createdBy: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  }
}, {
  tableName: 'backups'
});

module.exports = { Backup };
