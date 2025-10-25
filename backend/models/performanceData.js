'use strict';
const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  class PerformanceData extends Model {
    static associate(models) {
      // Data Kinerja dimiliki oleh satu Log Kinerja
      PerformanceData.belongsTo(models.PerformanceLog, {
        foreignKey: 'Log_ID',
        onDelete: 'CASCADE',
      });
      // Data Kinerja dimiliki oleh satu File Report
      PerformanceData.belongsTo(models.FileReport, {
        foreignKey: 'File_ID',
        onDelete: 'CASCADE',
      });
    }
  }
  PerformanceData.init({
    Data_ID: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    Data_Name: DataTypes.STRING(100), // Label (e.g., 'Net_Profit')
    Encoded_Type: DataTypes.STRING(50), // Contoh: 'Base64', 'Hex'
    Log_ID: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'PerformanceLog',
        key: 'Log_ID',
      },
    },
    File_ID: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'FileReport',
        key: 'File_ID',
      },
    },
  }, {
    sequelize,
    modelName: 'PerformanceData',
    tableName: 'Performance Data',
    timestamps: true,
  });
  return PerformanceData;
};