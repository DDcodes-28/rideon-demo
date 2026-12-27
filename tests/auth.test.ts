import assert from 'node:assert/strict';
import {mkdtemp, readFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {after, before, test} from 'node:test';
import express from 'express';
import type {Server} from 'node:http';
import {createAuthRouter} from '../server/auth';

const jwtSecret = 'test-secret-that-is-long-enough-for-auth-tests';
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
  server = await new Promise<Server>((resolve, reject) => {
    const listener = app.listen(0, '127.0.0.1', () => resolve(listener));
    listener.once('error', reject);
  });
  const address = server.address();
  assert(address && typeof address !== 'string');
  baseUrl = `http://127.0.0.1:${address.port}/api/auth`;
}

async function stopServer() {
  if (!server?.listening) return;
  await new Promise<void>((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  });
}

before(async () => {
  dataDirectory = await mkdtemp(path.join(tmpdir(), 'rideon-auth-test-'));
  await startServer();
});

after(async () => {
  await stopServer();
  await rm(dataDirectory, {recursive: true, force: true});
});

test('registers, persists, authenticates, rejects invalid credentials, and logs out', async () => {
  const missingFields = await fetch(`${baseUrl}/signup`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({email: 'renter@example.com', password: 'correct horse battery'}),
  });
  assert.equal(missingFields.status, 400);

  const credentials = {
    fullName: 'Test Renter',
    email: 'renter@example.com',
    password: 'correct horse battery',
  };
  const registration = await fetch(`${baseUrl}/signup`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(credentials),
  });
  assert.equal(registration.status, 201);
  const registrationBody = await registration.json() as {user: {fullName: string; email: string}};
  assert.deepEqual(registrationBody.user, {fullName: credentials.fullName, email: credentials.email});
  const authCookie = registration.headers.get('set-cookie')?.split(';', 1)[0];
  assert(authCookie?.startsWith('rideon_session='));

  const storedUsers = JSON.parse(await readFile(path.join(dataDirectory, 'users.json'), 'utf8')) as Array<{
    email: string;
    passwordHash: string;
  }>;
  assert.equal(storedUsers.length, 1);
  assert.notEqual(storedUsers[0].passwordHash, credentials.password);
  assert.match(storedUsers[0].passwordHash, /^\$2[aby]\$/);

  const duplicate = await fetch(`${baseUrl}/signup`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({...credentials, email: 'RENTER@example.com'}),
  });
  assert.equal(duplicate.status, 409);

  const secondRegistration = await fetch(`${baseUrl}/signup`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({...credentials, email: 'another@example.com'}),
  });
  assert.equal(secondRegistration.status, 201);
  const updatedUsers = JSON.parse(await readFile(path.join(dataDirectory, 'users.json'), 'utf8')) as unknown[];
  assert.equal(updatedUsers.length, 2);

  const invalidPassword = await fetch(`${baseUrl}/login`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({...credentials, password: 'wrong password'}),
  });
  assert.equal(invalidPassword.status, 401);
  assert.equal((await invalidPassword.json() as {error: string}).error, 'Incorrect password.');

  const unknownAccount = await fetch(`${baseUrl}/login`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({...credentials, email: 'unknown@example.com'}),
  });
  assert.equal(unknownAccount.status, 401);
  assert.equal((await unknownAccount.json() as {error: string}).error, 'No account exists for that email address.');

  await stopServer();
  await startServer();
  const login = await fetch(`${baseUrl}/login`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(credentials),
  });
  assert.equal(login.status, 200);
  const loginCookie = login.headers.get('set-cookie')?.split(';', 1)[0];
  assert(loginCookie);

  const session = await fetch(`${baseUrl}/me`, {headers: {Cookie: loginCookie}});
  assert.equal(session.status, 200);
  assert.deepEqual((await session.json() as {user: object}).user, {
    fullName: credentials.fullName,
    email: credentials.email,
  });

  const logout = await fetch(`${baseUrl}/logout`, {
    method: 'POST',
    headers: {Cookie: loginCookie},
  });
  assert.equal(logout.status, 204);
  const clearedCookie = logout.headers.get('set-cookie')?.split(';', 1)[0];
  assert(clearedCookie);
  const loggedOut = await fetch(`${baseUrl}/me`, {headers: {Cookie: clearedCookie}});
  assert.equal(loggedOut.status, 401);
});
