const config = require('./config');

const store = new Map();

function get(key) {
  const entry = store.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    store.delete(key);
    return null;
  }
  return entry.value;
}

function set(key, value) {
  if (store.size >= config.cache.maxSize) {
    const firstKey = store.keys().next().value;
    store.delete(firstKey);
  }
  store.set(key, {
    value,
    expiresAt: Date.now() + config.cache.ttl * 1000,
  });
}

function invalidate(key) {
  store.delete(key);
}

module.exports = { get, set, invalidate };
