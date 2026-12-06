// ==============================================================================
// ELECTROMAX — PRODUCCIONES ESTUDIANTILES (M:N) Y ETIQUETADO GRUPAL
// ==============================================================================

const PRODUCTION_STATUS_META = {
  sin_entrega: { label: 'Sin entrega', cls: 'lock' },
  entregado: { label: 'Entregado', cls: 'now' },
  revisado: { label: 'Revisado', cls: 'ok' },
  complementacion: { label: 'Requiere complementación', cls: 'soon' }
};

const MODALITY_MODE_LABELS = {
  both: 'Individual o grupal',
  individual: 'Solo individual',
  grupal: 'Solo grupal'
};

let prodAdminState = {
  mode: 'activity', // 'activity' | 'student'
  course: '',
  parallel: '',
  activityId: '',
  studentProfileId: ''
};

let prodFormState = {
  editingProdId: '',
  modality: 'individual',
  selectedMemberIds: [],
  memberSearch: '',
  keepFileIds: null
};

// ---------------- Normalización y migración no destructiva ----------------
function ensureProductionTables(dbObj = db) {
  if (!dbObj || typeof dbObj !== 'object') return;
  if (!Array.isArray(dbObj.productions)) dbObj.productions = [];
  if (!Array.isArray(dbObj.productionMembers)) dbObj.productionMembers = [];
  if (!Array.isArray(dbObj.productionFiles)) dbObj.productionFiles = [];
  if (!Array.isArray(dbObj.productionAudit)) dbObj.productionAudit = [];
  if (!Array.isArray(dbObj.wrongTagReports)) dbObj.wrongTagReports = [];
}

function normalizeProductionStatus(rawStatus) {
  const s = String(rawStatus || '').toLowerCase().trim();
  if (s === 'revisado' || s === 'autorizado') return 'revisado';
  if (s === 'complementacion' || s.includes('complement')) return 'complementacion';
  if (s === 'entregado' || s === 'enviado' || s === 'en desarrollo') return 'entregado';
  return 'entregado';
}

function migrateLegacyProductions(dbObj = db) {
  ensureProductionTables(dbObj);
  if (!Array.isArray(dbObj.profiles)) return;
  const existingKeys = new Set(dbObj.productions.map(x => x.legacyKey).filter(Boolean));
  dbObj.profiles.forEach(pr => {
    const uEntry = Object.values(dbObj.users || {}).find(u => u.profileId === pr.id);
    const defCourse = uEntry?.course || '6to';
    const defParallel = uEntry?.parallel || 'A';
    (pr.projects || []).forEach((pj, idx) => {
      const legacyKey = `${pr.id}:${idx}:${pj.date || pj.title || idx}`;
      if (existingKeys.has(legacyKey)) return;
      const prodId = makeUniqueId('prod');
      const pc = pj.course || defCourse;
      const pp = pj.parallel || defParallel;
      const acts = dbObj.activitiesByCourse?.[pc] || [];
      const actObj = acts.find(a => a.id === pj.activityId) || acts[Number(pj.activity) || 0];
      const actId = pj.activityId || actObj?.id || `${pc}-a${Number(pj.activity || 0) + 1}`;
      const actIdx = actObj ? acts.findIndex(a => a.id === actObj.id) : Math.max(0, Number(pj.activity) || 0);
      dbObj.productions.push({
        id: prodId,
        legacyKey,
        title: pj.title || 'Producción estudiantil',
        activity: actIdx,
        activityId: actId,
        submissionId: pj.submissionId || '',
        course: pc,
        parallel: pp,
        modality: 'individual',
        ownerProfileId: pr.id,
        extraAuthorsText: pj.authors || '',
        desc: pj.desc || '',
        materials: pj.materials || '',
        schematic: pj.schematic || '',
        process: pj.process || '',
        results: pj.results || '',
        conclusions: pj.conclusions || '',
        videoUrl: pj.videoUrl || '',
        image: pj.image || '',
        feedback: pj.feedback || '',
        status: normalizeProductionStatus(pj.status),
        pubStatus: pj.pubStatus === 'autorizado' ? 'autorizado' : 'privado',
        createdAt: pj.date || new Date().toISOString(),
        updatedAt: pj.date || new Date().toISOString()
      });
      dbObj.productionMembers.push({
        id: makeUniqueId('pm'),
        productionId: prodId,
        studentProfileId: pr.id,
        roleInGroup: 'responsable',
        addedBy: pr.id,
        addedAt: pj.date || new Date().toISOString()
      });
      if (pj.docMediaId) {
        dbObj.productionFiles.push({
          id: makeUniqueId('pf'),
          productionId: prodId,
          mediaId: pj.docMediaId,
          name: pj.docName || 'Documento adjunto',
          kind: 'file',
          size: 0,
          mime: '',
          createdAt: pj.date || new Date().toISOString()
        });
      }
      existingKeys.add(legacyKey);
    });
  });
}

// ---------------- Consultas relacionales M:N ----------------
function findUserEntryByProfileId(profileId) {
  if (!db?.users || !profileId) return null;
  const hit = Object.entries(db.users).find(([_, u]) => u.profileId === profileId);
  return hit ? { username: hit[0], user: hit[1] } : null;
}

function getProductionById(prodId) {
  ensureProductionTables();
  return db.productions.find(x => x.id === prodId) || null;
}

function getProductionMembers(prodId) {
  ensureProductionTables();
  const rows = db.productionMembers.filter(m => m.productionId === prodId);
  return rows.map(m => {
    const entry = findUserEntryByProfileId(m.studentProfileId);
    const prof = db.profiles.find(p => p.id === m.studentProfileId);
    const fullName = entry ? getUserFullName(entry.user) : (prof?.name || 'Estudiante');
    return {
      ...m,
      username: entry?.username || '',
      fullName,
      course: entry?.user?.course || '',
      parallel: entry?.user?.parallel || '',
      active: entry ? entry.user.active !== false : true,
      sortKey: entry ? getUserSurnameSortKey(entry.user) : fullName.toLowerCase()
    };
  }).sort((a, b) => {
    if (a.roleInGroup === 'responsable' && b.roleInGroup !== 'responsable') return -1;
    if (b.roleInGroup === 'responsable' && a.roleInGroup !== 'responsable') return 1;
    return a.sortKey.localeCompare(b.sortKey, 'es');
  });
}

function getProductionFiles(prodId) {
  ensureProductionTables();
  return db.productionFiles.filter(f => f.productionId === prodId);
}

function getStudentProductions(profileId) {
  ensureProductionTables();
  if (!profileId) return [];
  const prodIds = new Set(
    db.productionMembers
      .filter(m => m.studentProfileId === profileId)
      .map(m => m.productionId)
  );
  return db.productions
    .filter(pr => prodIds.has(pr.id))
    .sort((a, b) => new Date(b.updatedAt || b.createdAt || 0) - new Date(a.updatedAt || a.createdAt || 0));
}

function getStudentProductionsForActivity(profileId, actId, courseKey) {
  return getStudentProductions(profileId).filter(pr => {
    const actMatch = pr.activityId === actId;
    const crsMatch = !courseKey || pr.course === courseKey;
    return actMatch && crsMatch;
  });
}

