const redis = require('redis');

let client;

async function initRedis() {
  client = redis.createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6379',
  });

  client.on('error', (err) => console.error('Redis error:', err));
  await client.connect();
  console.log('Redis connected');
}

function getRedisClient() {
  if (!client) throw new Error('Redis not initialized');
  return client;
}

async function cacheGet(key) {
  return await client.get(key);
}

async function cacheSet(key, value, ttl = 300) {
  return await client.setEx(key, ttl, JSON.stringify(value));
}

module.exports = { initRedis, getRedisClient, cacheGet, cacheSet };
