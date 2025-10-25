'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('User', {
      User_ID: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      Username: {
        type: Sequelize.STRING(50),
        allowNull: false,
        unique: true
      },
      Password: {
        type: Sequelize.STRING(255), // Menyimpan HASH bcrypt
        allowNull: false
      },
      Full_Name: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      isAdmin: { // Flag Hak Akses Global
        type: Sequelize.BOOLEAN,
        defaultValue: false,
        allowNull: false
      },
      Group_ID: { // Foreign Key ke tabel Group (Relasi 1:M)
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'Group',
          key: 'Group_ID'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL', // Jika group dihapus, set ID pengguna ke NULL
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
    await queryInterface.dropTable('User');
  }
};
