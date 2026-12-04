const {
  getSql,
  ensureSchema,
  readJsonBody,
  signSessionToken,
  getSessionFromReq,
  setSessionCookie,
  clearSessionCookie,
  hashPasswordServer,
  verifyPasswordServer,
  hasConfiguredUsers
} = require('./_db');

const loginAttempts = new Map();
const MAX_ATTEMPTS = 8;
const LOCK_WINDOW_MS = 60 * 1000;

function getClientKey(req, username) {
  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'local').split(',')[0].trim();
  return `${ip}:${String(username || '').toLowerCase()}`;
}

function checkRateLimit(key) {
  const now = Date.now();
  const rec = loginAttempts.get(key);
  if (!rec) return { blocked: false, retryAfter: 0 };
  if (now > rec.resetAt) {
    loginAttempts.delete(key);
    return { blocked: false, retryAfter: 0 };
  }
  if (rec.count >= MAX_ATTEMPTS) {
    return { blocked: true, retryAfter: Math.ceil((rec.resetAt - now) / 1000) };
  }
  return { blocked: false, retryAfter: 0 };
}

function recordFailedAttempt(key) {
  const now = Date.now();
  const rec = loginAttempts.get(key);
  if (!rec || now > rec.resetAt) {
    loginAttempts.set(key, { count: 1, resetAt: now + LOCK_WINDOW_MS });
  } else {
    rec.count += 1;
  }
}

function clearAttempts(key) {
  loginAttempts.delete(key);
}

const DEFAULT_USERS = {
  'cristian medina': {
    passHash: 'sha256k:930f2fedd30ac34fd863cc1cf71c5978:10000:2a87bc981951415fdc448afa978a3b0f588e6197940485cb5179314f25e1c755',
    name: 'CRISTIAN MEDINA',
    role: 'teacher',
    course: '6to',
    parallel: 'A',
    profileId: 'teacher',
    active: true
  },
  'estudiante': {
    passHash: 'sha256k:7ee9635d430408ea3a00d78e95f624ac:10000:e90ecb2716a54e34d8fee893fcfcb855499e07d31430901a6e2701b240e4fd69',
    name: 'ESTUDIANTE',
    role: 'student',
    course: '6to',
    parallel: 'A',
    profileId: 'demo',
    active: true
  }
};

