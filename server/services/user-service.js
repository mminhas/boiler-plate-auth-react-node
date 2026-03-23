import bcrypt from 'bcrypt';

const userService = (fastify) => ({
  async createUser({ email, password, name }) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const { rows } = await fastify.pg.query(
      'INSERT INTO users (email, password, name) VALUES ($1, $2, $3) RETURNING id, email, name',
      [email, hashedPassword, name]
    );
    return rows[0];
  },

  async findUserByEmail(email) {
    const { rows } = await fastify.pg.query(
      'SELECT id, email, password, name FROM users WHERE email = $1',
      [email]
    );
    return rows[0];
  },

  async findUserById(id) {
    const { rows } = await fastify.pg.query(
      'SELECT id, email, name FROM users WHERE id = $1',
      [id]
    );
    return rows[0];
  }
});

export default userService;
