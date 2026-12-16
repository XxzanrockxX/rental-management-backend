const logger = require('../utils/logger');

const requestMiddleware = (req, res, next) => {
  const startTime = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - startTime;

    logger.info(
      `${req.method} ${req.originalUrl} | Status: ${res.statusCode} | Duration: ${duration}ms`,
    );
  });

  next();
};

module.exports = requestMiddleware;