function isStudentAlreadyInSubmission(studentProfileId, course, parallel, actId, subId = '', excludeProdId = '') {
  ensureProductionTables();
  const memberships = db.productionMembers.filter(m => m.studentProfileId === studentProfileId);
  for (const m of memberships) {
    if (excludeProdId && m.productionId === excludeProdId) continue;
    const pr = db.productions.find(x => x.id === m.productionId);
    if (!pr) continue;
    if (pr.course !== course || pr.parallel !== parallel || pr.activityId !== actId) continue;
    if (subId && pr.submissionId && pr.submissionId !== subId) continue;
    return pr;
  }
  return null;
}

function getEligibleClassmates(ownerProfileId, course, parallel, selectedSet = new Set()) {
  const list = getStudentsByGroup(course, parallel, true);
  return list
    .filter(([_, u]) => u.role === 'student' && u.active !== false && u.profileId !== ownerProfileId && !selectedSet.has(u.profileId))
    .map(([username, u]) => ({
      username,
      profileId: u.profileId,
      fullName: getUserFullName(u),
      course: u.course,
      parallel: u.parallel
    }));
}

function validateMemberTagging({ ownerProfileId, candidateProfileId, course, parallel, actId, subId, currentSelectedIds, maxMembers = 0, excludeProdId = '' }) {
  if (!candidateProfileId) return { ok: false, error: 'Estudiante no válido.' };
  if (candidateProfileId === ownerProfileId) return { ok: false, error: 'El responsable ya está incluido automáticamente.' };
  if (currentSelectedIds.includes(candidateProfileId)) return { ok: false, error: 'Este estudiante ya fue etiquetado en el grupo.' };
  const entry = findUserEntryByProfileId(candidateProfileId);
  if (!entry) return { ok: false, error: 'Cuenta de estudiante no encontrada.' };
  if (entry.user.role !== 'student') return { ok: false, error: 'Solo se pueden etiquetar cuentas de estudiantes.' };
  if (entry.user.active === false) return { ok: false, error: 'No se puede etiquetar una cuenta inactiva.' };
  if (entry.user.course !== course || entry.user.parallel !== parallel) {
    return { ok: false, error: 'Solo puedes etiquetar compañeros de tu mismo curso y paralelo.' };
  }
  const totalWithNew = 1 + currentSelectedIds.length + 1; // owner + current + new
  if (maxMembers > 0 && totalWithNew > maxMembers) {
    return { ok: false, error: `Límite máximo alcanzado (${maxMembers} integrantes por grupo).` };
  }
  const conflict = isStudentAlreadyInSubmission(candidateProfileId, course, parallel, actId, subId, excludeProdId);
  if (conflict) {
    return { ok: false, error: `${getUserFullName(entry.user)} ya figura en otra entrega ("${conflict.title}") para esta solicitud.` };
  }
  return { ok: true };
}

function countProductionAttachments(prod) {
  const files = getProductionFiles(prod.id);
  let n = files.length;
  if (prod.image) n += 1;
  if (prod.videoUrl && isSafeHttpUrl(prod.videoUrl)) n += 1;
  return n;
}

function formatProdDate(iso) {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString('es-BO', { dateStyle: 'short', timeStyle: 'short' });
  } catch {
    return String(iso).slice(0, 16);
  }
}

// ---------------- Inicialización del estado del formulario ----------------
function initProductionFormState(editProdId = '', selReq = null) {
  const existing = editProdId ? getProductionById(editProdId) : null;
  if (existing) {
    const members = getProductionMembers(existing.id)
      .filter(m => m.studentProfileId !== existing.ownerProfileId)
      .map(m => m.studentProfileId);
    prodFormState = {
      editingProdId: existing.id,
      modality: existing.modality === 'grupal' ? 'grupal' : 'individual',
      selectedMemberIds: members,
      memberSearch: '',
      keepFileIds: getProductionFiles(existing.id).map(f => f.id)
    };
  } else {
    const defMod = selReq?.modalityMode === 'grupal' ? 'grupal' : 'individual';
    prodFormState = {
      editingProdId: '',
      modality: defMod,
      selectedMemberIds: [],
      memberSearch: '',
      keepFileIds: []
    };
  }
}

