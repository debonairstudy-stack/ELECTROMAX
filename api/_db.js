const crypto = require('crypto');

let schemaReady = false;
let fallbackEphemeralSecret = null;

function getDatabaseUrl() {
  let raw = (
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.NEON_DATABASE_URL ||
    ''
  ).trim();
  if (!raw) return '';

  // Si se pegó un bloque multilínea de Neon (.env), extraer la primera línea con postgresql:// o postgres://
  const lines = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const urlLine = lines.find((l) => /postgres(ql)?:\/\//i.test(l)) || lines[0] || '';
  raw = urlLine;

  if (/^(DATABASE_URL|DATABASE_URL_POOLED|POSTGRES_URL|NEON_DATABASE_URL)\s*=/i.test(raw)) {
    raw = raw.replace(/^(DATABASE_URL|DATABASE_URL_POOLED|POSTGRES_URL|NEON_DATABASE_URL)\s*=/i, '').trim();
  }
  if ((raw.startsWith('"') && raw.endsWith('"')) || (raw.startsWith("'") && raw.endsWith("'"))) {
    raw = raw.slice(1, -1).trim();
  }
  return raw;
}

function getSql() {
  const url = getDatabaseUrl();
  if (!url) return null;
  const { neon } = require('@neondatabase/serverless');
  return neon(url);
}

async function ensureSchema(sql) {
  if (schemaReady) return;
  await sql`
    CREATE TABLE IF NOT EXISTS electromax_state (
      id TEXT PRIMARY KEY DEFAULT 'main',
      data JSONB NOT NULL,
      schema_version INTEGER NOT NULL DEFAULT 4,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS electromax_media (
      id TEXT PRIMARY KEY,
      meta JSONB NOT NULL DEFAULT '{}'::jsonb,
      data_base64 TEXT,
      mime_type TEXT,
      size_bytes BIGINT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  schemaReady = true;
}

function readJsonBody(req, maxBytes = 10 * 1024 * 1024) {
  if (req.body && typeof req.body === 'object') {
    return Promise.resolve(req.body);
  }
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    let aborted = false;
    req.on('data', (c) => {
      if (aborted) return;
      total += c.length;
      if (total > maxBytes) {
        aborted = true;
        const err = new Error('El tamaño de la solicitud excede el límite permitido');
        err.statusCode = 413;
        reject(err);
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on('end', () => {
      if (aborted) return;
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : null);
      } catch (err) {
        err.statusCode = 400;
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function getSessionSecret() {
  const envSecret = (process.env.SESSION_SECRET || '').trim();
  if (envSecret) return Buffer.from(envSecret, 'utf8');
  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    return crypto.createHmac('sha256', 'electromax-session-key-v1').update(dbUrl).digest();
  }
  if (!fallbackEphemeralSecret) {
    fallbackEphemeralSecret = crypto.randomBytes(32);
  }
  return fallbackEphemeralSecret;
}

function signSessionToken(payload, ttlSeconds = 43200) {
  const body = {
    username: String(payload.username || ''),
    role: String(payload.role || 'student'),
    name: String(payload.name || ''),
    exp: Math.floor(Date.now() / 1000) + ttlSeconds
  };
  const dataB64 = Buffer.from(JSON.stringify(body), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', getSessionSecret()).update(dataB64).digest('base64url');
  return `${dataB64}.${sig}`;
}

function verifySessionToken(token) {
  if (!token || typeof token !== 'string') return null;
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return null;
  const dataB64 = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  if (!dataB64 || !sig) return null;
  const expectedSig = crypto.createHmac('sha256', getSessionSecret()).update(dataB64).digest('base64url');
  const a = Buffer.from(sig, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(dataB64, 'base64url').toString('utf8'));
    if (!parsed || !parsed.username || !parsed.exp) return null;
    if (Math.floor(Date.now() / 1000) > Number(parsed.exp)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function parseCookies(req) {
  const header = req.headers?.cookie || '';
  const out = {};
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    try {
      out[k] = decodeURIComponent(v);
    } catch {
      out[k] = v;
    }
  }
  return out;
}

function getSessionFromReq(req) {
  const cookies = parseCookies(req);
  return verifySessionToken(cookies.electromax_sid);
}

function isHttpsRequest(req) {
  if (req.socket && req.socket.encrypted) return true;
  const proto = String(req.headers['x-forwarded-proto'] || '').toLowerCase();
  return proto === 'https';
}

function setSessionCookie(req, res, token) {
  const parts = [
    `electromax_sid=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=43200'
  ];
  if (isHttpsRequest(req)) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

function clearSessionCookie(req, res) {
  const parts = [
    'electromax_sid=',
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=0'
  ];
  if (isHttpsRequest(req)) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

function sha256Iterated(salt, plain, iterations) {
  let h = crypto.createHash('sha256').update(`${salt}:${plain}`, 'utf8').digest('hex');
  for (let i = 1; i < iterations; i++) {
    h = crypto.createHash('sha256').update(`${salt}:${h}`, 'utf8').digest('hex');
  }
  return h;
}

function hashPasswordServer(plain) {
  const salt = crypto.randomBytes(16).toString('hex');
  const iterations = 10000;
  const digest = sha256Iterated(salt, String(plain || ''), iterations);
  return `sha256k:${salt}:${iterations}:${digest}`;
}

function verifyPasswordServer(plain, uRec) {
  if (!uRec) return false;
  const raw = String(plain || '');
  const stored = String(uRec.passHash || '');
  if (stored.startsWith('sha256k:')) {
    const parts = stored.split(':');
    if (parts.length !== 4) return false;
    const iters = Math.min(100000, Math.max(1, Number(parts[2]) || 10000));
    const calc = sha256Iterated(parts[1], raw, iters);
    const a = Buffer.from(calc, 'utf8');
    const b = Buffer.from(parts[3], 'utf8');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  }
  if (stored.startsWith('sha256:')) {
    const parts = stored.split(':');
    if (parts.length !== 3) return false;
    const calc = crypto.createHash('sha256').update(`${parts[1]}:${raw}`, 'utf8').digest('hex');
    const a = Buffer.from(calc, 'utf8');
    const b = Buffer.from(parts[2], 'utf8');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  }
  if (typeof uRec.pass === 'string' && uRec.pass.length > 0) {
    const a = Buffer.from(uRec.pass, 'utf8');
    const b = Buffer.from(raw, 'utf8');
    if (a.length === b.length && crypto.timingSafeEqual(a, b)) {
      uRec.passHash = hashPasswordServer(raw);
      delete uRec.pass;
      return true;
    }
  }
  return false;
}

function hasConfiguredUsers(state) {
  if (!state || !state.users || typeof state.users !== 'object') return false;
  return Object.values(state.users).some(
    (u) => u && typeof u === 'object' && u.active !== false && Boolean(u.passHash || u.pass)
  );
}

module.exports = {
  getDatabaseUrl,
  getSql,
  ensureSchema,
  readJsonBody,
  signSessionToken,
  verifySessionToken,
  getSessionFromReq,
  setSessionCookie,
  clearSessionCookie,
  hashPasswordServer,
  verifyPasswordServer,
  hasConfiguredUsers
};
