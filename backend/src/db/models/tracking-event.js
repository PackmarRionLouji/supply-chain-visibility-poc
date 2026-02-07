const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  const TrackingEventSchema = require('../schema/tracking-event')(DataTypes);

  class TrackingEvent extends Model {
    static associate(models) {
      TrackingEvent.belongsTo(models.Shipment, {
        foreignKey: 'shipment_id',
        as: 'shipment',
      });
    }
  }

  TrackingEvent.init(TrackingEventSchema, {
    sequelize,
    tableName: 'tracking_events',
    modelName: 'TrackingEvent',
    timestamps: false,
    underscored: true,
  });

  return TrackingEvent;
};
