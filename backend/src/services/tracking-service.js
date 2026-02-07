const TrackingEventLib = require('../lib/tracking-event-lib');
const ShipmentLib = require('../lib/shipment-lib');
const CarrierIntegration = require('../integrations/carrier-integration');
const { publishToQueue } = require('../workers/queue');

class TrackingService {
  static async getTrackingEvents(shipmentId) {
    return await TrackingEventLib.getTrackingEvents(shipmentId);
  }

  static async addTrackingEvent(shipmentId, eventData) {
    const event = await TrackingEventLib.addTrackingEvent(shipmentId, eventData);

    await publishToQueue('tracking-update', {
      shipmentId,
      event,
    });

    return event;
  }

  static async startTracking(shipmentId) {
    console.log(`Starting tracking for shipment ${shipmentId}`);
    const shipment = await ShipmentLib.getShipment(shipmentId);
    if (!shipment) throw new Error('Shipment not found');

    console.log(`Publishing to carrier-poll queue for ${shipment.carrier} - ${shipment.tracking_number}`);
    await publishToQueue('carrier-poll', {
      shipmentId,
      trackingNumber: shipment.tracking_number,
      carrier: shipment.carrier,
    });
    console.log('Job added to queue successfully');
  }

  static async pollCarrierAPI(shipmentId, trackingNumber, carrier) {
    const trackingData = await CarrierIntegration.getTrackingInfo(carrier, trackingNumber);
    
    for (const event of trackingData.events) {
      await this.addTrackingEvent(shipmentId, event);
    }

    if (trackingData.currentLocation) {
      const ShipmentService = require('./shipment-service');
      await ShipmentService.updateShipmentStatus(
        shipmentId,
        trackingData.status,
        trackingData.currentLocation
      );
    }

    return trackingData;
  }
}

module.exports = TrackingService;
