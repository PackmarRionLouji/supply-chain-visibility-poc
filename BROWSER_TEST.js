// PASTE THIS IN BROWSER CONSOLE (F12) on http://localhost:5173/shipment/5

// Test 1: Check API
fetch('/api/shipments/5')
  .then(r => r.json())
  .then(d => console.log('✓ Shipment data:', d.tracking_number))
  .catch(e => console.error('✗ API error:', e));

// Test 2: Start tracking
setTimeout(() => {
  fetch('/api/shipments/5/track', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: '{}'
  })
  .then(r => r.json())
  .then(d => console.log('✓ Tracking started:', d))
  .catch(e => console.error('✗ Track error:', e));
}, 1000);

// Test 3: Connect WebSocket
setTimeout(() => {
  const ws = new WebSocket('ws://localhost:3000/ws/shipments/5');
  ws.onopen = () => console.log('✓ WebSocket connected');
  ws.onmessage = (e) => console.log('✓ Message:', JSON.parse(e.data));
  ws.onerror = (e) => console.error('✗ WS error:', e);
  ws.onclose = () => console.log('WebSocket closed');
  
  window.testWs = ws; // Save for later
}, 2000);
