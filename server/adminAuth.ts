import {createHmac, randomUUID} from 'node:crypto';
import {link, mkdir, readFile, unlink, writeFile} from 'node:fs/promises';
import path from 'node:path';
import bcrypt from 'bcryptjs';
import {Router, type Request, type Response, type NextFunction} from 'express';
import jwt, {type JwtPayload} from 'jsonwebtoken';

interface StoredAdmin {
  id: string;
  username: string;
  passwordHash: string;
}

interface AdminAuthOptions {
  dataDirectory: string;
  jwtSecret: string;
  secureCookies: boolean;
  initialUsername?: string;
  initialPassword?: string;
  requireInitialAdmin?: boolean;
}

const cookieName = 'rideon_admin_session';
const sessionDurationMs = 8 * 60 * 60 * 1000;
const usernamePattern = /^[a-zA-Z0-9._-]{3,64}$/;

function readCookie(request: Request, name: string): string | undefined {
  const cookieHeader = request.headers.cookie;
  if (!cookieHeader) return undefined;

  for (const part of cookieHeader.split(';')) {
    const separator = part.indexOf('=');
    if (separator < 0) continue;
    if (part.slice(0, separator).trim() === name) {
      return decodeURIComponent(part.slice(separator + 1).trim());
    }
  }
  return undefined;
}

async function loadAdmin(adminPath: string): Promise<StoredAdmin | null> {
  try {
    const admin = JSON.parse(await readFile(adminPath, 'utf8')) as StoredAdmin;
    if (
      typeof admin.id !== 'string' ||
      typeof admin.username !== 'string' ||
      typeof admin.passwordHash !== 'string' ||
      !admin.passwordHash.startsWith('$2')
    ) {
      throw new Error('Stored admin record is invalid.');
    }
    return admin;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null;
    throw new Error(`Could not read the admin account at ${adminPath}.`, {cause: error});
  }
}

async function initializeAdmin(
  adminPath: string,
  initialUsername: string | undefined,
  initialPassword: string | undefined
): Promise<StoredAdmin | null> {
  const existingAdmin = await loadAdmin(adminPath);
  if (existingAdmin) return existingAdmin;
  if (!initialUsername && !initialPassword) return null;
  if (!initialUsername || !initialPassword) {
    throw new Error('Set both ADMIN_INITIAL_USERNAME and ADMIN_INITIAL_PASSWORD to initialize the admin account.');
  }

  const username = initialUsername.trim();
  if (!usernamePattern.test(username)) {
    throw new Error('ADMIN_INITIAL_USERNAME must be 3-64 characters using letters, numbers, ".", "_" or "-".');
  }
  if (initialPassword.length < 12 || Buffer.byteLength(initialPassword, 'utf8') > 72) {
    throw new Error('ADMIN_INITIAL_PASSWORD must be at least 12 characters and no more than 72 bytes.');
  }

  const admin: StoredAdmin = {
    id: randomUUID(),
    username,
    passwordHash: await bcrypt.hash(initialPassword, 12),
  };
  const temporaryPath = `${adminPath}.${randomUUID()}.tmp`;
  await writeFile(temporaryPath, JSON.stringify(admin), {encoding: 'utf8', mode: 0o600});
  try {
    await link(temporaryPath, adminPath);
    return admin;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error;
    const winner = await loadAdmin(adminPath);
    if (!winner) throw new Error('The initialized admin account could not be loaded.');
    return winner;
  } finally {
    await unlink(temporaryPath);
  }
}

export async function createAdminAuthRouter(options: AdminAuthOptions): Promise<Router> {
  await mkdir(options.dataDirectory, {recursive: true});
  const admin = await initializeAdmin(
    path.join(options.dataDirectory, 'admin.json'),
    options.initialUsername,
    options.initialPassword
  );
  if (!admin && options.requireInitialAdmin) {
    throw new Error('Configure ADMIN_INITIAL_USERNAME and ADMIN_INITIAL_PASSWORD to initialize the admin account.');
  }
  const adminJwtSecret = createHmac('sha256', options.jwtSecret)
    .update('rideon-admin-session-signing-key')
    .digest('hex');
  const router = Router();

  const setSessionCookie = (response: Response) => {
    if (!admin) return;
    const token = jwt.sign({sub: admin.id}, adminJwtSecret, {
      expiresIn: '8h',
      issuer: 'rideon-admin',
      audience: 'rideon-admin-web',
    });
    response.cookie(cookieName, token, {
      httpOnly: true,
      secure: options.secureCookies,
      sameSite: 'strict',
      path: '/',
      maxAge: sessionDurationMs,
    });
  };

  const requireAdmin = (request: Request, response: Response, next: NextFunction) => {
    if (!admin) {
      response.status(503).json({error: 'Admin authentication is not configured.'});
      return;
    }
    const token = readCookie(request, cookieName);
    if (!token) {
      response.status(401).json({error: 'Admin login is required.'});
      return;
    }

    try {
      const payload = jwt.verify(token, adminJwtSecret, {
        issuer: 'rideon-admin',
        audience: 'rideon-admin-web',
      }) as JwtPayload;
      if (payload.sub !== admin.id) {
        response.status(401).json({error: 'Admin session is no longer valid. Please log in again.'});
        return;
      }
      next();
    } catch {
      response.status(401).json({error: 'Admin session has expired. Please log in again.'});
    }
  };

  router.post('/login', async (request, response, next) => {
    if (!admin) {
      response.status(503).json({error: 'Admin authentication is not configured.'});
      return;
    }
    const {username, password} = request.body ?? {};
    if (typeof username !== 'string' || !username.trim() || typeof password !== 'string' || !password) {
      response.status(400).json({error: 'Enter your admin username and password.'});
      return;
    }
    if (Buffer.byteLength(password, 'utf8') > 72) {
      response.status(401).json({error: 'Invalid admin username or password.'});
      return;
    }

    try {
      const usernameMatches = username.trim() === admin.username;
      const passwordMatches = await bcrypt.compare(password, admin.passwordHash);
      if (!usernameMatches || !passwordMatches) {
        response.status(401).json({error: 'Invalid admin username or password.'});
        return;
      }
      setSessionCookie(response);
      response.json({admin: {username: admin.username}});
    } catch (error) {
      next(error);
    }
  });

  router.post('/logout', (_request, response) => {
    response.clearCookie(cookieName, {
      httpOnly: true,
      secure: options.secureCookies,
      sameSite: 'strict',
      path: '/',
    });
    response.status(204).end();
  });

  router.use(requireAdmin);
  router.get('/me', (_request, response) => {
    response.json({admin: {username: admin?.username}});
  });

  return router;
}
