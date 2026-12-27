import 'dotenv/config';
import {randomBytes} from 'node:crypto';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import express from 'express';
import {createServer as createViteServer} from 'vite';
import {createAdminAuthRouter} from './server/adminAuth';
import {createAuthRouter} from './server/auth';

const app = express();
const isProduction = process.env.NODE_ENV === 'production';
const dataDirectory = path.resolve(process.env.AUTH_DATA_DIR || '.data');
const port = Number(process.env.PORT || 3000);

async function getJwtSecret(): Promise<string> {
  if (process.env.AUTH_JWT_SECRET) return process.env.AUTH_JWT_SECRET;
  if (isProduction) {
    throw new Error('AUTH_JWT_SECRET must be set in production.');
  }

  await mkdir(dataDirectory, {recursive: true});
  const secretPath = path.join(dataDirectory, 'auth-secret');
  try {
    return await readFile(secretPath, 'utf8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    const secret = randomBytes(48).toString('hex');
    await writeFile(secretPath, secret, {encoding: 'utf8', flag: 'wx', mode: 0o600});
    return secret;
  }
}

async function start() {
  const jwtSecret = await getJwtSecret();
  if (jwtSecret.length < 32) throw new Error('AUTH_JWT_SECRET must be at least 32 characters.');

  app.disable('x-powered-by');
  if (isProduction) app.set('trust proxy', 1);
  app.use(express.json({limit: '10kb'}));
  app.use('/api/auth', await createAuthRouter({
    dataDirectory,
    jwtSecret,
    secureCookies: isProduction,
  }));
  app.use('/api/admin', await createAdminAuthRouter({
    dataDirectory,
    jwtSecret,
    secureCookies: isProduction,
    initialUsername: process.env.ADMIN_INITIAL_USERNAME,
    initialPassword: process.env.ADMIN_INITIAL_PASSWORD,
    requireInitialAdmin: isProduction,
  }));

  if (isProduction) {
    app.use(express.static(path.resolve('dist'), {index: false}));
    app.get('*', (_request, response) => response.sendFile(path.resolve('dist/index.html')));
  } else {
    const vite = await createViteServer({server: {middlewareMode: true}, appType: 'custom'});
    app.use(vite.middlewares);
    app.get('*', async (request, response, next) => {
      try {
        const indexHtml = await readFile(path.resolve('index.html'), 'utf8');
        const html = await vite.transformIndexHtml(request.originalUrl, indexHtml);
        response.status(200).set({'Content-Type': 'text/html'}).end(html);
      } catch (error) {
        next(error);
      }
    });
  }

  app.use((error: Error, _request: express.Request, response: express.Response, _next: express.NextFunction) => {
    console.error(error);
    if (response.headersSent) return;
    response.status(500).json({error: 'An unexpected server error occurred.'});
  });

  app.listen(port, '0.0.0.0', () => {
    console.log(`RIDEON server listening on port ${port}`);
  });
}

start().catch((error: unknown) => {
  console.error('Unable to start RIDEON server:', error);
  process.exitCode = 1;
});
