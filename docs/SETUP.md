# Setup Guide

## Quick Start

### 1. Install Dependencies

```bash
# Root
npm install

# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Start Infrastructure

```bash
# Start PostgreSQL and Redis
docker-compose up -d postgres redis
```

### 3. Setup Database

```bash
cd backend
cp .env.example .env
npm run migrate
```

### 4. Start Services

```bash
# Terminal 1 - Backend API
cd backend
npm run dev

# Terminal 2 - Worker
cd backend
npm run worker

# Terminal 3 - Frontend
cd frontend
npm run dev
```

### 5. Access Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:3000
- Health Check: http://localhost:3000/health

## Testing the POC

### Create a Shipment

```bash
curl -X POST http://localhost:3000/api/shipments \
  -H "Content-Type: application/json" \
  -d '{
    "tracking_number": "TEST123456",
    "carrier": "fedex",
    "origin": "New York, NY",
    "destination": "Los Angeles, CA",
    "estimated_delivery": "2024-02-10T12:00:00Z"
  }'
```

### Get Shipment Details

```bash
curl http://localhost:3000/api/shipments/1
```

### Start Tracking

```bash
curl -X POST http://localhost:3000/api/shipments/1/track
```

### WebSocket Connection

```javascript
const ws = new WebSocket('ws://localhost:3000/ws/shipments/1');
ws.onmessage = (event) => console.log(JSON.parse(event.data));
```

## Architecture Highlights

### Real-time Updates
- WebSocket connections for live tracking
- Bull queues for background processing
- Redis caching for performance

### ML-based ETA Prediction
- Historical data analysis
- Carrier performance metrics
- Anomaly detection

### Multi-carrier Integration
- Abstracted carrier API layer
- Unified tracking interface
- Extensible design

## Next Steps

1. Integrate actual carrier APIs (FedEx, UPS, DHL)
2. Train ML model with historical data
3. Add authentication & authorization
4. Implement mobile app
5. Add advanced analytics dashboard
6. Deploy to production

## Troubleshooting

### Database Connection Issues
```bash
# Check PostgreSQL is running
docker ps | grep postgres

# Test connection
psql postgresql://scv_user:scv_password@localhost:5432/supply_chain_visibility
```

### Redis Connection Issues
```bash
# Check Redis is running
docker ps | grep redis

# Test connection
redis-cli ping
```

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
```
