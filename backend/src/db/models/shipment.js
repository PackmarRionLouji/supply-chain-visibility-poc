const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  const ShipmentSchema = require('../schema/shipment')(DataTypes);

  class Shipment extends Model {
    static associate(models) {
      Shipment.hasMany(models.TrackingEvent, {
        foreignKey: 'shipment_id',
        as: 'events',
      });
    }
  }

  Shipment.init(ShipmentSchema, {
    sequelize,
    tableName: 'shipments',
    modelName: 'Shipment',
    timestamps: true,
    underscored: true,
  });

  return Shipment;
};
