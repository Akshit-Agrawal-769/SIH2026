import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';

const TEST_SECRET = 'test-jwt-secret-for-ci-only';

function verifyBearer(authHeader: string | undefined, secret: string): boolean {
  if (!secret || !authHeader?.startsWith('Bearer ')) return false;
  try {
    jwt.verify(authHeader.slice(7), secret, { algorithms: ['HS256'] });
    return true;
  } catch {
    return false;
  }
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && crypto.timingSafeEqual(ab, bb);
}

test('verifyBearer accepts valid HS256 JWT', () => {
  const token = jwt.sign({ sub: 'user-1', role: 'admin' }, TEST_SECRET, {
    algorithm: 'HS256',
    expiresIn: '5m'
  });
  assert.equal(verifyBearer(`Bearer ${token}`, TEST_SECRET), true);
});

test('verifyBearer rejects missing, malformed, or expired tokens', () => {
  assert.equal(verifyBearer(undefined, TEST_SECRET), false);
  assert.equal(verifyBearer('Basic abc', TEST_SECRET), false);
  assert.equal(verifyBearer('Bearer not-a-jwt', TEST_SECRET), false);

  const expired = jwt.sign({ sub: 'user-1' }, TEST_SECRET, {
    algorithm: 'HS256',
    expiresIn: -10
  });
  assert.equal(verifyBearer(`Bearer ${expired}`, TEST_SECRET), false);
});

test('verifyBearer rejects when JWT_SECRET is empty', () => {
  const token = jwt.sign({ sub: 'user-1' }, TEST_SECRET, { algorithm: 'HS256' });
  assert.equal(verifyBearer(`Bearer ${token}`, ''), false);
});

test('safeEqual compares equal and unequal strings safely', () => {
  assert.equal(safeEqual('token-abc', 'token-abc'), true);
  assert.equal(safeEqual('token-abc', 'token-abd'), false);
  assert.equal(safeEqual('short', 'longer-string'), false);
});
