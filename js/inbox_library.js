// ==============================================================================
// ELECTROMAX — BIBLIOTECA DIGITAL GENERAL, BUZÓN PRIVADO, NOTIFICACIONES Y RELOJ
// ==============================================================================

const LIBRARY_CATEGORIES = [
  { id: 'all', label: 'Todos' },
  { id: 'guia', label: 'Guías' },
  { id: 'libro', label: 'Libros' },
  { id: 'manual', label: 'Manuales técnicos' },
  { id: 'doc', label: 'Documentos' },
  { id: 'spreadsheet', label: 'Hojas de cálculo' },
  { id: 'infographic', label: 'Infografías' },
  { id: 'diagram', label: 'Esquemas eléctricos' },
  { id: 'presentation', label: 'Presentaciones' },
  { id: 'video', label: 'Videos' },
  { id: 'audio', label: 'Audios' },
  { id: 'link', label: 'Enlaces educativos' }
];

let libUiState = {
  cat: 'all',
  course: 'all',
  search: '',
  editingId: null,
  showAdd: false
};

let inboxUiState = {
  filterStatus: 'all',
  activeMsgId: null
};

// ---------------- Reloj y Fecha en encabezado (12h/24h sin segundos) ----------------
function getClockPreference() {
  const p = typeof profile === 'function' ? profile() : null;
  return p?.clockFormat === '12h' ? '12h' : '24h';
}

function updateHeaderClock(now = new Date()) {
  const clkEl = $('headerClock');
  const dateEl = $('headerDate');
  if (!clkEl && !dateEl) return;
  const fmtMode = getClockPreference();
  try {
    if (clkEl) {
      clkEl.textContent = new Intl.DateTimeFormat('es-BO', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: fmtMode === '12h'
      }).format(now);
    }
    if (dateEl) {
      dateEl.textContent = new Intl.DateTimeFormat('es-BO', {
        weekday: 'short',
        day: '2-digit',
        month: 'short'
      }).format(now);
    }
  } catch {
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    if (clkEl) clkEl.textContent = `${hh}:${mm}`;
    if (dateEl) dateEl.textContent = now.toLocaleDateString();
  }
}

