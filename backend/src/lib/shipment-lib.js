const { models } = require('../db/connection');

class ShipmentLib {
  static async createShipment(data, transaction) {
    return await models.Shipment.create(data, { transaction });
  }

  static async getShipment(id) {
    return await models.Shipment.findByPk(id, {
      include: [{ model: models.TrackingEvent, as: 'events' }],
    });
  }

  static async updateShipmentStatus(id, status, location) {
    return await models.Shipment.update(
      { status, current_location: location },
      { where: { id }, returning: true }
    );
  }

  static async updateETA(id, newETA, confidence) {
    return await models.Shipment.update(
      { estimated_delivery: newETA, eta_confidence: confidence },
      { where: { id } }
    );
  }

  static async findShipmentByTracking(trackingNumber) {
    return await models.Shipment.findOne({
      where: { tracking_number: trackingNumber },
    });
  }
}

module.exports = ShipmentLib;
