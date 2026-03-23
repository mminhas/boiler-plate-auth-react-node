import fp from 'fastify-plugin';
import redis from '@fastify/redis';

const redisPlugin = async (fastify, opts) => {
  const { REDIS_HOST = 'localhost', REDIS_PORT = 6379 } = process.env;

  fastify.register(redis, {
    host: REDIS_HOST,
    port: parseInt(REDIS_PORT, 10),
    closeClient: true
  });
};

export default fp(redisPlugin);
