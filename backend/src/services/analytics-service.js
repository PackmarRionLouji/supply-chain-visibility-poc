const AnalyticsLib = require('../lib/analytics-lib');

class AnalyticsService {
  static async getETAAccuracy() {
    return await AnalyticsLib.getETAAccuracy();
  }

  static async getCarrierPerformance() {
    return await AnalyticsLib.getCarrierPerformance();
  }

  static async getAnomalies(startDate, endDate) {
    return await AnalyticsLib.getAnomalies(startDate, endDate);
  }
}

module.exports = AnalyticsService;
