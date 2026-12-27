import assert from 'node:assert/strict';
import {mkdtemp, readFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {after, before, test} from 'node:test';
import express from 'express';
import jwt from 'jsonwebtoken';
import type {Server} from 'node:http';
import {createAdminAuthRouter} from '../server/adminAuth';
import {createAuthRouter} from '../server/auth';

const jwtSecret = 'admin-test-signing-secret-long-enough-to-use';
const adminCredentials = {
  username: 'rideon-admin',
  password: 'a-secure-test-password',
};
let dataDirectory: string;
let server: Server;
let baseUrl: string;

async function startServer() {
  const app = express();
  app.use(express.json());
  app.use('/api/auth', await createAuthRouter({
    dataDirectory,
    jwtSecret,
    secureCookies: false,
  }));
  app.use('/api/admin', await createAdminAuthRouter({
    dataDirectory,
    jwtSecret,
    secureCookies: false,
    initialUsername: adminCredentials.username,
    initialPassword: adminCredentials.password,
  }));
  server = await new Promise<Server>((resolve, reject) => {
    const listener = app.listen(0, '127.0.0.1', () => resolve(listener));
    listener.once('error', reject);
  });
  const address = server.address();
  assert(address && typeof address !== 'string');
  baseUrl = `http://127.0.0.1:${address.port}/api/admin`;
}

async function stopServer() {
  if (!server?.listening) return;
  await new Promise<void>((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  });
}

before(async () => {
  dataDirectory = await mkdtemp(path.join(tmpdir(), 'rideon-admin-auth-test-'));
  await startServer();
});

after(async () => {
  await stopServer();
  await rm(dataDirectory, {recursive: true, force: true});
});

test('initializes one hashed admin and authenticates only with a separate admin session', async () => {
  const savedAdmin = JSON.parse(await readFile(path.join(dataDirectory, 'admin.json'), 'utf8')) as {
    username: string;
    passwordHash: string;
  };
  assert.equal(savedAdmin.username, adminCredentials.username);
  assert.notEqual(savedAdmin.passwordHash, adminCredentials.password);
  assert.match(savedAdmin.passwordHash, /^\$2[aby]\$/);

  const unauthorizedApi = await fetch(`${baseUrl}/cars`);
  assert.equal(unauthorizedApi.status, 401);
  const missingCredentials = await fetch(`${baseUrl}/login`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({username: adminCredentials.username}),
  });
  assert.equal(missingCredentials.status, 400);

  const invalidCredentials = await fetch(`${baseUrl}/login`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({...adminCredentials, password: 'incorrect-password'}),
  });
  assert.equal(invalidCredentials.status, 401);

  const login = await fetch(`${baseUrl}/login`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(adminCredentials),
  });
  assert.equal(login.status, 200);
  assert.match(login.headers.get('set-cookie') || '', /rideon_admin_session=.*HttpOnly/i);
  const adminCookie = login.headers.get('set-cookie')?.split(';', 1)[0];
  assert(adminCookie);

  const session = await fetch(`${baseUrl}/me`, {headers: {Cookie: adminCookie}});
  assert.equal(session.status, 200);
  assert.deepEqual((await session.json() as {admin: object}).admin, {
    username: adminCredentials.username,
  });

  const validCustomerToken = jwt.sign({sub: 'customer-123'}, jwtSecret, {
    issuer: 'rideon',
    audience: 'rideon-web',
  });
  const customerCookieRejected = await fetch(`${baseUrl}/me`, {
    headers: {Cookie: `rideon_session=${validCustomerToken}`},
  });
  assert.equal(customerCookieRejected.status, 401);

  const adminCookieRejectedByCustomerApi = await fetch(`${baseUrl.replace('/api/admin', '/api/auth')}/me`, {
    headers: {Cookie: adminCookie},
  });
  assert.equal(adminCookieRejectedByCustomerApi.status, 401);

  const authorizedApi = await fetch(`${baseUrl}/cars`, {headers: {Cookie: adminCookie}});
  assert.equal(authorizedApi.status, 404);

  const logout = await fetch(`${baseUrl}/logout`, {
    method: 'POST',
    headers: {Cookie: adminCookie},
  });
  assert.equal(logout.status, 204);
  const clearedCookie = logout.headers.get('set-cookie')?.split(';', 1)[0];
  assert(clearedCookie);
  const loggedOut = await fetch(`${baseUrl}/me`, {headers: {Cookie: clearedCookie}});
  assert.equal(loggedOut.status, 401);
});
