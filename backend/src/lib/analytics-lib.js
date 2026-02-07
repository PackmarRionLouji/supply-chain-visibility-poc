const { models } = require('../db/connection');
const { Op, fn, col, literal } = require('sequelize');

class AnalyticsLib {
  static async getETAAccuracy() {
    return await models.Shipment.findOne({
      attributes: [
        [fn('COUNT', col('id')), 'total_shipments'],
        [
          literal(`AVG(CASE 
            WHEN ABS(EXTRACT(EPOCH FROM (actual_delivery - estimated_delivery))/3600) <= 2 
            THEN 1 ELSE 0 
          END) * 100`),
          'accuracy_percentage'
        ],
        [
          literal(`AVG(EXTRACT(EPOCH FROM (actual_delivery - estimated_delivery))/3600)`),
          'avg_deviation_hours'
        ],
      ],
      where: {
        actual_delivery: { [Op.ne]: null },
      },
      raw: true,
    });
  }

  static async getCarrierPerformance() {
    return await models.Shipment.findAll({
      attributes: [
        'carrier',
        [fn('COUNT', col('id')), 'total_shipments'],
        [
          literal(`AVG(CASE WHEN status = 'delivered' THEN 1 ELSE 0 END) * 100`),
          'delivery_rate'
        ],
        [
          literal(`AVG(EXTRACT(EPOCH FROM (actual_delivery - estimated_delivery))/3600)`),
          'avg_delay_hours'
        ],
        [fn('AVG', col('eta_confidence')), 'avg_confidence'],
      ],
      group: ['carrier'],
      order: [[literal('delivery_rate'), 'DESC']],
      raw: true,
    });
  }

  static async getAnomalies(startDate, endDate) {
    return await models.Shipment.findAll({
      attributes: [
        'id',
        'tracking_number',
        'carrier',
        'status',
        [fn('COUNT', col('events.id')), 'event_count'],
        'created_at',
      ],
      include: [{
        model: models.TrackingEvent,
        as: 'events',
        attributes: [],
      }],
      where: {
        created_at: {
          [Op.gte]: startDate || new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
          [Op.lte]: endDate || new Date(),
        },
      },
      group: ['Shipment.id'],
      having: literal('COUNT("events"."id") < 2'),
      order: [['created_at', 'DESC']],
      raw: true,
    });
  }
}

module.exports = AnalyticsLib;
