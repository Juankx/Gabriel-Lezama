import { getStore } from '@netlify/blobs';

const CONTENT_KEY = 'site-content';
const ADMIN_USER = process.env.ADMIN_USER || 'Gabriel';
const ADMIN_PASSWORD_HASH =
  process.env.ADMIN_PASSWORD_HASH ||
  'd03ea65f3be1dd53b7c40033d32ec19b8ebdec1af78b1b83cf978010707f5a34';

async function hashPassword(password) {
  const data = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function unauthorized() {
  return Response.json({ error: 'No autorizado' }, { status: 401 });
}

async function isAuthorized(req) {
  const header = req.headers.get('authorization') || '';
  if (!header.startsWith('Basic ')) return false;

  try {
    const decoded = atob(header.slice(6));
    const separator = decoded.indexOf(':');
    if (separator === -1) return false;
    const username = decoded.slice(0, separator);
    const password = decoded.slice(separator + 1);
    const passwordHash = await hashPassword(password);
    return username === ADMIN_USER && passwordHash === ADMIN_PASSWORD_HASH;
  } catch {
    return false;
  }
}

export default async (req) => {
  const store = getStore('portfolio-content');

  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      },
    });
  }

  const cors = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  };

  try {
    if (req.method === 'GET') {
      const content = await store.get(CONTENT_KEY, { type: 'json' });
      return Response.json(
        { content: content || null },
        { headers: cors }
      );
    }

    if (req.method === 'POST') {
      if (!(await isAuthorized(req))) return unauthorized();

      const body = await req.json();
      if (!body?.content || typeof body.content !== 'object') {
        return Response.json({ error: 'Contenido inválido' }, { status: 400, headers: cors });
      }

      await store.setJSON(CONTENT_KEY, body.content);
      return Response.json({ ok: true }, { headers: cors });
    }

    if (req.method === 'DELETE') {
      if (!(await isAuthorized(req))) return unauthorized();
      await store.delete(CONTENT_KEY);
      return Response.json({ ok: true }, { headers: cors });
    }

    return Response.json({ error: 'Método no permitido' }, { status: 405, headers: cors });
  } catch (error) {
    console.error('content function error:', error);
    return Response.json(
      { error: 'Error del servidor', details: String(error?.message || error) },
      { status: 500, headers: cors }
    );
  }
};
