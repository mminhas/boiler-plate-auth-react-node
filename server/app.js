import Fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import dotenv from 'dotenv';

// Plugins
import loggerPlugin from './plugins/logger.js';
import dbPlugin from './plugins/db.js';
import redisPlugin from './plugins/redis.js';
import authPlugin from './plugins/auth.js';

// Routes
import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';

dotenv.config();

const build = async (opts = {}) => {
  const fastify = Fastify(opts);

  // Security plugins
  await fastify.register(helmet);
  await fastify.register(cors, {
    origin: process.env.CORS_ORIGIN || '*'
  });
  await fastify.register(rateLimit, {
    max: 100,
    timeWindow: '1 minute'
  });

  // Custom Plugins
  await fastify.register(loggerPlugin);
  await fastify.register(dbPlugin);
  await fastify.register(redisPlugin);
  await fastify.register(authPlugin);

  // Routes
  await fastify.register(authRoutes, { prefix: '/api/auth' });
  await fastify.register(userRoutes, { prefix: '/api/users' });

  return fastify;
};

export default build;
