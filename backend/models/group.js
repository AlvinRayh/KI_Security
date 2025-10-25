'use strict';
const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  class Group extends Model {
    static associate(models) {
      // Group memiliki banyak Pengguna (Relasi 1:M)
      Group.hasMany(models.User, {
        foreignKey: 'Group_ID',
        onDelete: 'SET NULL',
      });
      Group.hasMany(models.FileReport, {
        foreignKey: 'Group_ID',
        onDelete: 'SET NULL',
      });
    }
  }
  Group.init({
    Group_ID: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    Group_Name: {
      type: DataTypes.STRING(50),
      allowNull: false,
    }
  }, {
    sequelize,
    modelName: 'Group',
    tableName: 'Group',
    timestamps: true,
  });
  return Group;
};