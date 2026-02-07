require('dotenv').config();
const { initDatabase } = require('../db/connection');
const { trackingQueue, carrierPollQueue, etaPredictionQueue } = require('./queue');
const TrackingService = require('../services/tracking-service');
const ETAPredictor = require('../ml/eta-predictor');
const WebSocketService = require('../websocket/service');

// Initialize database connection
initDatabase().then(() => {
  console.log('✅ Database connected');
}).catch(err => {
  console.error('❌ Database connection failed:', err);
});

trackingQueue.process(async (job) => {
  const { shipmentId, event } = job.data;
  console.log(`📦 Processing tracking update for shipment ${shipmentId}`);
  
  await WebSocketService.broadcastUpdate(shipmentId, {
    type: 'tracking_event',
    data: event,
  });
  console.log(`✅ Broadcasted tracking event for shipment ${shipmentId}`);
});

carrierPollQueue.process(async (job) => {
  const { shipmentId, trackingNumber, carrier } = job.data;
  console.log(`🚚 Polling ${carrier} for tracking ${trackingNumber}`);
  
  const trackingData = await TrackingService.pollCarrierAPI(shipmentId, trackingNumber, carrier);
  console.log(`✅ Received tracking data, adding ETA prediction job`);
  
  await etaPredictionQueue.add({
    shipmentId,
    trackingData,
  });
});

etaPredictionQueue.process(async (job) => {
  const { shipmentId, trackingData } = job.data;
  console.log(`🔮 Predicting ETA for shipment ${shipmentId}`);
  
  const prediction = await ETAPredictor.predictETA(shipmentId, trackingData);
  
  const ShipmentService = require('../services/shipment-service');
  await ShipmentService.updateETA(shipmentId, prediction.eta, prediction.confidence);
  
  await WebSocketService.broadcastUpdate(shipmentId, {
    type: 'eta_update',
    data: prediction,
  });
  console.log(`✅ Broadcasted ETA update for shipment ${shipmentId}`);
});

console.log('\n✅ Workers started and listening for jobs...');
console.log('   - Tracking Queue');
console.log('   - Carrier Poll Queue');
console.log('   - ETA Prediction Queue\n');
