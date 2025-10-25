'use strict';
const { Model, DataTypes } = require('sequelize');
const bcrypt = require('bcrypt');

module.exports = (sequelize) => {
  class User extends Model {
    static associate(models) {
      // Pengguna dimiliki oleh satu Grup (Relasi 1:M)
      User.belongsTo(models.Group, {
        foreignKey: 'Group_ID',
        onDelete: 'SET NULL',
      });
      // Pengguna memiliki banyak File Report
      User.hasMany(models.FileReport, {
        foreignKey: 'User_ID',
        onDelete: 'CASCADE',
      });
    }

    validPassword(password) {
      return bcrypt.compareSync(password, this.Password);
    }
  }
  User.init({
    User_ID: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    Username: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    Password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    Full_Name: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    // KOLOM BARU: Flag Hak Akses Global
    isAdmin: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
    },
    // KOLOM FOREIGN KEY: Menghubungkan User ke Group (1:M)
    Group_ID: {
      type: DataTypes.INTEGER,
      allowNull: true, 
      references: {
        model: 'Group',
        key: 'Group_ID',
      },
    },
  }, {
    sequelize,
    modelName: 'User',
    tableName: 'User',
    timestamps: true, 
    hooks: {
      beforeCreate: async (user) => {
        if (user.Password) {
          const salt = await bcrypt.genSalt(10);
          user.Password = await bcrypt.hash(user.Password, salt);
        }
      }
    }
  });
  return User;
};