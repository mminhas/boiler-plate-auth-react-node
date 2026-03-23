import userService from '../services/user-service.js';

const userRoutes = async (fastify, opts) => {
  const service = userService(fastify);

  // Profile
  fastify.get('/me', {
    preHandler: [fastify.authenticate],
    schema: {
      response: {
        200: {
          type: 'object',
          properties: {
            user: {
              type: 'object',
              properties: {
                id: { type: 'number' },
                email: { type: 'string' },
                name: { type: 'string' }
              }
            }
          }
        }
      }
    }
  }, async (request, reply) => {
    const user = await service.findUserById(request.user.id);
    return { user };
  });
};

export default userRoutes;
