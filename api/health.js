const { getDatabaseUrl, getSql, ensureSchema, hasConfiguredUsers } = require('./_db');

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  const sql = getSql();
  if (!sql) {
    res.statusCode = 200;
    res.end(JSON.stringify({ ok: false, configured: false, mode: 'local-fallback' }));
    return;
  }

  let safeHost = null;
  try {
    safeHost = new URL(getDatabaseUrl()).hostname;
  } catch {
    safeHost = 'invalid-url';
  }

  try {
    await ensureSchema(sql);
    const rows = await sql`
      SELECT NOW() AS now,
             (SELECT data->'users' FROM electromax_state WHERE id = 'main' LIMIT 1) AS users
    `;
    const initialized = hasConfiguredUsers({ users: rows[0]?.users || null });
    res.statusCode = 200;
    res.end(JSON.stringify({
      ok: true,
      configured: true,
      database: 'neon',
      initialized,
      now: rows[0]?.now || null
    }));
  } catch (err) {
    res.statusCode = 500;
    res.end(JSON.stringify({
      ok: false,
      configured: true,
      host: safeHost,
      error: err?.message || 'Error al conectar con Neon',
      cause: err?.cause?.code || err?.cause?.message || null
    }));
  }
};
