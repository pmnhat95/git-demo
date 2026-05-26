const config = {
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    name: process.env.DB_NAME || 'appdb',
  },
  api: {
    timeout: 5000,
    retries: 3,
    baseUrl: process.env.API_URL || 'http://localhost:3000',
  },
  auth: {
    tokenExpiry: '7d',
    refreshExpiry: '30d',
    secret: process.env.JWT_SECRET || 'dev-secret',
  },
};

module.exports = config;
