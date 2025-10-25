'use strict';
const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  class FileReport extends Model {
    static associate(models) {
      FileReport.belongsTo(models.Group, { foreignKey: 'Group_ID', onDelete: 'SET NULL', });
      FileReport.belongsTo(models.User, { foreignKey: 'User_ID', onDelete: 'CASCADE', });
      FileReport.hasOne(models.EncryptionKeys, { foreignKey: 'File_ID', onDelete: 'CASCADE', });
      FileReport.hasMany(models.PerformanceLog, { foreignKey: 'File_ID', onDelete: 'SET NULL', });
      FileReport.hasMany(models.PerformanceData, { foreignKey: 'File_ID', onDelete: 'CASCADE', });
    }
  }
  FileReport.init({
    File_ID: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false, },
    File_Name: DataTypes.STRING(50),
    File_Type: DataTypes.STRING(50),
    File_Storage_Path: DataTypes.STRING(255),
    File_Original_Name: DataTypes.STRING(255),
    User_ID: DataTypes.INTEGER,
    Group_ID: { type: DataTypes.INTEGER, allowNull: true, references: { model: 'Group', key: 'Group_ID', }, },
  }, {
    sequelize,
    modelName: 'FileReport',
    tableName: 'File Report',
    timestamps: true, 
  });
  return FileReport;
};