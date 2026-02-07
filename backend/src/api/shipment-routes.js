const ShipmentService = require('../services/shipment-service');
const TrackingService = require('../services/tracking-service');

async function shipmentRoutes(fastify) {
  // Test endpoint
  fastify.get('/test', async (request, reply) => {
    return { message: 'API is working', timestamp: new Date() };
  });

  // Get all shipments
  fastify.get('/', async (request, reply) => {
    const { models } = require('../db/connection');
    const shipments = await models.Shipment.findAll({
      include: [{ model: models.TrackingEvent, as: 'events' }],
      order: [['created_at', 'DESC']],
      limit: 10
    });
    return shipments;
  });

  fastify.post('/', async (request, reply) => {
    const shipment = await ShipmentService.createShipment(request.body);
    return reply.code(201).send(shipment);
  });

  fastify.get('/:id', async (request, reply) => {
    const { id } = request.params;
    const shipment = await ShipmentService.getShipment(id);
    if (!shipment) return reply.code(404).send({ error: 'Shipment not found' });
    return shipment;
  });

  fastify.get('/:id/events', async (request, reply) => {
    const { id } = request.params;
    const events = await TrackingService.getTrackingEvents(id);
    return events;
  });

  fastify.post('/:id/track', async (request, reply) => {
    const { id } = request.params;
    await TrackingService.startTracking(id);
    return { message: 'Tracking started' };
  });
}

module.exports = shipmentRoutes;
