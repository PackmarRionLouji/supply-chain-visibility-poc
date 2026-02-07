# MANUAL TEST INSTRUCTIONS

## Step 1: Open Browser
Go to: http://localhost:5173/shipment/5

## Step 2: Open DevTools
Press F12 or Right-click → Inspect

## Step 3: Go to Console Tab
Click "Console" tab in DevTools

## Step 4: Paste Test Script
Copy and paste this entire block:

```javascript
// Test tracking flow
console.log('🧪 Starting tests...\n');

// 1. Test API
fetch('/api/shipments/5')
  .then(r => r.json())
  .then(d => console.log('✅ API works - Tracking:', d.tracking_number))
  .catch(e => console.error('❌ API failed:', e));

// 2. Start tracking (after 1 sec)
setTimeout(() => {
  console.log('\n📡 Starting tracking...');
  fetch('/api/shipments/5/track', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: '{}'
  })
  .then(r => r.json())
  .then(d => console.log('✅ Tracking started:', d.message))
  .catch(e => console.error('❌ Tracking failed:', e));
}, 1000);

// 3. Connect WebSocket (after 2 sec)
setTimeout(() => {
  console.log('\n🔌 Connecting WebSocket...');
  const ws = new WebSocket('ws://localhost:3000/ws/shipments/5');
  
  ws.onopen = () => console.log('✅ WebSocket CONNECTED');
  ws.onmessage = (e) => {
    const data = JSON.parse(e.data);
    console.log('📨 Received:', data.type, data.data);
  };
  ws.onerror = (e) => console.error('❌ WebSocket error');
  ws.onclose = () => console.log('🔌 WebSocket closed');
  
  window.testWs = ws;
}, 2000);

console.log('⏳ Tests running...');
```

## Step 5: Press Enter
Watch the console output

## Expected Output:
```
🧪 Starting tests...
⏳ Tests running...
✅ API works - Tracking: FDX999888777

📡 Starting tracking...
✅ Tracking started: Tracking started

🔌 Connecting WebSocket...
✅ WebSocket CONNECTED
📨 Received: tracking_event {event_type: "departed", ...}
📨 Received: eta_update {eta: "...", confidence: 0.85}
```

## If Nothing Happens:
1. Check worker terminal - should show "🚚 Polling FedEx..."
2. Check backend terminal - should show "Starting tracking for shipment 5"
3. Refresh page and try again
