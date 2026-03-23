import bcrypt from 'bcrypt';
import { signupSchema, loginSchema } from '../schemas/auth.js';
import userService from '../services/user-service.js';

const authRoutes = async (fastify, opts) => {
  const service = userService(fastify);

  // Signup
  fastify.post('/signup', { schema: signupSchema }, async (request, reply) => {
    const { email, password, name } = request.body;
    
    // Check if user exists
    const existing = await service.findUserByEmail(email);
    if (existing) {
      return reply.code(409).send({ message: 'User already exists' });
    }

    const user = await service.createUser({ email, password, name });
    return reply.code(201).send({ message: 'User created successfully', user });
  });

  // Login
  fastify.post('/login', { schema: loginSchema }, async (request, reply) => {
    const { email, password } = request.body;
    
    const user = await service.findUserByEmail(email);
    if (!user) {
      return reply.code(401).send({ message: 'Invalid credentials' });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return reply.code(401).send({ message: 'Invalid credentials' });
    }

    const token = fastify.jwt.sign({ id: user.id, email: user.email });
    
    // Omit password for response
    const { password: _, ...userWithoutPassword } = user;
    return { token, user: userWithoutPassword };
  });
};

export default authRoutes;
