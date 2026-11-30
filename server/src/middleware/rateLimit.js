/* Simple in-memory limiter: max `limit` requests per IP per window */
module.exports = function rateLimit({ windowMs = 15 * 60 * 1000, limit = 5 } = {}) {
  const hits = new Map();
  return (req, res, next) => {
    const now = Date.now();
    const ip = req.ip;
    const recent = (hits.get(ip) || []).filter((t) => now - t < windowMs);
    if (recent.length >= limit) {
      return res.status(429).json({ message: "Too many messages. Please try again later or call us." });
    }
    recent.push(now);
    hits.set(ip, recent);
    next();
  };
};