// ---------------- Formulario de envío individual / grupal ----------------
function renderProductionFormHTML(i = -1, editProdId = '') {
  const cDef = getActiveCourse();
  const pDef = getActiveParallel();
  const isTeacher = isTeacherUI();
  const p = profile();
  const existing = editProdId ? getProductionById(editProdId) : null;
  const targetActId = existing?.activityId || A[i]?.id || '';
  const defaultIdx = targetActId ? Math.max(0, A.findIndex(x => x.id === targetActId)) : Math.max(0, i);
  const actObj = A[defaultIdx] || A[0];
  const reqs = actObj ? getActivitySubmissions(actObj.id, cDef, pDef) : [];
  const selReq = reqs.find(r => r.id === (existing?.submissionId || activeSubmissionReqId)) || reqs[0];
  const canAnyUpload = isTeacher || Boolean(selReq && evaluateSubmissionStatus(selReq).canUpload) || A.some(a => getActivitySubmissions(a.id, cDef, pDef).some(r => evaluateSubmissionStatus(r).canUpload));

  const modalityMode = selReq?.modalityMode || 'both';
  const maxMembers = Number(selReq?.maxMembers || 0);
  if (modalityMode === 'individual') prodFormState.modality = 'individual';
  else if (modalityMode === 'grupal') prodFormState.modality = 'grupal';
  const isGrupal = prodFormState.modality === 'grupal';

  const ownerProfileId = existing?.ownerProfileId || p.id;
  const ownerName = getUserFullNameByProfileId(ownerProfileId) || p.name;
  const selectedIds = Array.isArray(prodFormState.selectedMemberIds) ? prodFormState.selectedMemberIds : [];
  const selectedSet = new Set(selectedIds);
  const totalMembers = isGrupal ? (1 + selectedIds.length) : 1;

  // Compañeros elegibles del MISMO curso y paralelo
  const classmates = getEligibleClassmates(ownerProfileId, cDef, pDef, selectedSet);
  const mq = (prodFormState.memberSearch || '').trim().toLowerCase();
  const filteredClassmates = classmates.filter(c =>
    !mq || c.fullName.toLowerCase().includes(mq) || c.username.toLowerCase().includes(mq)
  );

  const existingFiles = existing ? getProductionFiles(existing.id) : [];
  const keptFileSet = new Set(Array.isArray(prodFormState.keepFileIds) ? prodFormState.keepFileIds : existingFiles.map(f => f.id));

  const groupSectionHtml = isGrupal ? `<div class="subpanel" style="margin:12px 0;border-color:var(--cyan);">
    <div class="spread" style="gap:8px;flex-wrap:wrap;margin-bottom:8px;">
      <div>
        <div class="eyebrow">Trabajo grupal · ${esc(COURSES[cDef]?.short || cDef)} “${esc(pDef)}”</div>
        <h3 style="margin:0;">Agregar integrantes / Etiquetar compañeros</h3>
      </div>
      <span class="pill">Integrantes: ${totalMembers}${maxMembers > 0 ? ' / ' + maxMembers : ''}</span>
    </div>
    <div class="member-chip-list" style="margin-bottom:10px;">
      <span class="member-chip is-owner">★ ${esc(ownerName)} <small>(Responsable)</small></span>
      ${selectedIds.map(pid => {
        const nm = getUserFullNameByProfileId(pid);
        return `<span class="member-chip">${esc(nm)} <button type="button" data-act="prodtagrem:${esc(pid)}" aria-label="Quitar a ${esc(nm)}" title="Quitar integrante">×</button></span>`;
      }).join('')}
    </div>
    <div class="field" style="margin-bottom:8px;">
      <label for="tagMemberSearch">Buscar compañeros activos de ${esc(COURSES[cDef]?.label || cDef)} Paralelo “${esc(pDef)}”</label>
      <input id="tagMemberSearch" type="search" value="${esc(prodFormState.memberSearch || '')}" placeholder="Escribe nombre, apellidos o usuario..." autocomplete="off">
    </div>
    <div class="stack" style="gap:6px;max-height:190px;overflow:auto;">
      ${filteredClassmates.length ? filteredClassmates.map(c => {
        const conflict = isStudentAlreadyInSubmission(c.profileId, cDef, pDef, actObj?.id || '', selReq?.id || '', existing?.id || '');
        const limitHit = maxMembers > 0 && totalMembers >= maxMembers;
        return `<div class="spread" style="padding:7px 10px;border:1px solid var(--line);border-radius:8px;gap:8px;">
          <div>
            <strong>${esc(c.fullName)}</strong> <small class="muted">@${esc(c.username)}</small>
            ${conflict ? `<br><small style="color:var(--amber);">Ya registrado en "${esc(conflict.title)}"</small>` : ''}
          </div>
          ${conflict || limitHit
            ? `<button type="button" class="btn secondary" disabled style="padding:5px 10px;font-size:12px;">${conflict ? 'En otro grupo' : 'Límite lleno'}</button>`
            : `<button type="button" class="btn secondary" style="padding:5px 10px;font-size:12px;" data-act="prodtagadd:${esc(c.profileId)}">+ Etiquetar</button>`}
        </div>`;
      }).join('') : `<small class="muted">${classmates.length ? 'Sin coincidencias en tu paralelo.' : 'No hay otros estudiantes activos disponibles en este paralelo para etiquetar.'}</small>`}
    </div>
    <div class="note" style="margin-top:10px;margin-bottom:0;font-size:12.5px;">
      <strong>Registro compartido sin duplicación:</strong> Esta producción y sus archivos se guardan una sola vez y quedarán visibles automáticamente para todos los integrantes etiquetados y para el docente.
    </div>
  </div>` : '';

  return `<div class="spread" style="margin-bottom:10px;flex-wrap:wrap;gap:8px;">
    <h2 style="margin:0;">${existing ? 'Modificar mi producción enviada' : 'Mi producción · Enviar tarea o experiencia'}</h2>
    ${btn('← Volver a actividades', 'nav:class', 'secondary')}
  </div>
  <p>${esc(selReq?.instructions || 'Documenta tu trabajo individual o grupal con fotografías, esquemas, documentos PDF o videos. Se almacena localmente sin calificación.')}</p>
  ${!canAnyUpload ? '<div class="note warn" style="margin-bottom:14px;">El docente aún no habilitó fechas vigentes para entregar producciones en ' + esc(COURSES[cDef]?.label || cDef) + ' “' + esc(pDef) + '”.</div>' : ''}
  <form id="projectform" data-editprod="${esc(existing?.id || '')}" data-subid="${esc(selReq?.id || '')}">
    <div class="grid g2">
      <div class="field"><label for="ptitle">Título de la producción *</label><input id="ptitle" required maxlength="120" value="${esc(existing?.title || '')}" placeholder="Ej. Iluminación conmutada de escalera"></div>
      <div class="field"><label for="pactivity">Actividad relacionada</label><select id="pactivity" ${existing ? 'disabled' : ''}>${A.map((a, j) => {
        const reqList = getActivitySubmissions(a.id, cDef, pDef);
        const allow = isTeacher || reqList.some(r => evaluateSubmissionStatus(r).canUpload);
        return `<option value="${esc(a.id)}" ${j === defaultIdx ? 'selected' : ''} ${allow ? '' : 'disabled'}>Actividad ${String(j + 1).padStart(2, '0')} · ${esc(a.t)}</option>`;
      }).join('')}</select></div>
    </div>

    <div class="grid g2">
      <div class="field">
        <label>Modalidad de entrega ${modalityMode !== 'both' ? '(' + esc(MODALITY_MODE_LABELS[modalityMode]) + ')' : ''}</label>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn ${!isGrupal ? 'primary' : 'secondary'}" data-act="prodmodality:individual" ${modalityMode === 'grupal' ? 'disabled' : ''}>Individual</button>
          <button type="button" class="btn ${isGrupal ? 'primary' : 'secondary'}" data-act="prodmodality:grupal" ${modalityMode === 'individual' ? 'disabled' : ''}>Grupal</button>
        </div>
      </div>
      <div class="field"><label>Curso y paralelo</label><input value="${esc(COURSES[cDef]?.label || cDef)} · Paralelo “${esc(pDef)}”" disabled style="opacity:.8"></div>
    </div>

    ${groupSectionHtml}

    <div class="field"><label for="pdesc">Descripción y necesidad que aborda *</label><textarea id="pdesc" required maxlength="2000" placeholder="¿Qué circuito, experiencia o problema técnico documenta esta producción?">${esc(existing?.desc || '')}</textarea></div>
    <div class="grid g2">
      <div class="field"><label for="pmaterials">Materiales utilizados</label><textarea id="pmaterials" maxlength="1500" placeholder="Conductores, interruptores, protecciones, sensores...">${esc(existing?.materials || '')}</textarea></div>
      <div class="field"><label for="pschematic">Esquema eléctrico / diagrama (descripción o enlace https://)</label><textarea id="pschematic" maxlength="1500" placeholder="Describe conexiones entre fase, neutro, PE o pega enlace seguro">${esc(existing?.schematic || '')}</textarea></div>
    </div>
    <div class="field"><label for="pprocess">Procedimiento de montaje y pruebas</label><textarea id="pprocess" maxlength="2500" placeholder="Pasos realizados en simulación o práctica supervisada">${esc(existing?.process || '')}</textarea></div>
    <div class="grid g2">
      <div class="field"><label for="presults">Resultados observados</label><textarea id="presults" maxlength="2000" placeholder="Mediciones y comportamiento del circuito">${esc(existing?.results || '')}</textarea></div>
      <div class="field"><label for="pconclusions">Conclusiones técnicas</label><textarea id="pconclusions" maxlength="2000" placeholder="Dificultades superadas y aprendizajes clave">${esc(existing?.conclusions || '')}</textarea></div>
    </div>

    <div class="subpanel" style="margin-bottom:14px;">
      <div class="eyebrow">Evidencias adjuntas (almacenamiento único en IndexedDB)</div>
      <div class="grid g2" style="margin-top:8px;">
        <div class="field">
          <label for="pevidfiles">Subir evidencias (fotos, PDF, videos, documentos — selección múltiple)</label>
          <input type="file" id="pevidfiles" multiple accept=".jpg,.jpeg,.png,.webp,.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.csv,.txt,.ino,.zip,.mp4,.webm,.mp3,.wav">
          <small class="muted">Puedes adjuntar varias fotos o archivos en un solo envío.</small>
        </div>
        <div class="field">
          <label for="pvideo">Enlace externo o video (https:// opcional)</label>
          <input id="pvideo" maxlength="400" value="${esc(existing?.videoUrl || '')}" placeholder="https://...">
        </div>
      </div>
      ${existingFiles.length ? `<div style="margin-top:8px;">
        <small class="muted" style="font-weight:700;display:block;margin-bottom:6px;">Archivos actuales de esta producción (${existingFiles.filter(f => keptFileSet.has(f.id)).length}):</small>
        <div class="stack" style="gap:6px;">
          ${existingFiles.map(f => {
            const kept = keptFileSet.has(f.id);
            return `<div class="spread" style="padding:6px 10px;border:1px solid var(--line);border-radius:8px;opacity:${kept ? 1 : .45};">
              <span>📎 ${esc(f.name)} ${f.size ? '(' + formatFileSize(f.size) + ')' : ''}</span>
              ${btn(kept ? 'Quitar' : 'Conservar', 'prodtogglefile:' + f.id, 'secondary', 'style="padding:4px 8px;font-size:12px;"')}
            </div>`;
          }).join('')}
        </div>
      </div>` : ''}
    </div>

    <div class="actions">
      <button class="btn primary" type="submit" ${canAnyUpload ? '' : 'disabled'}>${icon('upload', 17)} ${existing ? 'Guardar cambios de producción' : (canAnyUpload ? 'Guardar y enviar producción' : 'Entrega cerrada')}</button>
      ${btn('Cancelar', 'nav:projects', 'secondary')}
    </div>
  </form>`;
}

