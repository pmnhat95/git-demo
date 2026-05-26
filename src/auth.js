const config = require('./config');

function login(email, password) {
  if (!email || !password) {
    throw new Error('Email and password are required');
  }
  // TODO: validate against database
  return {
    token: 'jwt-' + Buffer.from(email).toString('base64'),
    email,
    expiresIn: config.auth.tokenExpiry,
  };
}

function logout(token) {
  // TODO: add token to blocklist
  console.log('Session invalidated:', token);
}

function verifyToken(token) {
  if (!token || !token.startsWith('jwt-')) return null;
  return { valid: true, email: Buffer.from(token.slice(4), 'base64').toString() };
}

module.exports = { login, logout, verifyToken };
