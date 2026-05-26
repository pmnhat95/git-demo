const store = new Map();

function rateLimit(key, maxRequests = 100, windowMs = 60000) {
  const now = Date.now();
  const windowStart = now - windowMs;

  const requests = (store.get(key) || []).filter(t => t > windowStart);
  requests.push(now);
  store.set(key, requests);

  return {
    allowed: requests.length <= maxRequests,
    remaining: Math.max(0, maxRequests - requests.length),
    resetAt: new Date(windowStart + windowMs),
  };
}

module.exports = { rateLimit };
