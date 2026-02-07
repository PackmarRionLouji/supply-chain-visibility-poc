const Queue = require('bull');

const trackingQueue = new Queue('tracking-updates', process.env.REDIS_URL);
const carrierPollQueue = new Queue('carrier-poll', process.env.REDIS_URL);
const etaPredictionQueue = new Queue('eta-prediction', process.env.REDIS_URL);

async function publishToQueue(queueName, data) {
  const queues = {
    'tracking-update': trackingQueue,
    'carrier-poll': carrierPollQueue,
    'eta-prediction': etaPredictionQueue,
  };

  const queue = queues[queueName];
  if (!queue) throw new Error(`Unknown queue: ${queueName}`);

  await queue.add(data, {
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 2000,
    },
  });
}

module.exports = {
  trackingQueue,
  carrierPollQueue,
  etaPredictionQueue,
  publishToQueue,
};
