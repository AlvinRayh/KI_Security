'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Encryption_Keys', {
      Encryption_ID: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      DEK: {
        type: Sequelize.STRING(255),
        allowNull: false
      },
      Init_Vector: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      Algorithm_Used: {
        type: Sequelize.STRING(50),
        allowNull: false
      },
      Cipher_Mode: {
        type: Sequelize.STRING(50),
        allowNull: false
      },
      File_ID: { // Foreign Key (1:1)
        type: Sequelize.INTEGER,
        allowNull: false,
        unique: true,
        references: {
          model: 'File Report',
          key: 'File_ID'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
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
    await queryInterface.dropTable('Encryption_Keys');
  }
};
