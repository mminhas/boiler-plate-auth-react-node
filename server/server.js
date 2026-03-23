import build from './app.js';

const start = async () => {
  const app = await build({
    logger: false // We use our own logger plugin
  });

  try {
    const port = process.env.PORT || 3000;
    await app.listen({ port, host: '0.0.0.0' });
    app.log.info(`Server listening on http://localhost:${port}`);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

start();
