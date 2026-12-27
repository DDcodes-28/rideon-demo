export interface AdminAccount {
  username: string;
}

interface AdminAuthResponse {
  admin?: AdminAccount;
  error?: string;
}

async function adminRequest(path: string, method: 'GET' | 'POST', body?: object): Promise<Response> {
  return fetch(`/api/admin/${path}`, {
    method,
    credentials: 'same-origin',
    headers: body ? {'Content-Type': 'application/json'} : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
}

async function readAdmin(response: Response): Promise<AdminAccount> {
  const data = (await response.json()) as AdminAuthResponse;
  if (!response.ok) throw new Error(data.error || 'Admin authentication failed. Please try again.');
  if (!data.admin) throw new Error('The server returned an invalid admin response.');
  return data.admin;
}

export async function adminLogin(username: string, password: string): Promise<AdminAccount> {
  return readAdmin(await adminRequest('login', 'POST', {username, password}));
}

export async function getCurrentAdmin(): Promise<AdminAccount | null> {
  const response = await adminRequest('me', 'GET');
  if (response.status === 401) return null;
  return readAdmin(response);
}

export async function adminLogout(): Promise<void> {
  const response = await adminRequest('logout', 'POST');
  if (!response.ok) throw new Error('Admin logout failed. Please try again.');
}
