const config = {
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    name: process.env.DB_NAME || 'appdb',
    poolSize: 20,
  },
  api: {
    timeout: 2000,
    retries: 1,
    baseUrl: process.env.API_URL || 'http://localhost:3000',
  },
  auth: {
    tokenExpiry: '7d',
    refreshExpiry: '30d',
    secret: process.env.JWT_SECRET || 'dev-secret',
  },
  cache: {
    ttl: 300,
    maxSize: 500,
  },
};

module.exports = config;
