'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Performance Data', {
      Data_ID: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      Data_Name: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      Encoded_Type: {
        type: Sequelize.STRING(50),
        allowNull: false
      },
      Log_ID: { // Foreign Key ke Performance Log
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Performance Log',
          key: 'Log_ID'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      File_ID: { // Foreign Key ke File Report
        type: Sequelize.INTEGER,
        allowNull: false,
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
    await queryInterface.dropTable('Performance Data');
  }
};
