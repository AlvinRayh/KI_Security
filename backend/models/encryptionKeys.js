'use strict';
const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  class EncryptionKeys extends Model {
    static associate(models) {
      // Kunci Enkripsi dimiliki oleh satu File Report (1:1)
      EncryptionKeys.belongsTo(models.FileReport, {
        foreignKey: 'File_ID',
        onDelete: 'CASCADE',
      });
    }
  }
  EncryptionKeys.init({
    Encryption_ID: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    // Kunci Enkripsi Data (DEK)
    DEK: DataTypes.STRING(255), 
    // Initialization Vector (IV)
    Init_Vector: DataTypes.STRING(100), 
    Algorithm_Used: DataTypes.STRING(50), // Contoh: 'AES', 'DES'
    Cipher_Mode: DataTypes.STRING(50),   // Contoh: 'CBC', 'CTR'
    File_ID: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true, // Memastikan relasi 1:1
      references: {
        model: 'FileReport',
        key: 'File_ID',
      },
    },
  }, {
    sequelize,
    modelName: 'EncryptionKeys',
    tableName: 'Encryption_Keys',
    timestamps: true,
  });
  return EncryptionKeys;
};