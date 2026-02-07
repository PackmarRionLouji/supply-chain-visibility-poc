'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Create shipments table
    await queryInterface.createTable('shipments', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      tracking_number: {
        type: Sequelize.STRING(100),
        unique: true,
        allowNull: false,
      },
      carrier: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      origin: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      destination: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      current_location: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      status: {
        type: Sequelize.STRING(50),
        allowNull: false,
        defaultValue: 'in_transit',
      },
      estimated_delivery: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      actual_delivery: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      eta_confidence: {
        type: Sequelize.DECIMAL(3, 2),
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });

    // Create tracking_events table
    await queryInterface.createTable('tracking_events', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      shipment_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'shipments',
          key: 'id',
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      event_type: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      location: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      event_time: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });

    // Add indexes for better performance
    await queryInterface.addIndex('shipments', ['tracking_number']);
    await queryInterface.addIndex('shipments', ['carrier']);
    await queryInterface.addIndex('shipments', ['status']);
    await queryInterface.addIndex('tracking_events', ['shipment_id']);
    await queryInterface.addIndex('tracking_events', ['event_type']);
    await queryInterface.addIndex('tracking_events', ['event_time']);
  },

  async down(queryInterface, Sequelize) {
    // Drop tables in reverse order due to foreign key constraints
    await queryInterface.dropTable('tracking_events');
    await queryInterface.dropTable('shipments');
  }
};