// ---------------- Campana de notificaciones ----------------
function computeNotifications() {
  const items = [];
  const p = typeof profile === 'function' ? profile() : null;
  const isTeacher = isTeacherSession();
  const curCourse = getActiveCourse();
  const curParallel = getActiveParallel();
  const uname = currentSession?.username || '';
  const today = localISODate();
  const seenSet = new Set(p?.seenNotifs || []);

  // 1. Mensajes del buzón
  const msgs = Array.isArray(db?.messages) ? db.messages : [];
  if (isTeacher) {
    const pending = msgs.filter(m => m.status === 'pendiente');
    if (pending.length) {
      items.push({
        id: 'notif_pending_msgs_' + pending.length,
        kind: 'buzon',
        title: `${pending.length} consulta(s) pendiente(s) en el buzón`,
        desc: `Última de ${pending[pending.length - 1].studentName}: "${pending[pending.length - 1].subject}"`,
        act: 'opengestion:inbox'
      });
    }
  } else {
    msgs.filter(m => m.studentUsername === uname && m.status === 'respondido').forEach(m => {
      items.push({
        id: `notif_msg_${m.id}_${(m.replies || []).length}`,
        kind: 'buzon',
        title: 'Respuesta del docente en tu buzón',
        desc: m.subject,
        act: 'nav:inbox'
      });
    });
  }

  // 2. Recursos y materiales publicados recientemente en actividades
  (db?.libraryItems || []).filter(r => r.published !== false && (r.course === 'all' || r.course === curCourse) && (!Array.isArray(r.parallels) || !r.parallels.length || r.parallels.includes(curParallel))).slice(-3).forEach(r => {
    items.push({
      id: 'notif_lib_' + r.id,
      kind: 'recurso',
      title: 'Material disponible para consulta',
      desc: `${r.title} (${LIBRARY_CATEGORIES.find(c => c.id === r.category)?.label || r.category})`,
      act: r.mediaId ? 'mediapreview:' + r.mediaId : 'nav:class'
    });
  });

  (db?.resourceAnnouncements || []).filter(n => (n.course === 'all' || n.course === curCourse) && (!Array.isArray(n.parallels) || !n.parallels.length || n.parallels.includes(curParallel))).slice(-3).forEach(n => {
    items.push({
      id: 'notif_res_' + n.id,
      kind: 'recurso',
      title: 'Nuevo recurso publicado',
      desc: `${n.title}${n.actLabel ? ' · ' + n.actLabel : ''}`,
      act: n.act && n.act !== 'nav:library' ? n.act : 'nav:class'
    });
  });

  // 3. Aperturas y cierres próximos de entregas ("Mi producción")
  const acts = getVisibleActivities(curCourse);
  acts.forEach((a, idx) => {
    const reqs = typeof getActivitySubmissions === 'function' ? getActivitySubmissions(a.id, curCourse, curParallel) : [];
    reqs.forEach(req => {
      const st = typeof evaluateSubmissionStatus === 'function' ? evaluateSubmissionStatus(req) : null;
      if (!st) return;
      if (st.canUpload && req.endDate) {
        const diffDays = Math.ceil((new Date(req.endDate + 'T23:59:59') - new Date(today + 'T00:00:00')) / 86400000);
        if (diffDays >= 0 && diffDays <= 3) {
          items.push({
            id: `notif_due_${req.id}_${req.endDate}`,
            kind: 'entrega',
            title: `Entrega próxima a cerrar (${diffDays === 0 ? 'hoy' : 'en ' + diffDays + ' día(s)'})`,
            desc: `Act. ${String(idx + 1).padStart(2, '0')}: ${req.title}`,
            act: 'module:' + idx
          });
        }
      } else if (st.canUpload) {
        items.push({
          id: `notif_open_${req.id}`,
          kind: 'entrega',
          title: 'Entrega habilitada en Mi producción',
          desc: `Act. ${String(idx + 1).padStart(2, '0')} · ${req.title}`,
          act: 'module:' + idx
        });
      }
    });
  });

  // 4. Notificaciones de producciones grupales (etiquetado y observaciones) + avisos de error al docente
  if (typeof getStudentProductions === 'function' && p) {
    if (isTeacher) {
      const openWt = (db?.wrongTagReports || []).filter(r => !r.resolved);
      if (openWt.length) {
        items.push({
          id: `notif_wrongtag_${openWt.length}_${openWt[openWt.length - 1].id}`,
          kind: 'produccion',
          title: `${openWt.length} aviso(s) de etiquetado incorrecto`,
          desc: `${openWt[openWt.length - 1].studentName} solicitó revisar su inclusión en un equipo`,
          act: 'opengestion:projects'
        });
      }
    } else {
      const myProds = getStudentProductions(p.id);
      myProds.forEach(pr => {
        if (pr.modality === 'grupal' && pr.ownerProfileId !== p.id) {
          const respName = typeof getUserFullNameByProfileId === 'function' ? getUserFullNameByProfileId(pr.ownerProfileId) : 'un compañero';
          items.push({
            id: `notif_tagged_${pr.id}`,
            kind: 'produccion',
            title: 'Te etiquetaron en una producción grupal',
            desc: `"${pr.title}" enviada por ${respName}`,
            act: 'nav:projects'
          });
        }
        if (pr.feedback && pr.feedback.trim()) {
          items.push({
            id: `notif_prodfb_${pr.id}_${pr.status}`,
            kind: 'produccion',
            title: pr.status === 'complementacion' ? 'Producción requiere complementación' : 'Observación docente en producción',
            desc: `${pr.title}: ${pr.feedback.slice(0, 70)}`,
            act: 'nav:projects'
          });
        }
      });
    }
  }

  const unread = items.filter(x => !seenSet.has(x.id));
  return { items, unreadCount: unread.length, seenSet };
}

function renderNotifBell() {
  const badge = $('notifBadge');
  const dd = $('notifDropdown');
  const { items, unreadCount, seenSet } = computeNotifications();
  if (badge) {
    badge.textContent = String(unreadCount > 9 ? '9+' : unreadCount);
    badge.classList.toggle('hidden', unreadCount === 0);
  }
  if (dd) {
    dd.innerHTML = `<div class="spread" style="padding:10px 12px;border-bottom:1px solid var(--line);">
        <strong style="font-size:13px;">Notificaciones (${items.length})</strong>
        ${unreadCount > 0 ? `<button type="button" class="linkbtn" style="font-size:12px;" data-act="marknotifsread">Marcar leídas</button>` : ''}
      </div>
      <div class="notif-list">
        ${items.length
          ? items.map(it => `<button type="button" class="notif-item ${seenSet.has(it.id) ? '' : 'is-unread'}" data-act="${esc(it.act)}">
              <strong>${esc(it.title)}</strong>
              <small>${esc(it.desc)}</small>
            </button>`).join('')
          : '<div class="empty" style="padding:16px;">Sin novedades por ahora.</div>'}
      </div>`;
  }
}

