# Real-Time Tracking Troubleshooting Guide

## Issue: Nothing happens after clicking "Start Real-time Tracking"

### Root Causes Fixed:

1. **Worker process was not running** - The Bull queue workers need to run separately
2. **Missing console logs** - Added debugging logs throughout the flow

### Solution:

The application now requires **3 processes** to run simultaneously:

1. **Backend API** (port 3000)
2. **Worker Process** (processes Bull queues)
3. **Frontend** (port 5173)

## How to Run

### Option 1: Run all processes together (Recommended)
```bash
npm run dev
```

This will start:
- Backend API on http://localhost:3000
- Worker process (Bull queue processors)
- Frontend on http://localhost:5173

### Option 2: Run processes separately
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Worker
cd backend
npm run worker

# Terminal 3 - Frontend
cd frontend
npm run dev
```

## Testing the Flow

### 1. Using the Test Script
```bash
cd backend
node test-tracking.js
```

### 2. Manual Testing
1. Open http://localhost:5173/shipment/5
2. Open browser DevTools Console (F12)
3. Click "Start Real-time Tracking"
4. Watch for:
   - Console logs showing WebSocket connection
   - Worker logs showing job processing
   - New tracking events appearing in the UI

## Expected Log Flow

### Backend API Logs:
```
Starting tracking for shipment 5
Publishing to carrier-poll queue for FedEx - TRK123456789
Job added to queue successfully
```

### Worker Logs:
```
✅ Workers started and listening for jobs...
Polling FedEx for tracking TRK123456789
FedEx tracking data retrieved for TRK123456789
Processing tracking update for shipment 5
Predicting ETA for shipment 5
```

### Browser Console:
```
Connecting to WebSocket: ws://localhost:3000/ws/shipments/5
WebSocket connected
WebSocket message received: {"type":"tracking_event","data":{...}}
WebSocket message received: {"type":"eta_update","data":{...}}
```

## Common Issues

### Issue: "WebSocket connection failed"
**Solution:** Make sure backend is running on port 3000

### Issue: "No updates in UI"
**Solution:** Check that worker process is running. Look for "✅ Workers started" message

### Issue: "Job not processing"
**Solution:** Verify Redis is running:
```bash
# Check if Redis is running
redis-cli ping
# Should return: PONG
```

### Issue: "Shipment not found"
**Solution:** Run the seed script:
```bash
cd backend
npm run seed
```

## Architecture Flow

```
User clicks "Start Tracking"
    ↓
Frontend → POST /api/shipments/:id/track
    ↓
Backend API → Adds job to Bull queue
    ↓
Worker picks up job → Calls carrier API
    ↓
Worker → Broadcasts via WebSocket
    ↓
Frontend receives update → Updates UI
```

## Debugging Tips

1. **Check all 3 processes are running**
   - Backend: http://localhost:3000/health
   - Worker: Look for "Workers started" in logs
   - Frontend: http://localhost:5173

2. **Monitor Redis queues**
   ```bash
   redis-cli
   KEYS bull:*
   ```

3. **Check WebSocket connection**
   - Open browser DevTools → Network tab
   - Filter by "WS" (WebSocket)
   - Should see connection to ws://localhost:3000/ws/shipments/:id

4. **Verify database has data**
   ```bash
   cd backend
   npm run seed
   ```

## Next Steps

If issues persist:
1. Check all environment variables in `backend/.env`
2. Verify PostgreSQL is running and accessible
3. Verify Redis is running on port 6379
4. Check for any error messages in all 3 process logs
