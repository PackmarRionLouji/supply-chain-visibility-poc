require('dotenv').config();
const fastify = require('fastify');
const cors = require('@fastify/cors');
const websocket = require('@fastify/websocket');
const { initDatabase } = require('./db/connection');
const { initRedis } = require('./services/redis-service');
const shipmentRoutes = require('./api/shipment-routes');
const analyticsRoutes = require('./api/analytics-routes');
const websocketHandler = require('./websocket/handler');

const app = fastify({
  logger: {
    transport: {
      target: 'pino-pretty',
      options: {
        translateTime: 'HH:MM:ss Z',
        ignore: 'pid,hostname',
      },
    },
  },
});

async function start() {
  try {
    await app.register(cors, {
      origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    });

    await app.register(websocket);

    await initDatabase();
    await initRedis();

    app.register(shipmentRoutes, { prefix: '/api/shipments' });
    app.register(analyticsRoutes, { prefix: '/api/analytics' });
    app.register(websocketHandler, { prefix: '/ws' });

    app.get('/health', async () => ({ status: 'ok', timestamp: new Date() }));

    const port = process.env.PORT || 3000;
    await app.listen({ port, host: '0.0.0.0' });
    app.log.info(`Server running on port ${port}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

start();