function toggleNotifMenu(forceClose = false) {
  const dd = $('notifDropdown');
  const btnEl = $('notifBtn');
  if (!dd || !btnEl) return;
  if (forceClose) {
    dd.classList.add('hidden');
    btnEl.setAttribute('aria-expanded', 'false');
    return;
  }
  const open = dd.classList.contains('hidden');
  dd.classList.toggle('hidden', !open);
  btnEl.setAttribute('aria-expanded', open ? 'true' : 'false');
}

// ---------------- Biblioteca Digital General (Sección 10) ----------------
function getCombinedLibraryItems() {
  const curCourse = getActiveCourse();
  const acts = getCourseActivities(curCourse, false);
  const items = [];

  // 1. Guías descargables de las actividades del curso activo
  acts.forEach((a, i) => {
    items.push({
      id: 'guide_' + a.id,
      source: 'activity_guide',
      actIdx: i,
      title: `Guía · ${a.t}`,
      desc: `${a.sub} · ${(a.theory || []).slice(0, 2).join(' · ')}`,
      category: 'guia',
      course: curCourse,
      topic: CAPACITIES[a.capacity]?.short || 'Currículo',
      published: a.published !== false
    });
  });

  // 2. Recursos personalizados de Biblioteca (db.libraryItems)
  (db?.libraryItems || []).forEach(r => {
    items.push({ ...r, source: 'library' });
  });

  return items;
}

