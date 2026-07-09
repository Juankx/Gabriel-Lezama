const SESSION_KEY = 'portfolio_admin_session';
const CREDENTIALS_KEY = 'portfolio_admin_credentials';
const ADMIN_USER = 'Gabriel';
const ADMIN_PASSWORD_HASH = 'd03ea65f3be1dd53b7c40033d32ec19b8ebdec1af78b1b83cf978010707f5a34';

async function hashPassword(password) {
  const data = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function login(username, password) {
  const passwordHash = await hashPassword(password);
  if (username === ADMIN_USER && passwordHash === ADMIN_PASSWORD_HASH) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ user: username, at: Date.now() }));
    sessionStorage.setItem(CREDENTIALS_KEY, JSON.stringify({ username, password }));
    return true;
  }
  return false;
}

export function logout() {
  sessionStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(CREDENTIALS_KEY);
}

export function isAuthenticated() {
  try {
    const session = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null');
    if (!session?.user) return false;
    const eightHours = 8 * 60 * 60 * 1000;
    return Date.now() - session.at < eightHours;
  } catch {
    return false;
  }
}

export function getCredentials() {
  try {
    return JSON.parse(sessionStorage.getItem(CREDENTIALS_KEY) || 'null');
  } catch {
    return null;
  }
}
