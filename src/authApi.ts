export interface AuthUser {
  fullName: string;
  email: string;
}

interface AuthResponse {
  user?: AuthUser;
  error?: string;
}

async function authRequest(path: string, method: 'GET' | 'POST', body?: object): Promise<Response> {
  return fetch(`/api/auth/${path}`, {
    method,
    credentials: 'same-origin',
    headers: body ? {'Content-Type': 'application/json'} : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
}

async function readUser(response: Response): Promise<AuthUser> {
  const data = (await response.json()) as AuthResponse;
  if (!response.ok) throw new Error(data.error || 'Authentication failed. Please try again.');
  if (!data.user) throw new Error('The server returned an invalid account response.');
  return data.user;
}

export async function signUp(fullName: string, email: string, password: string): Promise<AuthUser> {
  return readUser(await authRequest('signup', 'POST', {fullName, email, password}));
}

export async function logIn(email: string, password: string): Promise<AuthUser> {
  return readUser(await authRequest('login', 'POST', {email, password}));
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const response = await authRequest('me', 'GET');
  if (response.status === 401) return null;
  return readUser(response);
}

export async function logOut(): Promise<void> {
  const response = await authRequest('logout', 'POST');
  if (!response.ok) throw new Error('Logout failed. Please try again.');
}
