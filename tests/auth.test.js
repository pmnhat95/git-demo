const { login, verifyToken } = require('../src/auth');

test('login returns token for valid credentials', () => {
  const result = login('user@example.com', 'password123');
  expect(result.token).toBeDefined();
  expect(result.email).toBe('user@example.com');
});

test('login throws for missing credentials', () => {
  expect(() => login('', '')).toThrow('Email and password are required');
});

test('verifyToken returns user for valid token', () => {
  const { token } = login('user@example.com', 'pass');
  const user = verifyToken(token);
  expect(user.valid).toBe(true);
});

test('verifyToken returns null for invalid token', () => {
  expect(verifyToken('bad-token')).toBeNull();
});
