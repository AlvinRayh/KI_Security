'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Performance Log', {
      Log_ID: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      Algorithm_used: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      Data_Type_Tested: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      Encryption_Time: { // Menggunakan BIGINT untuk presisi waktu
        type: Sequelize.BIGINT,
        allowNull: false
      },
      Decryption_Time: {
        type: Sequelize.BIGINT,
        allowNull: false
      },
      Ciphertext_Size: { // Menggunakan BIGINT untuk ukuran byte
        type: Sequelize.BIGINT,
        allowNull: false
      },
      File_ID: { // Foreign Key Opsional
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'File Report',
          key: 'File_ID'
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
    await queryInterface.dropTable('Performance Log');
  }
};