function composeName(u) {
  if (!u) return 'Usuario';
  const parts = [u.firstName, u.paternalSurname, u.maternalSurname]
    .map((s) => String(s || '').trim())
    .filter(Boolean);
  return parts.length ? parts.join(' ') : String(u.name || 'Usuario').trim();
}

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method === 'GET') {
    const session = getSessionFromReq(req);
    res.statusCode = 200;
    res.end(JSON.stringify({
      ok: true,
      authenticated: Boolean(session),
      user: session ? { username: session.username, role: session.role, name: session.name } : null
    }));
    return;
  }

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.end(JSON.stringify({ ok: false, error: 'Método no permitido' }));
    return;
  }

  let body = null;
  try {
    body = await readJsonBody(req, 10 * 1024 * 1024);
  } catch (err) {
    res.statusCode = err?.statusCode || 400;
    res.end(JSON.stringify({ ok: false, error: err?.message || 'Solicitud inválida' }));
    return;
  }

  const action = String(body?.action || '').trim().toLowerCase();

  if (action === 'logout') {
    clearSessionCookie(req, res);
    res.statusCode = 200;
    res.end(JSON.stringify({ ok: true }));
    return;
  }

  const sql = getSql();
  if (!sql) {
    res.statusCode = 503;
    res.end(JSON.stringify({ ok: false, configured: false, error: 'DATABASE_URL no configurada' }));
    return;
  }

  try {
    await ensureSchema(sql);

    if (action === 'setup') {
      const rows = await sql`SELECT data FROM electromax_state WHERE id = 'main' LIMIT 1`;
      const existing = rows[0]?.data || null;
      if (hasConfiguredUsers(existing)) {
        res.statusCode = 403;
        res.end(JSON.stringify({ ok: false, error: 'El sistema ya fue inicializado.' }));
        return;
      }

      const username = String(body?.username || '').trim().toLowerCase().replace(/[^a-z0-9._-]/g, '');
      const fullName = String(body?.name || '').trim() || 'Docente Administrador';
      const password = String(body?.password || '');

      if (!username || username.length < 3) {
        res.statusCode = 400;
        res.end(JSON.stringify({ ok: false, error: 'El usuario debe tener al menos 3 caracteres válidos.' }));
        return;
      }
      if (password.length < 8) {
        res.statusCode = 400;
        res.end(JSON.stringify({ ok: false, error: 'La contraseña inicial debe tener al menos 8 caracteres.' }));
        return;
      }

      const baseState = (body?.initialState && typeof body.initialState === 'object')
        ? body.initialState
        : (existing && typeof existing === 'object' ? existing : {});

      const cleanUsers = {};
      cleanUsers[username] = {
        passHash: hashPasswordServer(password),
        name: fullName,
        role: 'teacher',
        course: '6to',
        parallel: 'A',
        profileId: 'teacher',
        active: true
      };

      baseState.users = cleanUsers;
      baseState.active = 'teacher';
      if (!Array.isArray(baseState.profiles)) baseState.profiles = [];
      if (!baseState.profiles.some((p) => p && p.id === 'teacher')) {
        baseState.profiles.push({
          id: 'teacher',
          name: fullName,
          explored: {},
          reflections: {},
          xp: 0,
          badges: [],
          favCalcs: [],
          favLibrary: [],
          seenNotifs: [],
          clockFormat: '24h',
          projects: [],
          rewardedClaims: {},
          personalRecords: {}
        });
      }

      const schemaVersion = Number(baseState.schemaVersion) || 4;
      const payloadJson = JSON.stringify(baseState);
      await sql`
        INSERT INTO electromax_state (id, data, schema_version, updated_at)
        VALUES ('main', ${payloadJson}::jsonb, ${schemaVersion}, NOW())
        ON CONFLICT (id) DO UPDATE
          SET data = EXCLUDED.data,
              schema_version = EXCLUDED.schema_version,
              updated_at = NOW()
      `;

      const token = signSessionToken({ username, role: 'teacher', name: fullName });
      setSessionCookie(req, res, token);
      res.statusCode = 200;
      res.end(JSON.stringify({
        ok: true,
        user: { username, role: 'teacher', name: fullName },
        state: baseState
      }));
      return;
    }

    if (action === 'login') {
      const rawUser = String(body?.username || '').trim().toLowerCase();
      const rawPass = String(body?.password || '');
      if (!rawUser || !rawPass) {
        res.statusCode = 400;
        res.end(JSON.stringify({ ok: false, error: 'Por favor ingresa usuario y contraseña.' }));
        return;
      }

      const rlKey = getClientKey(req, rawUser);
      const rl = checkRateLimit(rlKey);
      if (rl.blocked) {
        res.statusCode = 429;
        res.end(JSON.stringify({
          ok: false,
          error: `Demasiados intentos fallidos. Espera ${rl.retryAfter} segundos.`
        }));
        return;
      }

      const rows = await sql`SELECT data FROM electromax_state WHERE id = 'main' LIMIT 1`;
      let state = rows[0]?.data || null;
      let seededNow = false;
      if (!state || !state.users || typeof state.users !== 'object' || !Object.keys(state.users).length) {
        state = {
          schemaVersion: 4,
          users: JSON.parse(JSON.stringify(DEFAULT_USERS)),
          profiles: [
            { id: 'demo', name: 'ESTUDIANTE', explored: {}, reflections: {}, xp: 0, badges: [], favCalcs: [], favLibrary: [], seenNotifs: [], clockFormat: '24h', projects: [], rewardedClaims: {}, personalRecords: {} },
            { id: 'teacher', name: 'CRISTIAN MEDINA', explored: {}, reflections: {}, xp: 0, badges: [], favCalcs: [], favLibrary: [], seenNotifs: [], clockFormat: '24h', projects: [], rewardedClaims: {}, personalRecords: {} }
          ]
        };
        seededNow = true;
      }

      let matchedKey = rawUser;
      let userRec = state.users[rawUser];
      if (!userRec && !rawUser.includes('@') && state.users[`${rawUser}@electromax.com`]) {
        matchedKey = `${rawUser}@electromax.com`;
        userRec = state.users[matchedKey];
      }
      if (!userRec) {
        const found = Object.entries(state.users).find(
          ([_, rec]) => composeName(rec).toLowerCase() === rawUser || String(rec?.name || '').trim().toLowerCase() === rawUser
        );
        if (found) {
          matchedKey = found[0];
          userRec = found[1];
        }
      }

      if (!userRec) {
        recordFailedAttempt(rlKey);
        res.statusCode = 401;
        res.end(JSON.stringify({ ok: false, error: 'Credenciales incorrectas.' }));
        return;
      }

      if (userRec.active === false) {
        res.statusCode = 403;
        res.end(JSON.stringify({ ok: false, error: 'Esta cuenta fue desactivada temporalmente por el docente administrador.' }));
        return;
      }

      const hadLegacyPlain = typeof userRec.pass === 'string';
      if (!verifyPasswordServer(rawPass, userRec)) {
        recordFailedAttempt(rlKey);
        res.statusCode = 401;
        res.end(JSON.stringify({ ok: false, error: 'Credenciales incorrectas.' }));
        return;
      }

      clearAttempts(rlKey);

      if (seededNow) {
        const payloadJson = JSON.stringify(state);
        await sql`
          INSERT INTO electromax_state (id, data, schema_version, updated_at)
          VALUES ('main', ${payloadJson}::jsonb, 4, NOW())
          ON CONFLICT (id) DO NOTHING
        `;
      } else if (hadLegacyPlain) {
        const payloadJson = JSON.stringify(state);
        await sql`
          UPDATE electromax_state
          SET data = ${payloadJson}::jsonb, updated_at = NOW()
          WHERE id = 'main'
        `;
      }

      const fullName = composeName(userRec);
      const token = signSessionToken({ username: matchedKey, role: userRec.role || 'student', name: fullName });
      setSessionCookie(req, res, token);
      res.statusCode = 200;
      res.end(JSON.stringify({
        ok: true,
        user: { username: matchedKey, role: userRec.role || 'student', name: fullName },
        state
      }));
      return;
    }

    res.statusCode = 400;
    res.end(JSON.stringify({ ok: false, error: 'Acción de autenticación no válida.' }));
  } catch (err) {
    res.statusCode = err?.statusCode || 500;
    res.end(JSON.stringify({
      ok: false,
      error: err?.message || 'Error interno en autenticación'
    }));
  }
};
