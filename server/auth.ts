import {randomUUID} from 'node:crypto';
import {mkdir, readFile, rename, writeFile} from 'node:fs/promises';
import path from 'node:path';
import bcrypt from 'bcryptjs';
import {Router, type Request, type Response, type NextFunction} from 'express';
import jwt, {type JwtPayload} from 'jsonwebtoken';

interface StoredUser {
  id: string;
  fullName: string;
  email: string;
  passwordHash: string;
}

interface AuthOptions {
  dataDirectory: string;
  jwtSecret: string;
  secureCookies: boolean;
}

const cookieName = 'rideon_session';
const sessionDurationMs = 24 * 60 * 60 * 1000;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function publicUser(user: StoredUser) {
  return {fullName: user.fullName, email: user.email};
}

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

export async function createAuthRouter(options: AuthOptions): Promise<Router> {
  await mkdir(options.dataDirectory, {recursive: true});
  const usersPath = path.join(options.dataDirectory, 'users.json');
  let users: StoredUser[] = [];

  try {
    users = JSON.parse(await readFile(usersPath, 'utf8')) as StoredUser[];
    if (!Array.isArray(users)) throw new Error('User database must contain an array.');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
      throw new Error(`Could not read the user database at ${usersPath}.`, {cause: error});
    }
  }

  let writes = Promise.resolve();
  const persistUsers = async (nextUsers: StoredUser[]) => {
    const temporaryPath = `${usersPath}.${randomUUID()}.tmp`;
    await writeFile(temporaryPath, JSON.stringify(nextUsers), {encoding: 'utf8', mode: 0o600});
    await rename(temporaryPath, usersPath);
  };
  const router = Router();

  const requireUser = (request: Request, response: Response, next: NextFunction) => {
    const token = readCookie(request, cookieName);
    if (!token) {
      response.status(401).json({error: 'Please log in to continue.'});
      return;
    }

    try {
      const payload = jwt.verify(token, options.jwtSecret, {
        issuer: 'rideon',
        audience: 'rideon-web',
      }) as JwtPayload;
      const user = users.find((storedUser) => storedUser.id === payload.sub);
      if (!user) {
        response.status(401).json({error: 'Your session is no longer valid. Please log in again.'});
        return;
      }
      response.locals.user = user as StoredUser;
      next();
    } catch {
      response.status(401).json({error: 'Your session has expired. Please log in again.'});
    }
  };

  const setSessionCookie = (response: Response, user: StoredUser) => {
    const token = jwt.sign({sub: user.id}, options.jwtSecret, {
      expiresIn: '1d',
      issuer: 'rideon',
      audience: 'rideon-web',
    });
    response.cookie(cookieName, token, {
      httpOnly: true,
      secure: options.secureCookies,
      sameSite: 'strict',
      path: '/',
      maxAge: sessionDurationMs,
    });
  };

  router.post('/signup', async (request, response, next) => {
    const {fullName, email, password} = request.body ?? {};
    if (typeof fullName !== 'string' || !fullName.trim() || fullName.trim().length > 120) {
      response.status(400).json({error: 'Please enter your name (up to 120 characters).'});
      return;
    }
    if (typeof email !== 'string' || !emailPattern.test(email.trim()) || email.trim().length > 254) {
      response.status(400).json({error: 'Please enter a valid email address.'});
      return;
    }
    if (typeof password !== 'string' || password.length < 8) {
      response.status(400).json({error: 'Password must be at least 8 characters.'});
      return;
    }
    if (Buffer.byteLength(password, 'utf8') > 72) {
      response.status(400).json({error: 'Password must be no more than 72 bytes.'});
      return;
    }

    try {
      const normalizedEmail = email.trim().toLowerCase();
      const passwordHash = await bcrypt.hash(password, 12);
      const user: StoredUser = {
        id: randomUUID(),
        fullName: fullName.trim(),
        email: normalizedEmail,
        passwordHash,
      };
      const operation = writes.then(async () => {
        if (users.some((storedUser) => storedUser.email === normalizedEmail)) {
          response.status(409).json({error: 'An account with that email already exists.'});
          return false;
        }
        const nextUsers = [...users, user];
        await persistUsers(nextUsers);
        users = nextUsers;
        return true;
      });
      writes = operation.then(() => undefined, () => undefined);
      if (!(await operation)) return;

      setSessionCookie(response, user);
      response.status(201).json({user: publicUser(user)});
    } catch (error) {
      next(error);
    }
  });

  router.post('/login', async (request, response, next) => {
    const {email, password} = request.body ?? {};
    if (typeof email !== 'string' || !emailPattern.test(email.trim()) || typeof password !== 'string' || !password) {
      response.status(400).json({error: 'Enter a valid email address and password.'});
      return;
    }
    if (Buffer.byteLength(password, 'utf8') > 72) {
      response.status(400).json({error: 'Password must be no more than 72 bytes.'});
      return;
    }

    try {
      const user = users.find((storedUser) => storedUser.email === email.trim().toLowerCase());
      if (!user) {
        response.status(401).json({error: 'No account exists for that email address.'});
        return;
      }
      if (!(await bcrypt.compare(password, user.passwordHash))) {
        response.status(401).json({error: 'Incorrect password.'});
        return;
      }

      setSessionCookie(response, user);
      response.json({user: publicUser(user)});
    } catch (error) {
      next(error);
    }
  });

  router.get('/me', requireUser, (request, response) => {
    response.json({user: publicUser(response.locals.user as StoredUser)});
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

  return router;
}