function library() {
  if (typeof mediaUiState !== 'undefined' && !mediaUiState.loaded) refreshMediaList(true);
  const isTeacher = isTeacherUI();
  const p = profile();
  const favSet = new Set(p?.favLibrary || []);
  const curCourse = getActiveCourse();
  const curParallel = getActiveParallel();
  const allItems = getCombinedLibraryItems().filter(x => {
    if (!isTeacher && x.published === false) return false;
    if (!isTeacher && Array.isArray(x.parallels) && x.parallels.length && !x.parallels.includes(curParallel)) return false;
    return true;
  });

  const q = libUiState.search.trim().toLowerCase();
  const filtered = allItems.filter(it => {
    const cOk = libUiState.cat === 'all' || it.category === libUiState.cat;
    const crsOk = libUiState.course === 'all' || it.course === 'all' || it.course === libUiState.course;
    const qOk = !q || `${it.title} ${it.desc || ''} ${it.topic || ''} ${it.category}`.toLowerCase().includes(q);
    return cOk && crsOk && qOk;
  });

  const teacherAddForm = isTeacher ? `<section class="card" style="margin-bottom:16px;border-color:var(--cyan);">
    <div class="spread" style="flex-wrap:wrap;gap:8px;">
      <div>
        <h2 style="margin:0;">Administrar Biblioteca Digital</h2>
        <small class="muted">Carga libros, manuales, infografías, esquemas, videos, audios o enlaces reutilizables en las actividades.</small>
      </div>
      ${btn(libUiState.showAdd ? 'Ocultar formulario' : '+ Agregar material a Biblioteca', 'togglelibadd', libUiState.showAdd ? 'secondary' : 'primary')}
    </div>
    ${libUiState.showAdd ? `<form id="libAddForm" style="margin-top:14px;">
      <div class="grid g3">
        <div class="field"><label for="libTitle">Título del material *</label><input id="libTitle" required maxlength="120" placeholder="Ej. Manual NB 777 residencial"></div>
        <div class="field"><label for="libCat">Categoría</label><select id="libCat">
          ${LIBRARY_CATEGORIES.filter(c => c.id !== 'all').map(c => `<option value="${c.id}">${esc(c.label)}</option>`).join('')}
        </select></div>
        <div class="field"><label for="libCourse">Curso destinado</label><select id="libCourse">
          <option value="all">Todos los cursos</option>
          ${Object.entries(COURSES).map(([k, c]) => `<option value="${k}" ${curCourse === k ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}
        </select></div>
      </div>
      <div class="grid g2">
        <div class="field"><label for="libDesc">Descripción breve</label><input id="libDesc" maxlength="260" placeholder="¿Qué aprenderá o consultará el estudiante?"></div>
        <div class="field"><label for="libTopic">Temática / Etiqueta</label><input id="libTopic" maxlength="80" placeholder="Ej. Protecciones, Domótica, IEC"></div>
      </div>
      <div class="grid g2">
        <div class="field"><label for="libFile">Archivo desde dispositivo (opcional, guardado en IndexedDB)</label><input type="file" id="libFile"></div>
        <div class="field"><label for="libUrl">O enlace educativo seguro (https://)</label><input id="libUrl" placeholder="https://..."></div>
      </div>
      <div style="margin-bottom:10px;">
        <label class="checkrow" style="margin:0;"><input type="checkbox" id="libAllowDl" checked> Permitir descarga directa a estudiantes</label>
      </div>
      <div class="actions">
        <button type="submit" class="btn primary">Guardar y publicar en Biblioteca</button>
      </div>
    </form>` : ''}
  </section>` : '';

  const cardsHtml = filtered.map(it => {
    const catLabel = LIBRARY_CATEGORIES.find(c => c.id === it.category)?.label || it.category;
    const isFav = favSet.has(it.id);
    const mediaRec = it.mediaId && typeof mediaUiState !== 'undefined' ? mediaUiState.records.find(m => m.id === it.mediaId) : null;
    const mediaUrl = mediaRec ? ElectroMediaDB.getCachedUrl(mediaRec) : (isSafeHttpUrl(it.url) ? it.url : '');
    const isVisual = mediaRec?.kind === 'image' || ['infographic', 'diagram'].includes(it.category);
    const canDownload = isTeacher || (it.allowDownload !== false && mediaRec?.allowDownload !== false);

    let actionBtns = '';
    if (it.source === 'activity_guide') {
      actionBtns = `${btn('Descargar guía', 'guide:' + it.actIdx, 'secondary')} ${btn('Ir a actividad', 'module:' + it.actIdx, 'secondary')}`;
    } else if (mediaRec) {
      actionBtns = `${isVisual && mediaUrl ? btn('Ver recurso', `zoomimg:${esc(mediaUrl)}:${esc(it.title)}`, 'secondary') : btn('Ver recurso', `mediapreview:${mediaRec.id}`, 'secondary')} ${canDownload ? btn('Descargar', `mediadownload:${mediaRec.id}`, 'secondary') : ''}`;
    } else if (mediaUrl) {
      actionBtns = `<a class="btn secondary" href="${esc(mediaUrl)}" target="_blank" rel="noopener noreferrer">Ver recurso ↗</a>`;
    }

    const teacherCtrl = (isTeacher && it.source === 'library')
      ? `${btn(it.published === false ? 'Publicar' : 'Ocultar', 'libtogglepub:' + it.id, 'secondary')} ${btn('Eliminar', 'libdel:' + it.id, 'danger')}`
      : '';

    return `<article class="card resource" style="flex-direction:column;align-items:stretch;gap:10px;opacity:${it.published === false ? 0.65 : 1};">
      <div class="spread" style="gap:6px;">
        <span class="tag now">${esc(catLabel)}</span>
        <div style="display:flex;gap:6px;align-items:center;">
          ${it.published === false ? '<span class="tag lock">Oculto</span>' : ''}
          <button type="button" class="iconbtn" style="padding:4px 8px;font-size:14px;" data-act="favlib:${esc(it.id)}" title="${isFav ? 'Quitar de favoritos' : 'Guardar en favoritos'}" aria-label="Favorito">${isFav ? '★' : '☆'}</button>
        </div>
      </div>
      <div>
        <h3 style="margin:0 0 4px;">${esc(it.title)}</h3>
        <p style="margin:0;">${esc(it.desc || 'Material de consulta complementario.')}</p>
        <small class="muted" style="display:block;margin-top:6px;">${esc(it.course === 'all' ? 'Todos los cursos' : (COURSES[it.course]?.short || it.course))}${Array.isArray(it.parallels) && it.parallels.length ? ' · Paralelo ' + esc(it.parallels.join(',')) : ''}${it.topic ? ' · ' + esc(it.topic) : ''}${mediaRec ? ' · ' + esc(mediaRec.ext?.toUpperCase() || '') + ' (' + formatFileSize(mediaRec.size) + ')' : ''}</small>
      </div>
      <div class="actions" style="margin-top:auto;">
        ${actionBtns}
        ${teacherCtrl}
      </div>
    </article>`;
  }).join('');

  return head('Materiales de consulta', 'Biblioteca digital general', 'Libros, manuales técnicos, infografías, esquemas, videos, audios y guías vinculadas al currículo.') +
    teacherAddForm +
    `<div class="spread" style="gap:10px;flex-wrap:wrap;margin-bottom:12px;">
      <input class="searchbar" id="libsearch" type="search" style="margin:0;flex:1;min-width:220px;" placeholder="Buscar libro, manual, esquema o tema..." value="${esc(libUiState.search)}" aria-label="Buscar en biblioteca">
      <select id="libCourseFilter" aria-label="Filtrar biblioteca por curso" style="max-width:220px;">
        <option value="all" ${libUiState.course === 'all' ? 'selected' : ''}>Todos los cursos</option>
        ${Object.entries(COURSES).map(([k, c]) => `<option value="${k}" ${libUiState.course === k ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}
      </select>
    </div>
    <div class="tabs" style="margin-bottom:14px;">
      ${LIBRARY_CATEGORIES.map(c => `<button type="button" class="${libUiState.cat === c.id ? 'active' : ''}" data-act="libcat:${c.id}">${esc(c.label)}</button>`).join('')}
    </div>
    <div id="libitems" class="grid g3">${cardsHtml || '<div class="empty">No hay materiales que coincidan con el filtro actual.</div>'}</div>`;
}

// ---------------- Buzón de Comunicación Privada (Sección 12) ----------------
function renderInboxThreadCard(msg, isTeacherView) {
  const resolvedStudentName = (typeof db !== 'undefined' && db?.users?.[msg.studentUsername] && typeof getUserFullName === 'function')
    ? getUserFullName(db.users[msg.studentUsername])
    : (msg.studentName || 'Estudiante');
  const stCls = msg.status === 'respondido' ? 'ok' : 'soon';
  const stTxt = msg.status === 'respondido' ? 'Respondido' : 'Pendiente';
  const curCourse = COURSES[msg.course]?.short || msg.course || '—';
  const actObj = msg.activityId ? resolveActivityByRef(msg.activityId, msg.course || '6to') : null;

  return `<article class="card" style="display:grid;gap:10px;">
    <div class="spread" style="flex-wrap:wrap;gap:6px;">
      <div>
        <span class="tag ${stCls}">${stTxt}</span>
        ${isTeacherView ? `<span class="tag" style="margin-left:6px;">${esc(resolvedStudentName)} · ${esc(curCourse)} “${esc(msg.parallel || 'A')}”</span>` : ''}
        ${actObj ? `<span class="tag now" style="margin-left:6px;">${esc(actObj.t)}</span>` : ''}
      </div>
      <small class="muted">${new Date(msg.createdAt).toLocaleString('es-BO', { dateStyle: 'short', timeStyle: 'short' })}</small>
    </div>
    <h3 style="margin:0;">${esc(msg.subject)}</h3>
    <div class="subpanel" style="padding:12px;">
      <p style="margin:0;white-space:pre-wrap;">${esc(msg.body)}</p>
      ${msg.attachmentMediaId ? `<div style="margin-top:8px;">${btn('📎 Ver / descargar adjunto: ' + (msg.attachmentName || 'Archivo'), 'mediapreview:' + msg.attachmentMediaId, 'secondary')}</div>` : ''}
    </div>
    ${(msg.replies || []).length ? `<div class="stack" style="gap:8px;">
      ${msg.replies.map(r => `<div class="note" style="margin:0;border-left:3px solid var(--cyan);">
        <div class="spread" style="margin-bottom:4px;"><strong>${esc(r.fromName)} (${r.fromRole === 'teacher' ? 'Docente' : 'Estudiante'})</strong><small class="muted">${new Date(r.createdAt).toLocaleString('es-BO', { dateStyle: 'short', timeStyle: 'short' })}</small></div>
        <p style="margin:0;white-space:pre-wrap;">${esc(r.text)}</p>
        ${r.attachmentMediaId ? `<div style="margin-top:6px;">${btn('📎 ' + (r.attachmentName || 'Adjunto'), 'mediapreview:' + r.attachmentMediaId, 'secondary')}</div>` : ''}
      </div>`).join('')}
    </div>` : ''}
    ${(isTeacherView || msg.status === 'respondido') ? `<form class="inbox-reply-form" data-msgid="${esc(msg.id)}">
      <div class="field" style="margin-bottom:8px;">
        <label for="rep_${esc(msg.id)}">${isTeacherView ? 'Responder consulta al estudiante' : 'Agregar seguimiento privado'}</label>
        <textarea id="rep_${esc(msg.id)}" rows="2" required maxlength="2000" placeholder="Escribe una respuesta clara y orientadora..."></textarea>
      </div>
      <button type="submit" class="btn primary">Enviar respuesta</button>
    </form>` : ''}
  </article>`;
}

function inboxView() {
  const uname = currentSession?.username || '';
  const curCourse = getActiveCourse();
  const acts = getVisibleActivities(curCourse);
  const myMsgs = (db?.messages || [])
    .filter(m => m.studentUsername === uname)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return head('Comunicación privada', 'Mi buzón con el docente', 'Envía dudas técnicas o consultas sobre actividades. Tus conversaciones son privadas entre tú y tu docente.', btn('← Volver a actividades', 'nav:class', 'secondary')) +
    `<section class="card" style="margin-bottom:16px;">
      <h2>Nueva consulta privada al docente</h2>
      <form id="inboxCreateForm">
        <div class="grid g2">
          <div class="field"><label for="ibSubject">Asunto *</label><input id="ibSubject" required maxlength="120" placeholder="Ej. Duda sobre conexión de conmutador"></div>
          <div class="field"><label for="ibActivity">Actividad relacionada (opcional)</label><select id="ibActivity">
            <option value="">Consulta general del curso</option>
            ${acts.map((a, idx) => `<option value="${esc(a.id)}">Actividad ${String(idx + 1).padStart(2, '0')} · ${esc(a.t)}</option>`).join('')}
          </select></div>
        </div>
        <div class="field"><label for="ibBody">Mensaje o consulta *</label><textarea id="ibBody" rows="3" required maxlength="2500" placeholder="Describe tu duda, resultado observado o pregunta técnica..."></textarea></div>
        <div class="field"><label for="ibFile">Adjuntar imagen o documento opcional (guardado en IndexedDB)</label><input type="file" id="ibFile" accept=".jpg,.jpeg,.png,.webp,.pdf,.doc,.docx,.txt"></div>
        <button type="submit" class="btn primary">Enviar consulta privada</button>
      </form>
      <div class="note" style="margin-top:12px;">Prototipo local: las consultas se guardan localmente en este navegador. La mensajería sincronizada entre dispositivos distintos quedará habilitada al conectar servidor institucional.</div>
    </section>
    <h2>Historial de consultas (${myMsgs.length})</h2>
    <div class="stack" style="margin-top:10px;">
      ${myMsgs.length ? myMsgs.map(m => renderInboxThreadCard(m, false)).join('') : '<div class="empty">Aún no enviaste consultas al docente.</div>'}
    </div>`;
}

function teacherInboxView() {
  if (!teacherGuard()) return accessDeniedTeacher();
  const all = (db?.messages || []).slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const pendingCount = all.filter(m => m.status === 'pendiente').length;
  const filtered = all.filter(m => inboxUiState.filterStatus === 'all' || m.status === inboxUiState.filterStatus);

  return head('Gestión docente', 'Buzón docente de consultas', 'Responde dudas privadas enviadas por los estudiantes sin exponer conversaciones a terceros.') +
    `<div class="tabs" style="margin-bottom:14px;">
      <button type="button" class="${inboxUiState.filterStatus === 'all' ? 'active' : ''}" data-act="inboxfilter:all">Todas (${all.length})</button>
      <button type="button" class="${inboxUiState.filterStatus === 'pendiente' ? 'active' : ''}" data-act="inboxfilter:pendiente">Pendientes (${pendingCount})</button>
      <button type="button" class="${inboxUiState.filterStatus === 'respondido' ? 'active' : ''}" data-act="inboxfilter:respondido">Respondidas (${all.length - pendingCount})</button>
    </div>
    <div class="stack">
      ${filtered.length ? filtered.map(m => renderInboxThreadCard(m, true)).join('') : '<div class="empty">No hay consultas en este filtro.</div>'}
    </div>`;
}
