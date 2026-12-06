const http = require('http');
const fs = require('fs');
const path = require('path');

// Carga automática de .env si existe (sin dependencias externas)
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

const healthHandler = require('./api/health');
const stateHandler = require('./api/state');
const authHandler = require('./api/auth');
const mediaHandler = require('./api/media');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};

const ROOT_DIR = __dirname;
const PORT = Number(process.env.PORT) || 3000;

const PUBLIC_FILES = new Set(['index.html', 'styles.css', 'script.js', 'manifest.json', 'sw.js']);
const PUBLIC_DIRS = ['js/', 'img/'];

function setSecurityHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('X-XSS-Protection', '0');
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob:; media-src 'self' data: blob:; frame-src 'self' blob: data: https:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'"
  );
}

function isAllowedPublicPath(relPath) {
  const normalized = relPath.replace(/\\/g, '/');
  if (!normalized || normalized.startsWith('.') || normalized.includes('/.')) return false;
  if (PUBLIC_FILES.has(normalized)) return true;
  return PUBLIC_DIRS.some((dir) => normalized.startsWith(dir));
}

function serveStatic(req, res, pathname) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.statusCode = 405;
    res.end('Método no permitido');
    return;
  }

  let decodedPath = pathname;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    res.statusCode = 400;
    res.end('Ruta inválida');
    return;
  }

  const relPath = decodedPath === '/' ? 'index.html' : decodedPath.replace(/^\/+/, '');
  if (!isAllowedPublicPath(relPath)) {
    res.statusCode = 404;
    res.end('No encontrado');
    return;
  }

  const resolved = path.resolve(ROOT_DIR, relPath);
  if (resolved !== ROOT_DIR && !resolved.startsWith(ROOT_DIR + path.sep)) {
    res.statusCode = 403;
    res.end('Acceso denegado');
    return;
  }

  fs.stat(resolved, (err, stat) => {
    if (err || !stat.isFile()) {
      res.statusCode = 404;
      res.end('No encontrado');
      return;
    }
    const ext = path.extname(resolved).toLowerCase();
    res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
    if (req.method === 'HEAD') {
      res.statusCode = 200;
      res.end();
      return;
    }
    fs.createReadStream(resolved).pipe(res);
  });
}

const server = http.createServer(async (req, res) => {
  setSecurityHeaders(res);

  let pathname = '/';
  try {
    const urlObj = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    pathname = urlObj.pathname;
  } catch {
    res.statusCode = 400;
    res.end('Solicitud inválida');
    return;
  }

  try {
    if (pathname === '/api/health') {
      await healthHandler(req, res);
      return;
    }
    if (pathname === '/api/auth') {
      await authHandler(req, res);
      return;
    }
    if (pathname === '/api/state') {
      await stateHandler(req, res);
      return;
    }
    if (pathname === '/api/media') {
      await mediaHandler(req, res);
      return;
    }

    serveStatic(req, res, pathname);
  } catch {
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
    }
    res.end(JSON.stringify({ ok: false, error: 'Error interno del servidor' }));
  }
});

server.listen(PORT, () => {
  const hasDb = Boolean(process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.NEON_DATABASE_URL);
  console.log(`ElectroMax escuchando en http://localhost:${PORT} (Neon: ${hasDb ? 'conectado' : 'solo modo local'})`);
});
