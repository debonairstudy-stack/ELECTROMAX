const {
  getDatabaseUrl,
  getSql,
  ensureSchema,
  readJsonBody,
  getSessionFromReq
} = require('./_db');

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (!getDatabaseUrl()) {
    res.statusCode = 503;
    res.end(JSON.stringify({ ok: false, configured: false, error: 'DATABASE_URL no configurada' }));
    return;
  }

  const session = getSessionFromReq(req);
  if (!session) {
    res.statusCode = 401;
    res.end(JSON.stringify({ ok: false, error: 'Sesión no iniciada o expirada' }));
    return;
  }

  let idParam = '';
  try {
    const u = new URL(req.url || '/', 'http://localhost');
    idParam = (u.searchParams.get('id') || '').trim();
  } catch {
    idParam = '';
  }

  const sql = getSql();

  try {
    await ensureSchema(sql);

    if (req.method === 'GET') {
      if (idParam) {
        const rows = await sql`
          SELECT id, meta, data_base64, mime_type, size_bytes, created_at
          FROM electromax_media
          WHERE id = ${idParam}
          LIMIT 1
        `;
        const row = rows[0];
        if (!row) {
          res.statusCode = 404;
          res.end(JSON.stringify({ ok: false, error: 'Archivo no encontrado' }));
          return;
        }
        res.statusCode = 200;
        res.end(JSON.stringify({
          ok: true,
          item: {
            ...(row.meta || {}),
            id: row.id,
            mime: row.mime_type || row.meta?.mime || 'application/octet-stream',
            size: Number(row.size_bytes) || Number(row.meta?.size) || 0,
            createdAt: row.created_at || row.meta?.createdAt || null,
            dataBase64: row.data_base64 || null
          }
        }));
        return;
      }

      const rows = await sql`
        SELECT id, meta, mime_type, size_bytes, created_at
        FROM electromax_media
        ORDER BY created_at DESC
      `;
      const items = rows.map((row) => ({
        ...(row.meta || {}),
        id: row.id,
        mime: row.mime_type || row.meta?.mime || 'application/octet-stream',
        size: Number(row.size_bytes) || Number(row.meta?.size) || 0,
        createdAt: row.created_at || row.meta?.createdAt || null,
        storageDriver: 'neon'
      }));
      res.statusCode = 200;
      res.end(JSON.stringify({ ok: true, items }));
      return;
    }

    if (req.method === 'PUT' || req.method === 'POST') {
      const body = await readJsonBody(req, 6 * 1024 * 1024);
      const id = String(body?.id || '').trim();
      if (!id) {
        res.statusCode = 400;
        res.end(JSON.stringify({ ok: false, error: 'ID de archivo inválido' }));
        return;
      }

      const meta = (body?.meta && typeof body.meta === 'object') ? body.meta : {};
      const mimeType = String(body?.mimeType || meta.mime || 'application/octet-stream');
      const sizeBytes = Number(body?.sizeBytes) || Number(meta.size) || 0;
      const dataBase64 = typeof body?.dataBase64 === 'string' ? body.dataBase64 : null;
      const metaJson = JSON.stringify({
        ...meta,
        uploadedBy: meta.uploadedBy || session.username,
        uploadedByName: meta.uploadedByName || session.name || session.username
      });

      if (dataBase64 !== null) {
        await sql`
          INSERT INTO electromax_media (id, meta, data_base64, mime_type, size_bytes, created_at)
          VALUES (${id}, ${metaJson}::jsonb, ${dataBase64}, ${mimeType}, ${sizeBytes}, NOW())
          ON CONFLICT (id) DO UPDATE
            SET meta = EXCLUDED.meta,
                data_base64 = COALESCE(EXCLUDED.data_base64, electromax_media.data_base64),
                mime_type = EXCLUDED.mime_type,
                size_bytes = EXCLUDED.size_bytes
        `;
      } else {
        await sql`
          UPDATE electromax_media
          SET meta = ${metaJson}::jsonb
          WHERE id = ${id}
        `;
      }

      res.statusCode = 200;
      res.end(JSON.stringify({ ok: true, id }));
      return;
    }

    if (req.method === 'DELETE') {
      if (!idParam) {
        res.statusCode = 400;
        res.end(JSON.stringify({ ok: false, error: 'Falta id para eliminar' }));
        return;
      }
      if (session.role !== 'teacher') {
        const rows = await sql`SELECT meta FROM electromax_media WHERE id = ${idParam} LIMIT 1`;
        const owner = rows[0]?.meta?.uploadedBy;
        if (owner && owner !== session.username) {
          res.statusCode = 403;
          res.end(JSON.stringify({ ok: false, error: 'No tienes permiso para eliminar este archivo' }));
          return;
        }
      }
      await sql`DELETE FROM electromax_media WHERE id = ${idParam}`;
      res.statusCode = 200;
      res.end(JSON.stringify({ ok: true }));
      return;
    }

    res.statusCode = 405;
    res.end(JSON.stringify({ ok: false, error: 'Método no permitido' }));
  } catch (err) {
    res.statusCode = err?.statusCode || 500;
    res.end(JSON.stringify({
      ok: false,
      error: err?.message || 'Error al acceder a archivos en Neon'
    }));
  }
};
