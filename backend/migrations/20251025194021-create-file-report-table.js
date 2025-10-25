'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('File Report', {
      File_ID: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      File_Name: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      File_Type: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      File_Storage_Path: {
        type: Sequelize.STRING(255),
        allowNull: false,
        unique: true // Jalur penyimpanan harus unik
      },
      File_Original_Name: {
        type: Sequelize.STRING(255),
        allowNull: false
      },
      User_ID: { // Foreign Key Pemilik
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'User',
          key: 'User_ID'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE' // Jika pengguna dihapus, file juga dihapus
      },
      Group_ID: { // Foreign Key Group (untuk RBAC)
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'Group',
          key: 'Group_ID'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('File Report');
  }
};