// ---------------- Tarjeta y vista estudiantil: Mis producciones ----------------
function renderEvidencesPreviewHTML(prod) {
  const files = getProductionFiles(prod.id);
  const parts = [];

  if (prod.image) {
    parts.push(`<div style="display:inline-flex;flex-direction:column;gap:4px;">
      <img src="${esc(prod.image)}" alt="Evidencia fotográfica de ${esc(prod.title)}" data-act="zoomimg:${esc(prod.image)}:${esc(prod.title)}" style="width:120px;height:84px;object-fit:cover;border-radius:8px;border:1px solid var(--line);cursor:zoom-in;">
    </div>`);
  }

  const fileRows = files.map(f => {
    const rec = typeof mediaUiState !== 'undefined' ? mediaUiState.records.find(m => m.id === f.mediaId) : null;
    const url = rec && typeof ElectroMediaDB !== 'undefined' ? ElectroMediaDB.getCachedUrl(rec) : '';
    const kind = rec?.kind || f.kind || 'file';
    if (kind === 'image' && url) {
      return `<div class="subpanel" style="padding:8px;display:flex;flex-direction:column;gap:6px;">
        <img src="${esc(url)}" alt="${esc(f.name)}" data-act="zoomimg:${esc(url)}:${esc(f.name)}" style="width:100%;max-height:170px;object-fit:contain;border-radius:8px;cursor:zoom-in;background:var(--bg2);">
        <div class="spread" style="gap:6px;flex-wrap:wrap;">
          <small class="muted">${esc(f.name)}${f.size ? ' · ' + formatFileSize(f.size) : ''}</small>
          <div style="display:flex;gap:6px;">
            ${btn('Ampliar', `zoomimg:${esc(url)}:${esc(f.name)}`, 'secondary', 'style="padding:4px 8px;font-size:12px;"')}
            ${btn('Descargar', 'mediadownload:' + f.mediaId, 'secondary', 'style="padding:4px 8px;font-size:12px;"')}
          </div>
        </div>
      </div>`;
    }
    if (kind === 'video' && url) {
      return `<div class="subpanel" style="padding:8px;display:flex;flex-direction:column;gap:6px;">
        <video controls src="${esc(url)}" style="width:100%;max-height:220px;border-radius:8px;background:#000;"></video>
        <div class="spread" style="gap:6px;flex-wrap:wrap;">
          <small class="muted">🎬 ${esc(f.name)}${f.size ? ' · ' + formatFileSize(f.size) : ''}</small>
          ${btn('Descargar', 'mediadownload:' + f.mediaId, 'secondary', 'style="padding:4px 8px;font-size:12px;"')}
        </div>
      </div>`;
    }
    return `<div class="spread" style="padding:8px 10px;border:1px solid var(--line);border-radius:8px;gap:8px;flex-wrap:wrap;">
      <div>
        <strong>${kind === 'pdf' ? '📄' : '📎'} ${esc(f.name)}</strong>
        ${f.size ? `<small class="muted"> · ${formatFileSize(f.size)}</small>` : ''}
      </div>
      <div style="display:flex;gap:6px;">
        ${btn(kind === 'pdf' ? 'Ver PDF' : 'Visualizar', 'mediapreview:' + f.mediaId, 'secondary', 'style="padding:4px 8px;font-size:12px;"')}
        ${btn('Descargar', 'mediadownload:' + f.mediaId, 'secondary', 'style="padding:4px 8px;font-size:12px;"')}
      </div>
    </div>`;
  }).join('');

  return `<div class="stack" style="gap:8px;margin-top:8px;">
    ${parts.length ? `<div style="display:flex;gap:8px;flex-wrap:wrap;">${parts.join('')}</div>` : ''}
    ${fileRows}
    ${prod.videoUrl && isSafeHttpUrl(prod.videoUrl) ? `<p style="margin:0;"><a class="btn secondary" href="${esc(prod.videoUrl)}" target="_blank" rel="noopener noreferrer">Abrir enlace / video externo ↗</a></p>` : ''}
    ${!parts.length && !files.length && !(prod.videoUrl && isSafeHttpUrl(prod.videoUrl)) ? '<small class="muted">Sin archivos adjuntos.</small>' : ''}
  </div>`;
}

