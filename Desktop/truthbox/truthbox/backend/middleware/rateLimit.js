const rateLimit = require('express-rate-limit');

function createRateLimiter(opts = {}) {
  const windowMs = Number(process.env.RATE_LIMIT_WINDOW_MS) || 60_000;
  const max = Number(process.env.RATE_LIMIT_MAX) || 20;
  return rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    ...opts
  });
}

module.exports = createRateLimiter;