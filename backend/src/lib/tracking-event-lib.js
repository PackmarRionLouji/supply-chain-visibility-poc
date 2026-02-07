const { models } = require('../db/connection');

class TrackingEventLib {
  static async getTrackingEvents(shipmentId) {
    return await models.TrackingEvent.findAll({
      where: { shipment_id: shipmentId },
      order: [['event_time', 'DESC']],
    });
  }

  static async addTrackingEvent(shipmentId, eventData) {
    return await models.TrackingEvent.create({
      shipment_id: shipmentId,
      ...eventData,
    });
  }

  static async getLatestEvent(shipmentId) {
    return await models.TrackingEvent.findOne({
      where: { shipment_id: shipmentId },
      order: [['event_time', 'DESC']],
    });
  }
}

module.exports = TrackingEventLib;