function renderProductionCard(prod, viewerProfileId, isTeacher = false) {
  const members = getProductionMembers(prod.id);
  const files = getProductionFiles(prod.id);
  const isPub = prod.pubStatus === 'autorizado';
  const stMeta = PRODUCTION_STATUS_META[normalizeProductionStatus(prod.status)] || PRODUCTION_STATUS_META.entregado;
  const actList = getCourseActivities(prod.course || '6to', true);
  const foundIdx = prod.activityId ? actList.findIndex(x => x.id === prod.activityId) : -1;
  const displayIdx = foundIdx >= 0 ? foundIdx : Math.max(0, Number(prod.activity) || 0);
  const actObj = actList[displayIdx];
  const actTitle = actObj?.t || `Actividad ${displayIdx + 1}`;
  const isOwner = prod.ownerProfileId === viewerProfileId;
  const isMember = members.some(m => m.studentProfileId === viewerProfileId);
  const ownerRec = members.find(m => m.studentProfileId === prod.ownerProfileId);
  const ownerName = ownerRec?.fullName || getUserFullNameByProfileId(prod.ownerProfileId) || 'Estudiante';

  // Primera foto disponible como portada de tarjeta
  let thumbUrl = prod.image || '';
  if (!thumbUrl) {
    const firstImg = files.find(f => {
      const mRec = typeof mediaUiState !== 'undefined' ? mediaUiState.records.find(m => m.id === f.mediaId) : null;
      return (mRec?.kind || f.kind) === 'image';
    });
    if (firstImg && typeof mediaUiState !== 'undefined' && typeof ElectroMediaDB !== 'undefined') {
      const mRec = mediaUiState.records.find(m => m.id === firstImg.mediaId);
      if (mRec) thumbUrl = ElectroMediaDB.getCachedUrl(mRec) || '';
    }
  }

  return `<article class="card" style="display:flex;flex-direction:column;gap:8px;">
    ${thumbUrl ? `<img class="projectthumb" src="${esc(thumbUrl)}" alt="Evidencia de ${esc(prod.title)}" data-act="zoomimg:${esc(thumbUrl)}:${esc(prod.title)}" style="cursor:zoom-in;">` : `<div class="moduleart" style="border-radius:10px">${art(Math.min(Math.max(0, A.length - 1), displayIdx))}</div>`}
    <div class="spread" style="margin-top:4px;gap:6px;flex-wrap:wrap;">
      <span class="tag">${esc(COURSES[prod.course || '6to']?.short || '6°')} “${esc(prod.parallel || 'A')}” · Act. ${String(displayIdx + 1).padStart(2, '0')}</span>
      <span class="tag ${stMeta.cls}">${esc(stMeta.label)}</span>
      ${prod.grade !== undefined && prod.grade !== null && prod.grade !== '' ? `<span class="tag ${Number(prod.grade) >= 51 ? 'ok' : 'lock'}">Nota: ${esc(String(prod.grade))}/100</span>` : ''}
      <span class="tag ${prod.modality === 'grupal' ? 'now' : ''}">${prod.modality === 'grupal' ? `Grupal (${members.length})` : 'Individual'}</span>
      ${isPub ? '<span class="tag ok">Galería autorizada</span>' : ''}
    </div>
    <h3 style="margin:2px 0 0;">${esc(prod.title)}</h3>
    <small class="muted">${esc(actTitle)} · ${esc(formatProdDate(prod.updatedAt || prod.createdAt))}</small>
    <p class="wraptext" style="margin:0;">${esc(prod.desc)}</p>
    <div style="font-size:13px;">
      <strong>Responsable:</strong> ${esc(ownerName)}<br>
      <strong>Integrantes (${members.length}):</strong> ${members.map(m => esc(m.fullName)).join(', ') || esc(prod.extraAuthorsText || 'Sin especificar')}
    </div>
    <details style="margin-top:4px;">
      <summary style="cursor:pointer;font-weight:700;font-size:13px;color:var(--cyan);">Ver evidencias (${countProductionAttachments(prod)}) y documentación</summary>
      <div style="margin-top:8px;">
        ${prod.materials ? `<p class="wraptext"><b>Materiales:</b> ${esc(prod.materials)}</p>` : ''}
        ${prod.schematic ? `<p class="wraptext"><b>Esquema eléctrico:</b> ${esc(prod.schematic)}</p>` : ''}
        ${prod.process ? `<p class="wraptext"><b>Procedimiento:</b> ${esc(prod.process)}</p>` : ''}
        ${prod.results ? `<p class="wraptext"><b>Resultados:</b> ${esc(prod.results)}</p>` : ''}
        ${prod.conclusions ? `<p class="wraptext"><b>Conclusiones:</b> ${esc(prod.conclusions)}</p>` : ''}
        ${renderEvidencesPreviewHTML(prod)}
        ${prod.grade !== undefined && prod.grade !== null && prod.grade !== '' ? `<p class="wraptext" style="margin-top:10px;"><b>Calificación / Nota:</b> <span class="tag ${Number(prod.grade) >= 51 ? 'ok' : 'lock'}">${esc(String(prod.grade))}/100</span></p>` : ''}
        <p class="wraptext" style="margin-top:8px;"><b>Observación docente:</b> ${esc(prod.feedback || 'Pendiente de revisión docente')}</p>
      </div>
    </details>
    <div class="actions" style="margin-top:auto;padding-top:6px;">
      ${isTeacher
        ? `${btn(prod.grade !== undefined && prod.grade !== null && prod.grade !== '' ? `Calificar (${prod.grade}/100)` : 'Calificar nota', 'openprod:' + prod.id, 'primary')}`
        : `${isOwner ? `${btn('Editar', 'editprod:' + prod.id, 'secondary')} ${btn('Eliminar', 'delprodask:' + prod.id, 'danger')}` : ''}
           ${!isOwner && isMember ? btn('Informar etiquetado incorrecto', 'wrongtagask:' + prod.id, 'secondary') : ''}
           ${files.length > 0 ? btn('Descargar evidencias', 'downloadallprod:' + prod.id, 'secondary') : ''}`}
    </div>
  </article>`;
}

function renderStudentProductionsView() {
  ensureProductionTables();
  const p = profile();
  const myAll = getStudentProductions(p.id);
  const authorizedAll = db.productions
    .filter(x => x.pubStatus === 'autorizado')
    .sort((a, b) => new Date(b.updatedAt || b.createdAt || 0) - new Date(a.updatedAt || a.createdAt || 0));

  const matchActFilter = (pr) => {
    if (projectFilter === 'all') return true;
    const targetIdx = A.findIndex(a => a.id === projectFilter);
    return pr.activityId === projectFilter || (targetIdx >= 0 && String(pr.activity) === String(targetIdx));
  };

  const mine = myAll.filter(matchActFilter);
  const pubFiltered = authorizedAll.filter(matchActFilter);
  const listToRender = projectTab === 'gallery' ? pubFiltered : mine;

  const topActions = `<div style="display:flex;gap:8px;flex-wrap:wrap;">
    ${btn('← Volver a actividades', 'nav:class', 'secondary')}
    ${btn('Nueva producción', 'newproject', 'primary')}
  </div>`;

  return head('Producciones estudiantiles', 'Mis producciones y galería', 'Consulta tus entregas individuales y grupales, evidencias adjuntas y observaciones docentes (sin calificación académica).', topActions) +
    `<div class="spread" style="margin-bottom:12px;gap:8px;flex-wrap:wrap;">
      <div class="tabs" style="border:0;padding:0;margin:0;">
        <button type="button" class="${projectTab === 'mine' ? 'active' : ''}" data-act="projtab:mine">Mis producciones (${myAll.length})</button>
        <button type="button" class="${projectTab === 'gallery' ? 'active' : ''}" data-act="projtab:gallery">Galería autorizada (${authorizedAll.length})</button>
      </div>
      <select id="projectfilter" aria-label="Filtrar por actividad" style="max-width:260px">
        <option value="all">Todas las actividades</option>
        ${A.map((a, i) => `<option value="${esc(a.id)}" ${projectFilter === a.id ? 'selected' : ''}>${String(i + 1).padStart(2, '0')}. ${esc(a.t)}</option>`).join('')}
      </select>
    </div>
    ${listToRender.length
      ? `<div class="grid g3">${listToRender.map(pr => renderProductionCard(pr, p.id, false)).join('')}</div>`
      : `<div class="empty">${projectTab === 'gallery' ? 'Aún no hay producciones autorizadas para la galería.' : 'Todavía no tienes producciones individuales ni grupales registradas en esta selección.'}</div>`}
    <div class="note" style="margin-top:14px;">Las producciones grupales donde seas etiquetado aparecen automáticamente aquí con los archivos y observaciones del docente. Si fuiste etiquetado por error, usa <b>Informar etiquetado incorrecto</b> en la tarjeta correspondiente.</div>`;
}

