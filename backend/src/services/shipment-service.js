const ShipmentLib = require('../lib/shipment-lib');
const { cacheGet, cacheSet } = require('./redis-service');

class ShipmentService {
  static async createShipment(data) {
    return await ShipmentLib.createShipment(data);
  }

  static async getShipment(id) {
    const cacheKey = `shipment:${id}`;
    const cached = await cacheGet(cacheKey);
    if (cached) return JSON.parse(cached);

    const shipment = await ShipmentLib.getShipment(id);
    if (!shipment) return null;

    await cacheSet(cacheKey, shipment, 60);
    return shipment;
  }

  static async updateShipmentStatus(id, status, location) {
    await ShipmentLib.updateShipmentStatus(id, status, location);
    const cacheKey = `shipment:${id}`;
    const shipment = await ShipmentLib.getShipment(id);
    await cacheSet(cacheKey, shipment, 60);
    return shipment;
  }

  static async updateETA(id, newETA, confidence) {
    return await ShipmentLib.updateETA(id, newETA, confidence);
  }
}

module.exports = ShipmentService;
