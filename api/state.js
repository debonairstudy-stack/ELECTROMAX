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
    res.end(JSON.stringify({
      ok: false,
      configured: false,
      error: 'DATABASE_URL no configurada'
    }));
    return;
  }

  const session = getSessionFromReq(req);
  if (!session) {
    res.statusCode = 401;
    res.end(JSON.stringify({
      ok: false,
      error: 'Sesión no iniciada o expirada'
    }));
    return;
  }

  const sql = getSql();

  try {
    await ensureSchema(sql);

    if (req.method === 'GET') {
      const rows = await sql`
        SELECT data, schema_version, updated_at
        FROM electromax_state
        WHERE id = 'main'
        LIMIT 1
      `;
      const row = rows[0] || null;
      res.statusCode = 200;
      res.end(JSON.stringify({
        ok: true,
        state: row ? row.data : null,
        schemaVersion: row ? row.schema_version : null,
        updatedAt: row ? row.updated_at : null
      }));
      return;
    }

    if (req.method === 'PUT' || req.method === 'POST') {
      const body = await readJsonBody(req, 10 * 1024 * 1024);
      const state = body && body.state ? body.state : body;

      if (!state || typeof state !== 'object' || !Array.isArray(state.profiles) || !state.users) {
        res.statusCode = 400;
        res.end(JSON.stringify({ ok: false, error: 'Payload de estado inválido' }));
        return;
      }

      // Seguridad por rol y concurrencia en tiempo real:
      // Un estudiante no puede sobrescribir cuentas, configuración docente ni el progreso de otros estudiantes.
      if (session.role !== 'teacher') {
        const currentRows = await sql`
          SELECT data FROM electromax_state WHERE id = 'main' LIMIT 1
        `;
        const current = currentRows[0]?.data;
        if (current && typeof current === 'object') {
          const teacherOwnedKeys = [
            'users',
            'branding',
            'activitiesByCourse',
            'schedulesByCourse',
            'libraryItems',
            'externalLabs',
            'customModules',
            'questionBanks',
            'crosswordsByAct',
            'challengeConfig',
            'disabledChallenges',
            'glossaryTerms',
            'attendance'
          ];
          for (const k of teacherOwnedKeys) {
            if (current[k] !== undefined) state[k] = current[k];
          }

          // Conservar todos los perfiles existentes y actualizar únicamente el perfil del estudiante actual
          const userRec = current.users?.[session.username];
          const myProfileId = userRec?.profileId || state.active;
          if (Array.isArray(current.profiles)) {
            const incomingMine = Array.isArray(state.profiles)
              ? state.profiles.find((p) => p && p.id === myProfileId)
              : null;
            const mergedProfiles = current.profiles.map((p) =>
              p && p.id === myProfileId && incomingMine ? incomingMine : p
            );
            if (incomingMine && !mergedProfiles.some((p) => p && p.id === myProfileId)) {
              mergedProfiles.push(incomingMine);
            }
            state.profiles = mergedProfiles;
          }

          // Combinar entregas (submissionsByCourse) sin borrar las de otros estudiantes
          if (current.submissionsByCourse && typeof current.submissionsByCourse === 'object') {
            const mergedSubs = JSON.parse(JSON.stringify(current.submissionsByCourse));
            const incSubs = state.submissionsByCourse && typeof state.submissionsByCourse === 'object' ? state.submissionsByCourse : {};
            for (const [grp, actMap] of Object.entries(incSubs)) {
              if (!actMap || typeof actMap !== 'object') continue;
              mergedSubs[grp] = mergedSubs[grp] || {};
              for (const [actId, list] of Object.entries(actMap)) {
                if (!Array.isArray(list)) continue;
                const existingList = Array.isArray(mergedSubs[grp][actId]) ? mergedSubs[grp][actId] : [];
                const others = existingList.filter((s) => s && s.studentProfileId !== myProfileId);
                const mine = list.filter((s) => s && s.studentProfileId === myProfileId);
                mergedSubs[grp][actId] = [...others, ...mine];
              }
            }
            state.submissionsByCourse = mergedSubs;
          }
        }
      }

      // Nunca persistir contraseñas en texto plano en la base de datos
      if (state.users && typeof state.users === 'object') {
        for (const rec of Object.values(state.users)) {
          if (rec && typeof rec === 'object' && 'pass' in rec && rec.passHash) {
            delete rec.pass;
          }
        }
      }

      const schemaVersion = Number(state.schemaVersion) || 4;
      const payloadJson = JSON.stringify(state);
      const rows = await sql`
        INSERT INTO electromax_state (id, data, schema_version, updated_at)
        VALUES ('main', ${payloadJson}::jsonb, ${schemaVersion}, NOW())
        ON CONFLICT (id) DO UPDATE
          SET data = EXCLUDED.data,
              schema_version = EXCLUDED.schema_version,
              updated_at = NOW()
        RETURNING updated_at
      `;

      res.statusCode = 200;
      res.end(JSON.stringify({
        ok: true,
        updatedAt: rows[0]?.updated_at || new Date().toISOString()
      }));
      return;
    }

    res.statusCode = 405;
    res.end(JSON.stringify({ ok: false, error: 'Método no permitido' }));
  } catch (err) {
    res.statusCode = err?.statusCode || 500;
    res.end(JSON.stringify({
      ok: false,
      error: err?.message || 'Error interno al acceder a Neon'
    }));
  }
};
