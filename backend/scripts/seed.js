require('dotenv').config();
const { models } = require('../src/db/connection');

async function seed() {
  try {
    await models.sequelize.authenticate();
    console.log('Database connected');

    const shipments = [
      {
        tracking_number: 'FDX123456789',
        carrier: 'fedex',
        origin: 'New York, NY',
        destination: 'Los Angeles, CA',
        current_location: 'Chicago, IL',
        status: 'in_transit',
        estimated_delivery: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        eta_confidence: 0.85
      },
      {
        tracking_number: 'UPS987654321',
        carrier: 'ups',
        origin: 'Miami, FL',
        destination: 'Seattle, WA',
        current_location: 'Denver, CO',
        status: 'in_transit',
        estimated_delivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        eta_confidence: 0.92
      }
    ];

    for (const shipmentData of shipments) {
      const [shipment, created] = await models.Shipment.findOrCreate({
        where: { tracking_number: shipmentData.tracking_number },
        defaults: shipmentData
      });

      if (created) {
        console.log(`Created shipment: ${shipment.tracking_number}`);
      }
    }

    console.log('Seed completed');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
}

seed();