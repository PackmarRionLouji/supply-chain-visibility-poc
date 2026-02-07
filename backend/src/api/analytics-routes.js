const AnalyticsService = require('../services/analytics-service');

async function analyticsRoutes(fastify) {
  fastify.get('/eta-accuracy', async () => {
    return await AnalyticsService.getETAAccuracy();
  });

  fastify.get('/carrier-performance', async () => {
    return await AnalyticsService.getCarrierPerformance();
  });

  fastify.get('/anomalies', async (request) => {
    const { startDate, endDate } = request.query;
    return await AnalyticsService.getAnomalies(startDate, endDate);
  });
}

module.exports = analyticsRoutes;
