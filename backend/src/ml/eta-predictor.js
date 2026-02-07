const tf = require('@tensorflow/tfjs-node');
const { getPool } = require('../db/connection');

class ETAPredictor {
  static model = null;

  static async loadModel() {
    // In production, load pre-trained model
    // For POC, using simple heuristic
    console.log('ETA Predictor initialized');
  }

  static async predictETA(shipmentId, trackingData) {
    const pool = getPool();
    const shipment = await pool.query('SELECT * FROM shipments WHERE id = $1', [shipmentId]);
    
    if (shipment.rows.length === 0) throw new Error('Shipment not found');

    const { origin, destination, carrier, estimated_delivery } = shipment.rows[0];

    // Simple heuristic for POC
    const baseETA = new Date(estimated_delivery);
    const currentTime = new Date();
    
    // Adjust based on carrier performance
    const carrierDelay = this.getCarrierDelayFactor(carrier);
    
    // Adjust based on current location progress
    const progressFactor = this.calculateProgressFactor(trackingData);
    
    const adjustedHours = carrierDelay * progressFactor;
    const predictedETA = new Date(baseETA.getTime() + adjustedHours * 60 * 60 * 1000);
    
    const confidence = this.calculateConfidence(trackingData);

    return {
      eta: predictedETA,
      confidence,
      adjustmentHours: adjustedHours,
    };
  }

  static getCarrierDelayFactor(carrier) {
    const delays = {
      fedex: 0.5,
      ups: 0.3,
      dhl: 0.7,
    };
    return delays[carrier.toLowerCase()] || 0.5;
  }

  static calculateProgressFactor(trackingData) {
    const eventCount = trackingData.events?.length || 0;
    return Math.max(0, 1 - (eventCount * 0.1));
  }

  static calculateConfidence(trackingData) {
    const eventCount = trackingData.events?.length || 0;
    return Math.min(0.95, 0.5 + (eventCount * 0.1));
  }

  static async detectAnomaly(shipmentId) {
    const pool = getPool();
    const result = await pool.query(
      `SELECT s.*, COUNT(te.id) as event_count
       FROM shipments s
       LEFT JOIN tracking_events te ON s.id = te.shipment_id
       WHERE s.id = $1
       GROUP BY s.id`,
      [shipmentId]
    );

    if (result.rows.length === 0) return { isAnomaly: false };

    const shipment = result.rows[0];
    const expectedEvents = this.getExpectedEventCount(shipment);
    
    const isAnomaly = shipment.event_count < expectedEvents * 0.5;

    return {
      isAnomaly,
      reason: isAnomaly ? 'Insufficient tracking updates' : null,
      severity: isAnomaly ? 'high' : 'low',
    };
  }

  static getExpectedEventCount(shipment) {
    const daysSinceCreation = (new Date() - new Date(shipment.created_at)) / (1000 * 60 * 60 * 24);
    return Math.max(2, Math.floor(daysSinceCreation * 2));
  }
}

module.exports = ETAPredictor;
