require('dotenv').config();
const axios = require('axios');

async function testTracking() {
  try {
    console.log('Testing tracking flow...\n');
    
    // Get shipment
    console.log('1. Fetching shipment #5...');
    const shipmentRes = await axios.get('http://localhost:3000/api/shipments/5');
    console.log('✓ Shipment found:', shipmentRes.data.tracking_number);
    
    // Start tracking
    console.log('\n2. Starting real-time tracking...');
    const trackRes = await axios.post('http://localhost:3000/api/shipments/5/track');
    console.log('✓ Tracking started:', trackRes.data.message);
    
    console.log('\n3. Check the worker logs for job processing');
    console.log('4. Check the browser console for WebSocket messages');
    
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
}

testTracking();