// ---------------- Vista docente: Producciones estudiantiles (2 modos) ----------------
function renderTeacherProductionsView() {
  if (!teacherGuard()) return accessDeniedTeacher();
  ensureStudentProfiles();
  ensureProductionTables();

  const curCourse = prodAdminState.course || getActiveCourse() || '6to';
  const curParallel = prodAdminState.parallel || getActiveParallel() || 'A';
  prodAdminState.course = curCourse;
  prodAdminState.parallel = curParallel;

  const acts = getCourseActivities(curCourse, false);
  if (!prodAdminState.activityId || !acts.some(a => a.id === prodAdminState.activityId)) {
    prodAdminState.activityId = acts[0]?.id || '';
  }

  const openReports = (db.wrongTagReports || []).filter(r => !r.resolved);
  const reportsAlertHtml = openReports.length ? `<section class="card" style="border-color:var(--amber);margin-bottom:14px;">
    <div class="spread" style="margin-bottom:8px;">
      <h3 style="margin:0;">⚠ Avisos de etiquetado incorrecto (${openReports.length})</h3>
    </div>
    <div class="stack" style="gap:6px;">
      ${openReports.map(r => {
        const pr = getProductionById(r.productionId);
        return `<div class="spread" style="padding:8px 10px;border:1px solid var(--line);border-radius:8px;gap:8px;flex-wrap:wrap;">
          <div>
            <strong>${esc(r.studentName || getUserFullNameByProfileId(r.studentProfileId))}</strong> indicó posible error de etiquetado en <strong>${esc(pr?.title || 'Producción')}</strong>
            ${r.reason ? `<br><small class="muted">Motivo: ${esc(r.reason)}</small>` : ''}
          </div>
          <div style="display:flex;gap:6px;">
            ${pr ? btn('Abrir producción', 'openprod:' + pr.id, 'primary', 'style="padding:5px 10px;font-size:12px;"') : ''}
            ${btn('Marcar resuelto', 'resolvewrongtag:' + r.id, 'secondary', 'style="padding:5px 10px;font-size:12px;"')}
          </div>
        </div>`;
      }).join('')}
    </div>
  </section>` : '';

  let bodyHtml = '';

  if (prodAdminState.mode === 'student') {
    const allStudents = getStudentsByGroup('all', 'all', false);
    if (!prodAdminState.studentProfileId || !allStudents.some(([_, u]) => u.profileId === prodAdminState.studentProfileId)) {
      prodAdminState.studentProfileId = allStudents[0]?.[1]?.profileId || '';
    }
    const selEntry = allStudents.find(([_, u]) => u.profileId === prodAdminState.studentProfileId);
    const selUser = selEntry?.[1] || null;
    const selUsername = selEntry?.[0] || '';
    const sCourse = selUser?.course || '6to';
    const sParallel = selUser?.parallel || 'A';
    const sActs = getCourseActivities(sCourse, false);
    const sProds = selUser ? getStudentProductions(selUser.profileId) : [];

    bodyHtml = `<section class="card" style="margin-bottom:14px;">
      <div class="grid g2">
        <div class="field" style="margin:0;">
          <label for="paStudentSelect">Seleccionar estudiante (${allStudents.length})</label>
          <select id="paStudentSelect">
            ${allStudents.length
              ? allStudents.map(([un, u]) => `<option value="${esc(u.profileId)}" ${u.profileId === prodAdminState.studentProfileId ? 'selected' : ''}>${esc(getUserFullName(u))} · ${esc(COURSES[u.course || '6to']?.short || '6°')} “${esc(u.parallel || 'A')}” (@${esc(un)})</option>`).join('')
              : '<option value="">Sin estudiantes registrados</option>'}
          </select>
        </div>
        ${selUser ? `<div class="subpanel" style="padding:10px 14px;display:flex;flex-direction:column;justify-content:center;">
          <strong>${esc(getUserFullName(selUser))}</strong>
          <small class="muted">${esc(COURSES[sCourse]?.label || sCourse)} · Paralelo “${esc(sParallel)}” · @${esc(selUsername)} · ${sProds.length} producción(es) registradas</small>
        </div>` : ''}
      </div>
    </section>
    ${selUser ? `<section class="card">
      <h2 style="margin-bottom:10px;">Producciones de ${esc(getUserFullName(selUser))} por actividad</h2>
      <div tabindex="0" role="region" aria-label="Producciones del estudiante por actividad" class="tablewrap">
        <table>
          <thead><tr><th scope="col">Actividad</th><th scope="col">Estado</th><th scope="col">Modalidad / Integrantes</th><th scope="col">Fecha de entrega</th><th scope="col">Adjuntos</th><th scope="col">Acción</th></tr></thead>
          <tbody>
            ${sActs.map((act, idx) => {
              const matches = sProds.filter(pr => pr.activityId === act.id);
              if (!matches.length) {
                return `<tr>
                  <td><strong>${String(idx + 1).padStart(2, '0')}. ${esc(act.t)}</strong></td>
                  <td><span class="tag lock">Sin entrega</span></td>
                  <td class="muted">—</td>
                  <td class="muted">—</td>
                  <td class="muted">0</td>
                  <td class="muted">—</td>
                </tr>`;
              }
              return matches.map(pr => {
                const st = PRODUCTION_STATUS_META[normalizeProductionStatus(pr.status)] || PRODUCTION_STATUS_META.entregado;
                const members = getProductionMembers(pr.id);
                const attCount = countProductionAttachments(pr);
                return `<tr>
                  <td><strong>${String(idx + 1).padStart(2, '0')}. ${esc(act.t)}</strong><br><small class="muted">${esc(pr.title)}</small></td>
                  <td><span class="tag ${st.cls}">${esc(st.label)}</span>${pr.grade!==undefined&&pr.grade!==null&&pr.grade!==''?`<br><span class="tag ${Number(pr.grade)>=51?'ok':'lock'}" style="margin-top:4px;">Nota: ${esc(String(pr.grade))}/100</span>`:''}</td>
                  <td><span class="tag ${pr.modality === 'grupal' ? 'now' : ''}">${pr.modality === 'grupal' ? `Grupal (${members.length})` : 'Individual'}</span>${pr.modality === 'grupal' ? `<br><small class="muted">${members.map(m => esc(m.fullName)).join(', ')}</small>` : ''}</td>
                  <td><small>${esc(formatProdDate(pr.updatedAt || pr.createdAt))}</small></td>
                  <td>${attCount}</td>
                  <td>${btn(pr.grade!==undefined&&pr.grade!==null&&pr.grade!==''?`Calificar (${pr.grade}/100)`:'Calificar nota', 'openprod:' + pr.id, 'primary', 'style="padding:5px 10px;font-size:12px;"')}</td>
                </tr>`;
              }).join('');
            }).join('')}
          </tbody>
        </table>
      </div>
    </section>` : '<div class="empty">Registra estudiantes para consultar sus producciones.</div>'}`;
  } else {
    // MODO POR ACTIVIDAD
    const students = getStudentsByGroup(curCourse, curParallel, false);
    const selActIdx = Math.max(0, acts.findIndex(a => a.id === prodAdminState.activityId));
    const selAct = acts[selActIdx];
    let deliveredCount = 0, reviewedCount = 0, compCount = 0, pendingCount = 0;

    const rowsHtml = students.map(([username, u]) => {
      const matches = selAct ? getStudentProductionsForActivity(u.profileId, selAct.id, curCourse) : [];
      const latest = matches[0] || null;
      if (!latest) {
        pendingCount++;
        return `<tr>
          <td><strong>${esc(getUserFullName(u))}</strong><br><small class="muted">@${esc(username)}</small></td>
          <td><span class="tag lock">Sin entrega</span></td>
          <td class="muted">—</td>
          <td class="muted">—</td>
          <td class="muted">0</td>
          <td class="muted">Sin entrega</td>
        </tr>`;
      }
      const normSt = normalizeProductionStatus(latest.status);
      deliveredCount++;
      if (normSt === 'revisado') reviewedCount++;
      if (normSt === 'complementacion') compCount++;
      const stMeta = PRODUCTION_STATUS_META[normSt] || PRODUCTION_STATUS_META.entregado;
      const members = getProductionMembers(latest.id);
      const attCount = countProductionAttachments(latest);
      const ownerName = getUserFullNameByProfileId(latest.ownerProfileId);
      return `<tr>
        <td><strong>${esc(getUserFullName(u))}</strong><br><small class="muted">@${esc(username)}</small></td>
        <td><span class="tag ${stMeta.cls}">${esc(stMeta.label)}</span>${latest.grade!==undefined&&latest.grade!==null&&latest.grade!==''?`<br><span class="tag ${Number(latest.grade)>=51?'ok':'lock'}" style="margin-top:4px;">Nota: ${esc(String(latest.grade))}/100</span>`:''}</td>
        <td>
          <span class="tag ${latest.modality === 'grupal' ? 'now' : ''}">${latest.modality === 'grupal' ? `Grupal (${members.length})` : 'Individual'}</span>
          ${latest.modality === 'grupal' ? `<br><small class="muted">Resp: ${esc(ownerName)}</small>` : ''}
        </td>
        <td><small>${esc(formatProdDate(latest.updatedAt || latest.createdAt))}</small></td>
        <td><strong>${attCount}</strong> archivo(s)</td>
        <td>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${btn(latest.grade!==undefined&&latest.grade!==null&&latest.grade!==''?`Calificar (${latest.grade}/100)`:'Calificar nota', 'openprod:' + latest.id, 'primary', 'style="padding:5px 10px;font-size:12px;"')}
          </div>
        </td>
      </tr>`;
    }).join('');

    bodyHtml = `<section class="card" style="margin-bottom:14px;">
      <div class="grid g3">
        <div class="field" style="margin:0;">
          <label for="paCourse">Año de escolaridad</label>
          <select id="paCourse">${Object.entries(COURSES).map(([k, c]) => `<option value="${k}" ${curCourse === k ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}</select>
        </div>
        <div class="field" style="margin:0;">
          <label for="paParallel">Paralelo</label>
          <select id="paParallel">${PARALLELS.map(pr => `<option value="${pr}" ${curParallel === pr ? 'selected' : ''}>Paralelo ${pr}</option>`).join('')}</select>
        </div>
        <div class="field" style="margin:0;">
          <label for="paActivity">Actividad</label>
          <select id="paActivity">${acts.map((a, idx) => `<option value="${esc(a.id)}" ${prodAdminState.activityId === a.id ? 'selected' : ''}>Actividad ${String(idx + 1).padStart(2, '0')} · ${esc(a.t)}</option>`).join('')}</select>
        </div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
        <span class="pill">Estudiantes: ${students.length}</span>
        <span class="tag now">Con entrega: ${deliveredCount}</span>
        <span class="tag lock">Sin entrega: ${pendingCount}</span>
        <span class="tag ok">Revisadas: ${reviewedCount}</span>
        <span class="tag soon">Complementación: ${compCount}</span>
      </div>
    </section>
    <section class="card">
      <div class="spread" style="margin-bottom:10px;flex-wrap:wrap;gap:6px;">
        <div>
          <h2 style="margin:0;">${selAct ? `Actividad ${String(selActIdx + 1).padStart(2, '0')} · ${esc(selAct.t)}` : 'Listado del paralelo'}</h2>
          <small class="muted">${esc(COURSES[curCourse]?.label || curCourse)} · Paralelo “${esc(curParallel)}” · Ordenado alfabéticamente por apellidos</small>
        </div>
      </div>
      ${students.length
        ? `<div tabindex="0" role="region" aria-label="Estado de entregas por estudiante" class="tablewrap">
            <table>
              <thead><tr><th scope="col">Estudiante</th><th scope="col">Estado</th><th scope="col">Modalidad</th><th scope="col">Fecha de entrega</th><th scope="col">Adjuntos</th><th scope="col">Acción</th></tr></thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>`
        : `<div class="empty">No hay estudiantes registrados en ${esc(COURSES[curCourse]?.label || curCourse)} Paralelo “${esc(curParallel)}”.</div>`}
    </section>`;
  }

  return head('Gestión docente', 'Producciones estudiantiles', 'Revisa entregas individuales y grupales por actividad o por estudiante, visualiza evidencias, registra observaciones y autoriza la galería (sin calificación académica).') +
    `<div class="tabs" style="margin-bottom:14px;" role="tablist" aria-label="Modo de consulta de producciones">
      <button type="button" role="tab" aria-selected="${prodAdminState.mode === 'activity'}" class="${prodAdminState.mode === 'activity' ? 'active' : ''}" data-act="prodmode:activity">Por actividad</button>
      <button type="button" role="tab" aria-selected="${prodAdminState.mode === 'student'}" class="${prodAdminState.mode === 'student' ? 'active' : ''}" data-act="prodmode:student">Por estudiante</button>
    </div>` +
    reportsAlertHtml +
    bodyHtml;
}

// ---------------- Modal docente de revisión + gestión de integrantes ----------------
function openReviewProductionModal(prodId) {
  const prod = getProductionById(prodId);
  if (!prod) { toast('Producción no encontrada.'); return; }
  const members = getProductionMembers(prod.id);
  const files = getProductionFiles(prod.id);
  const actList = getCourseActivities(prod.course || '6to', true);
  const actObj = actList.find(a => a.id === prod.activityId) || actList[Number(prod.activity) || 0];
  const ownerName = getUserFullNameByProfileId(prod.ownerProfileId);
  const normSt = normalizeProductionStatus(prod.status);
  const isPub = prod.pubStatus === 'autorizado';

  const memberIds = new Set(members.map(m => m.studentProfileId));
  const eligibleAdd = getStudentsByGroup(prod.course || '6to', prod.parallel || 'A', true)
    .filter(([_, u]) => !memberIds.has(u.profileId));

  const prodReports = (db.wrongTagReports || []).filter(r => r.productionId === prod.id && !r.resolved);
  const auditLogs = (db.productionAudit || []).filter(a => a.productionId === prod.id).slice(-5);

  const membersHtml = `<div class="subpanel" style="padding:12px;margin:10px 0;">
    <div class="spread" style="margin-bottom:8px;">
      <strong>Integrantes del equipo (${members.length}) · ${prod.modality === 'grupal' ? 'Grupal' : 'Individual'}</strong>
      <small class="muted">Responsable: ${esc(ownerName)}</small>
    </div>
    <div class="member-chip-list" style="margin-bottom:8px;">
      ${members.map(m => `<span class="member-chip ${m.studentProfileId === prod.ownerProfileId ? 'is-owner' : ''}">
        ${m.studentProfileId === prod.ownerProfileId ? '★ ' : ''}${esc(m.fullName)}
        ${members.length > 1 ? `<button type="button" data-act="prodmemberrem:${esc(prod.id)}:${esc(m.studentProfileId)}" title="Quitar integrante" aria-label="Quitar a ${esc(m.fullName)}">×</button>` : ''}
      </span>`).join('')}
    </div>
    ${eligibleAdd.length ? `<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
      <select id="rpAddMemberSel" aria-label="Agregar integrante al grupo" style="flex:1;min-width:190px;">
        <option value="">— Agregar estudiante del mismo paralelo —</option>
        ${eligibleAdd.map(([un, u]) => `<option value="${esc(u.profileId)}">${esc(getUserFullName(u))} (@${esc(un)})</option>`).join('')}
      </select>
      ${btn('+ Agregar', 'prodmemberadd:' + prod.id, 'secondary', 'style="padding:7px 12px;"')}
    </div>` : '<small class="muted">Todos los estudiantes activos del paralelo ya pertenecen a esta producción o no hay adicionales.</small>'}
    ${prodReports.length ? `<div class="note warn" style="margin-top:8px;margin-bottom:0;">
      <strong>Aviso(s) de etiquetado incorrecto:</strong>
      ${prodReports.map(r => `<div class="spread" style="margin-top:4px;gap:6px;">
        <span>${esc(r.studentName)}: ${esc(r.reason || 'Solicitó revisar su inclusión')}</span>
        ${btn('Resolver aviso', 'resolvewrongtag:' + r.id, 'secondary', 'style="padding:3px 8px;font-size:12px;"')}
      </div>`).join('')}
    </div>` : ''}
    ${auditLogs.length ? `<details style="margin-top:8px;"><summary style="cursor:pointer;font-size:12px;color:var(--muted);">Historial de cambios en integrantes (${auditLogs.length})</summary>
      <ul style="margin:6px 0 0 16px;font-size:12px;">
        ${auditLogs.map(al => `<li>${esc(formatProdDate(al.at))} · ${esc(al.byUsername)}: ${esc(al.note)}</li>`).join('')}
      </ul>
    </details>` : ''}
  </div>`;

  openModal('Revisión de producción estudiantil', `<div class="stack" style="gap:10px;">
    <div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
        <span class="tag">${esc(COURSES[prod.course || '6to']?.short || '6°')} “${esc(prod.parallel || 'A')}”</span>
        <span class="tag now">${esc(actObj?.t || 'Actividad')}</span>
        <span class="tag">${esc(formatProdDate(prod.updatedAt || prod.createdAt))}</span>
      </div>
      <h3 style="margin:4px 0;">${esc(prod.title)}</h3>
      <p class="wraptext" style="margin:0;">${esc(prod.desc)}</p>
    </div>

    ${membersHtml}

    <details open>
      <summary style="cursor:pointer;font-weight:700;font-size:13px;color:var(--cyan);">Evidencias adjuntas (${countProductionAttachments(prod)})</summary>
      ${renderEvidencesPreviewHTML(prod)}
      ${files.length > 0 ? `<div class="actions" style="margin-top:8px;">${btn('Descargar todas las evidencias', 'downloadallprod:' + prod.id, 'secondary')}</div>` : ''}
    </details>

    <details>
      <summary style="cursor:pointer;font-weight:700;font-size:13px;color:var(--cyan);">Documentación técnica escrita</summary>
      <div style="margin-top:6px;font-size:13.5px;">
        <p class="wraptext"><b>Materiales:</b> ${esc(prod.materials || '—')}</p>
        <p class="wraptext"><b>Esquema eléctrico:</b> ${esc(prod.schematic || '—')}</p>
        <p class="wraptext"><b>Procedimiento:</b> ${esc(prod.process || '—')}</p>
        <p class="wraptext"><b>Resultados:</b> ${esc(prod.results || '—')}</p>
        <p class="wraptext"><b>Conclusiones:</b> ${esc(prod.conclusions || '—')}</p>
      </div>
    </details>

    <form id="reviewProductionModalForm" data-prodid="${esc(prod.id)}" style="border-top:1px solid var(--line);padding-top:12px;">
      <div class="grid g2">
        <div class="field">
          <label for="rpGrade">Calificación / Nota (0 a 100)</label>
          <input type="number" id="rpGrade" min="0" max="100" step="1" placeholder="Ej. 85" value="${prod.grade !== undefined && prod.grade !== null && prod.grade !== '' ? esc(String(prod.grade)) : ''}">
        </div>
        <div class="field">
          <label for="rpStatus">Estado de revisión</label>
          <select id="rpStatus">
            <option value="entregado" ${normSt === 'entregado' ? 'selected' : ''}>Entregado</option>
            <option value="revisado" ${normSt === 'revisado' ? 'selected' : ''}>Revisado</option>
            <option value="complementacion" ${normSt === 'complementacion' ? 'selected' : ''}>Requiere complementación</option>
          </select>
        </div>
      </div>
      <div class="field">
        <label for="rpPub">Visibilidad en galería</label>
        <select id="rpPub">
          <option value="privado" ${!isPub ? 'selected' : ''}>Privado / En desarrollo</option>
          <option value="autorizado" ${isPub ? 'selected' : ''}>Autorizado para galería</option>
        </select>
      </div>
      <div class="field">
        <label for="rpFeedback">Observaciones docentes</label>
        <textarea id="rpFeedback" rows="3" maxlength="1200" placeholder="Escribe comentarios técnicos constructivos para el estudiante o equipo...">${esc(prod.feedback || '')}</textarea>
      </div>
      <div class="actions">
        <button type="submit" class="btn primary">Calificar y guardar revisión</button>
        <button type="button" class="btn secondary" data-act="closemodal">Cerrar</button>
      </div>
    </form>
  </div>`);
}

async function downloadAllProductionFiles(prodId) {
  const prod = getProductionById(prodId);
  if (!prod) return;
  const files = getProductionFiles(prodId);
  if (!files.length) { toast('Esta producción no tiene archivos descargables.'); return; }
  for (let i = 0; i < files.length; i++) {
    const f = files[i];
    if (typeof downloadMediaById === 'function') {
      await downloadMediaById(f.mediaId);
    }
  }
  toast(`Se inició la descarga de ${files.length} evidencia(s).`);
}
