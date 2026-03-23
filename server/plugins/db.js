import fp from 'fastify-plugin';
import postgres from '@fastify/postgres';

const dbPlugin = async (fastify, opts) => {
  const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME } = process.env;
  
  const connectionString = `postgres://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_NAME}`;

  fastify.register(postgres, {
    connectionString,
    // pool: { max: 10 } // Optional: pg-pool configuration
  });
};

export default fp(dbPlugin);
