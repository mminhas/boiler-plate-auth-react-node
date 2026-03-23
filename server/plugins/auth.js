import fp from 'fastify-plugin';
import jwt from '@fastify/jwt';

const authPlugin = async (fastify, opts) => {
  fastify.register(jwt, {
    secret: process.env.JWT_SECRET || 'supersecret'
  });

  fastify.decorate('authenticate', async (request, reply) => {
    try {
      await request.jwtVerify();
    } catch (err) {
      reply.send(err);
    }
  });
};

export default fp(authPlugin);
