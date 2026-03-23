import winston from 'winston';
import 'winston-daily-rotate-file';
import fp from 'fastify-plugin';

const loggerPlugin = async (fastify, opts) => {
  const { LOG_LEVEL = 'info', NODE_ENV = 'development' } = process.env;

  const transports = [];

  // Development: Console with colorize
  if (NODE_ENV === 'development') {
    transports.push(new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      )
    }));
  } else {
    // Production: JSON logs
    transports.push(new winston.transports.Console({
      format: winston.format.json()
    }));

    // Daily Rotate File for persistent logs
    transports.push(new winston.transports.DailyRotateFile({
      filename: 'logs/error-%DATE%.log',
      datePattern: 'YYYY-MM-DD',
      level: 'error',
      maxSize: '20m',
      maxFiles: '14d'
    }));

    transports.push(new winston.transports.DailyRotateFile({
      filename: 'logs/combined-%DATE%.log',
      datePattern: 'YYYY-MM-DD',
      maxSize: '20m',
      maxFiles: '14d'
    }));
  }

  const winstonInstance = winston.createLogger({
    level: LOG_LEVEL,
    format: winston.format.combine(
      winston.format.timestamp(),
      winston.format.json()
    ),
    transports
  });

  // Map Winston to Pino interface (fatal, trace)
  const logger = {
    info: (msg, ...args) => winstonInstance.info(msg, ...args),
    error: (msg, ...args) => winstonInstance.error(msg, ...args),
    warn: (msg, ...args) => winstonInstance.warn(msg, ...args),
    debug: (msg, ...args) => winstonInstance.debug(msg, ...args),
    fatal: (msg, ...args) => winstonInstance.error(msg, ...args), // Map fatal to error
    trace: (msg, ...args) => winstonInstance.silly(msg, ...args), // Map trace to silly
    child: () => logger // Simplified child logger
  };

  // Override the default silent logger provided by Fastify
  fastify.log = logger;
};

export default fp(loggerPlugin);
