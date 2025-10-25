'use strict';
const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  class PerformanceLog extends Model {
    static associate(models) {
      // Log Kinerja memiliki banyak Data Kinerja (untuk melacak data numerik spesifik yang diuji)
      PerformanceLog.hasMany(models.PerformanceData, {
        foreignKey: 'Log_ID',
        onDelete: 'CASCADE',
      });
      // Log Kinerja dimiliki oleh satu File Report
      PerformanceLog.belongsTo(models.FileReport, {
        foreignKey: 'File_ID',
        onDelete: 'SET NULL',
      });
    }
  }
  PerformanceLog.init({
    Log_ID: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    Algorithm_used: DataTypes.STRING(100),
    Data_Type_Tested: DataTypes.STRING(100), // Contoh: 'Spreadsheet', 'Image', 'Numerical'
    Encryption_Time: DataTypes.BIGINT, // Menggunakan BIGINT untuk nanodetik/milidetik presisi tinggi
    Decryption_Time: DataTypes.BIGINT,
    Ciphertext_Size: DataTypes.BIGINT, // Ukuran hasil enkripsi (dalam byte)
    File_ID: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'FileReport',
        key: 'File_ID',
      },
    },
  }, {
    sequelize,
    modelName: 'PerformanceLog',
    tableName: 'Performance Log',
    timestamps: true,
  });
  return PerformanceLog;
};