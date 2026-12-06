// ==============================================================================
// ELECTROMAX - PANEL DOCENTE, EDITOR VISUAL DE BLOQUES, BIBLIOTECA Y LOGOTIPOS
// ==============================================================================

const BLOCK_TYPE_DEFS = [
  { type: 'heading', label: 'Título / Subtítulo', icon: 'H' },
  { type: 'richtext', label: 'Texto enriquecido', icon: '¶' },
  { type: 'image', label: 'Imagen', icon: '🖼' },
  { type: 'infographic', label: 'Infografía', icon: '📊' },
  { type: 'gallery', label: 'Galería fotográfica', icon: '🗂' },
  { type: 'diagram', label: 'Esquema eléctrico', icon: '∿' },
  { type: 'table', label: 'Tabla de datos', icon: '⊞' },
  { type: 'spreadsheet', label: 'Hoja de cálculo (XLS/CSV)', icon: '📗' },
  { type: 'formula', label: 'Fórmula matemática', icon: '∑' },
  { type: 'pdf', label: 'Documento PDF', icon: '📄' },
  { type: 'file', label: 'Archivo descargable', icon: '📎' },
  { type: 'book', label: 'Libro / Manual técnico', icon: '📚' },
  { type: 'video', label: 'Video educativo', icon: '🎬' },
  { type: 'audio', label: 'Audio explicativo', icon: '🔊' },
  { type: 'presentation', label: 'Presentación', icon: '📽' },
  { type: 'link', label: 'Enlace externo', icon: '🔗' },
  { type: 'html_embed', label: 'Módulo HTML aislado', icon: '🧩' },
  { type: 'divider', label: 'Separador visual', icon: '―' },
  { type: 'model3d', label: 'Componente 3D', icon: '🧊' },
  { type: 'simulator', label: 'Simulador nativo', icon: '⚡' },
  { type: 'calculator', label: 'Calculadora eléctrica', icon: '🧮' },
  { type: 'game', label: 'Juego interactivo', icon: '🎮' },
  { type: 'crossword', label: 'Crucigrama', icon: '✍' },
  { type: 'wordsearch', label: 'Sopa de letras', icon: '🔎' },
  { type: 'puzzle', label: 'Rompecabezas', icon: '🧩' },
  { type: 'quiz_random', label: 'Preguntas aleatorias', icon: '🎲' },
  { type: 'quiz_bank', label: 'Banco de preguntas', icon: '❓' },
  { type: 'animacion_html', label: 'Animación interactiva', icon: '✨' },
  { type: 'ext_lab', label: 'Laboratorio externo', icon: '🌐' },
  { type: 'challenge', label: 'Reto técnico', icon: '★' },
  { type: 'reflection_prompt', label: 'Reflexión técnica', icon: '💭' },
  { type: 'project_access', label: 'Mi producción (Entrega)', icon: '📁' }
];

// Catálogo compacto por apartado para "+ Agregar contenido" (Sección 3)
const SECTION_CONTENT_TYPES = {
  aprende: [
    ['heading', 'Título / Subtítulo', 'H'],
    ['richtext', 'Texto enriquecido', '¶'],
    ['image', 'Imagen', '🖼'],
    ['infographic', 'Infografía', '📊'],
    ['gallery', 'Galería fotográfica', '🗂'],
    ['pdf', 'Guía PDF', '📄'],
    ['book', 'Libro', '📚'],
    ['file', 'Documento', '📎'],
    ['presentation', 'Presentación', '📽'],
    ['spreadsheet', 'Hoja de cálculo', '📗'],
    ['video', 'Video', '🎬'],
    ['audio', 'Audio', '🔊'],
    ['table', 'Tabla', '⊞'],
    ['formula', 'Fórmula', '∑'],
    ['diagram', 'Esquema eléctrico', '∿'],
    ['link', 'Enlace', '🔗'],
    ['html_embed', 'HTML interactivo', '🧩']
  ],
  experimenta: [
    ['html_embed', 'Simulador HTML personalizado', '🧩'],
    ['animacion_html', 'Animación interactiva', '✨'],
    ['simulator', 'Simulador nativo', '⚡'],
    ['calculator', 'Calculadora', '🧮'],
    ['ext_lab', 'Laboratorio externo', '🌐'],
    ['video', 'Video experimental', '🎬'],
    ['diagram', 'Esquema', '∿'],
    ['link', 'Enlace', '🔗'],
    ['file', 'Documento de orientación', '📎'],
    ['richtext', 'Texto explicativo', '¶']
  ],
  desafiate: [
    ['quiz_random', 'Preguntas aleatorias', '🎲'],
    ['quiz_bank', 'Banco de preguntas', '❓'],
    ['game', 'Juego educativo', '🎮'],
    ['crossword', 'Crucigrama', '✍'],
    ['wordsearch', 'Sopa de letras', '🔎'],
    ['puzzle', 'Rompecabezas', '🧩'],
    ['challenge', 'Reto técnico', '★'],
    ['html_embed', 'Módulo HTML personalizado', '🧩'],
    ['richtext', 'Instrucciones', '¶'],
    ['file', 'Archivo', '📎'],
    ['project_access', 'Envío de tareas y proyectos', '📁']
  ]
};

const GLOSSARY_TERMS = [
  { id: 'gl_v', term: 'Tensión eléctrica (V)', cat: 'Magnitudes', sym: 'V (Voltio)', def: 'Diferencia de potencial eléctrico entre dos puntos que impulsa el flujo de carga.', formula: 'V = I · R', example: 'En una red domiciliaria monofásica de Bolivia, la tensión nominal entre fase y neutro es 220 V.' },
  { id: 'gl_i', term: 'Corriente eléctrica (I)', cat: 'Magnitudes', sym: 'A (Amperio)', def: 'Flujo neto de carga eléctrica que atraviesa la sección de un conductor por unidad de tiempo.', formula: 'I = V / R', example: 'Una ducha eléctrica de 4400 W a 220 V demanda una corriente aproximada de 20 A.' },
  { id: 'gl_r', term: 'Resistencia eléctrica (R)', cat: 'Magnitudes', sym: 'Ω (Ohmio)', def: 'Oposición que presenta un material o componente al paso de la corriente eléctrica.', formula: 'R = ρ · L / S', example: 'Una resistencia de 330 Ω en serie con un LED limita la corriente para evitar que se queme.' },
  { id: 'gl_p', term: 'Potencia activa (P)', cat: 'CA / Industrial', sym: 'W / kW', def: 'Potencia que se transforma efectivamente en trabajo mecánico, luz o calor.', formula: 'P = V · I · cos φ', example: 'Un motor trifásico con P = 2,2 kW entrega energía mecánica útil al eje de una bomba de agua.' },
  { id: 'gl_fp', term: 'Factor de potencia (cos φ)', cat: 'CA / Industrial', sym: '0 a 1', def: 'Relación entre la potencia activa P y la potencia aparente S en corriente alterna.', formula: 'cos φ = P / S', example: 'Instalar un banco de capacitores corrige el factor de potencia de 0,72 a 0,95 y reduce pérdidas.' },
  { id: 'gl_itm', term: 'Interruptor termomagnético', cat: 'Protecciones', sym: 'In · Curva B/C', def: 'Protege conductores contra sobrecargas sostenidas (bimetal) y cortocircuitos (bobina magnética).', formula: 'Ib ≤ In ≤ Iz', example: 'Un circuito de tomacorrientes con conductor de 2,5 mm² se protege con un termomagnético curva C de 16 A.' },
  { id: 'gl_id', term: 'Interruptor diferencial', cat: 'Protecciones', sym: '30 mA', def: 'Detecta fugas de corriente a tierra y desconecta rápidamente para proteger la vida humana.', formula: 'IΔ = |Ifase − Ineutro| ≥ 30 mA', example: 'Si una carcasa metálica presenta fuga de corriente, el diferencial dispara en menos de 40 ms.' },
  { id: 'gl_pe', term: 'Puesta a tierra', cat: 'Seguridad', sym: 'PE (Verde/Amarillo)', def: 'Conexión eléctrica directa con tierra física para derivar corrientes de falla de carcasas metálicas.', formula: 'Rt ≤ 5 Ω (referencia)', example: 'Una jabalina Copperweld conectada a la barra PE deriva fallas de aislamiento de tableros metálicos.' },
  { id: 'gl_conm', term: 'Conmutador escalera', cat: 'Instalaciones', sym: '3 bornes (C + 2 viajeros)', def: 'Dispositivo que permite controlar una luminaria desde dos puntos distintos mediante cables viajeros.', formula: '2 conmutadores SPDT', example: 'Permite encender una luz al pie de una escalera y apagarla al llegar al segundo piso.' },
  { id: 'gl_dv', term: 'Caída de tensión (ΔV)', cat: 'Instalaciones', sym: 'V / %', def: 'Pérdida de voltaje a lo largo de un conductor debido a su resistencia eléctrica y la corriente de carga.', formula: 'ΔV = 2 · L · I · ρ / S', example: 'En circuitos interiores la caída de tensión suele limitarse al 3 % para iluminación y 5 % en fuerza.' },
  { id: 'gl_joule', term: 'Efecto Joule', cat: 'Física eléctrica', sym: 'Q = I²·R·t', def: 'Transformación irreversible de energía eléctrica en energía térmica al circular corriente por una resistencia.', formula: 'Q = I² · R · t', example: 'Explica tanto el funcionamiento de un horno resistivo como el calentamiento peligroso de empalmes flojos.' },
  { id: 'gl_pwm', term: 'Modulación PWM', cat: 'Domótica', sym: 'Duty %', def: 'Técnica que regula el valor medio de tensión variando el ancho del pulso activo a alta frecuencia.', formula: 'Vmed = Vmax · (Ton / T)', example: 'Con Arduino analogWrite(pin, 128) se aplica un ciclo de trabajo del 50 % para regular brillo LED.' }
];

let glossaryUiState = {
  alpha: 'ALL',
  cat: 'ALL',
  editMode: false,
  editingId: ''
};

function getGlossaryTerms() {
  if (typeof db !== 'undefined' && db) {
    if (!Array.isArray(db.glossaryTerms) || !db.glossaryTerms.length) {
      db.glossaryTerms = GLOSSARY_TERMS.map(g => ({ imageMediaId: '', ...g }));
    }
    return db.glossaryTerms;
  }
  return GLOSSARY_TERMS.map(g => ({ imageMediaId: '', ...g }));
}

function normalizeFirstLetter(str) {
  const clean = String(str || '').trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
  const ch = clean.charAt(0);
  return /[A-Z]/.test(ch) ? ch : '#';
}

let editorState = {
  actId: '',
  section: 'aprende',
  editingBlockId: null,
  pickerOpenSec: null,
  showArchived: false,
  activityEditMode: false,
  organizeActivities: false,
  gestionTab: 'resumen',
  configTab: 'branding',
  coverDraftId: ''
};

let mediaUiState = {
  search: '',
  kind: 'all',
  course: 'all',
  records: [],
  loaded: false,
  uploadPct: 0,
  uploadLabel: ''
};

// Clasificación automática semántica por tipo de recurso (Sección 3)
const RESOURCE_TYPE_CATALOG = [
  // APRENDE
  { id: 'guia', group: 'Aprende', label: 'Guía de aprendizaje', defaultSection: 'aprende', blockType: 'pdf', libCat: 'guia' },
  { id: 'pdf', group: 'Aprende', label: 'Documento PDF', defaultSection: 'aprende', blockType: 'pdf', libCat: 'doc' },
  { id: 'file', group: 'Aprende', label: 'Documento (Word / Archivo descargable)', defaultSection: 'aprende', blockType: 'file', libCat: 'doc' },
  { id: 'infographic', group: 'Aprende', label: 'Infografía', defaultSection: 'aprende', blockType: 'infographic', libCat: 'infographic' },
  { id: 'image', group: 'Aprende', label: 'Imagen educativa', defaultSection: 'aprende', blockType: 'image', libCat: 'infographic' },
  { id: 'richtext', group: 'Aprende', label: 'Explicación técnica', defaultSection: 'aprende', blockType: 'richtext', libCat: 'guia' },
  { id: 'video', group: 'Aprende', label: 'Video educativo', defaultSection: 'aprende', blockType: 'video', libCat: 'video' },
  { id: 'audio', group: 'Aprende', label: 'Audio explicativo', defaultSection: 'aprende', blockType: 'audio', libCat: 'audio' },
  { id: 'presentation', group: 'Aprende', label: 'Presentación (PPT / PPTX)', defaultSection: 'aprende', blockType: 'presentation', libCat: 'presentation' },
  { id: 'table', group: 'Aprende', label: 'Tabla de datos', defaultSection: 'aprende', blockType: 'table', libCat: 'doc' },
  { id: 'spreadsheet', group: 'Aprende', label: 'Hoja de cálculo (XLS / XLSX / CSV)', defaultSection: 'aprende', blockType: 'spreadsheet', libCat: 'spreadsheet' },
  { id: 'diagram', group: 'Aprende', label: 'Esquema eléctrico', defaultSection: 'aprende', blockType: 'diagram', libCat: 'diagram' },
  { id: 'formula', group: 'Aprende', label: 'Fórmula matemática', defaultSection: 'aprende', blockType: 'formula', libCat: 'doc' },
  { id: 'link', group: 'Aprende', label: 'Enlace educativo', defaultSection: 'aprende', blockType: 'link', libCat: 'link' },
  // EXPERIMENTA
  { id: 'simulator', group: 'Experimenta', label: 'Simulador eléctrico interactivo', defaultSection: 'experimenta', blockType: 'simulator', defaultRefId: 'ohm', libCat: 'doc' },
  { id: 'animacion_html', group: 'Experimenta', label: 'Animación interactiva (HTML / Multimedia)', defaultSection: 'experimenta', blockType: 'html_embed', libCat: 'doc' },
  { id: 'html_sim', group: 'Experimenta', label: 'Módulo HTML de experimentación (sandbox)', defaultSection: 'experimenta', blockType: 'html_embed', libCat: 'doc' },
  { id: 'ext_lab', group: 'Experimenta', label: 'Laboratorio externo', defaultSection: 'experimenta', blockType: 'link', libCat: 'link' },
  { id: 'calculator', group: 'Experimenta', label: 'Calculadora vinculada con la actividad', defaultSection: 'experimenta', blockType: 'calculator', defaultRefId: 'ohm_any', libCat: 'doc' },
  // DESAFÍATE
  { id: 'game', group: 'Desafíate', label: 'Juego educativo interactivo', defaultSection: 'desafiate', blockType: 'game', defaultRefId: 'faults', libCat: 'guia' },
  { id: 'crossword', group: 'Desafíate', label: 'Crucigrama técnico', defaultSection: 'desafiate', blockType: 'game', defaultRefId: 'crossword', libCat: 'guia' },
  { id: 'wordsearch', group: 'Desafíate', label: 'Sopa de letras eléctrica', defaultSection: 'desafiate', blockType: 'game', defaultRefId: 'wordsearch', libCat: 'guia' },
  { id: 'quiz_bank', group: 'Desafíate', label: 'Banco de preguntas', defaultSection: 'desafiate', blockType: 'challenge', libCat: 'guia' },
  { id: 'challenge', group: 'Desafíate', label: 'Reto técnico', defaultSection: 'desafiate', blockType: 'challenge', libCat: 'guia' },
  { id: 'html_game', group: 'Desafíate', label: 'Módulo HTML de juego educativo (sandbox)', defaultSection: 'desafiate', blockType: 'html_embed', libCat: 'guia' },
  { id: 'project_access', group: 'Desafíate', label: 'Solicitud de tarea o proyecto (Mi producción)', defaultSection: 'desafiate', blockType: 'project_access', libCat: 'guia' },
  // BIBLIOTECA
  { id: 'book', group: 'Biblioteca', label: 'Libro de consulta', defaultSection: 'library', blockType: 'book', libCat: 'libro' },
  { id: 'manual', group: 'Biblioteca', label: 'Manual técnico', defaultSection: 'library', blockType: 'book', libCat: 'manual' },
  { id: 'general_ref', group: 'Biblioteca', label: 'Material de consulta general', defaultSection: 'library', blockType: 'file', libCat: 'doc' }
];

function getSuggestedSectionForResource(resKind) {
  const entry = RESOURCE_TYPE_CATALOG.find(r => r.id === resKind || r.blockType === resKind);
  if (entry) return entry;
  return { id: resKind || 'pdf', group: 'Aprende', label: 'Documento PDF', defaultSection: 'aprende', blockType: 'pdf', libCat: 'doc' };
}

let resourceHubState = {
  course: '',
  allParallels: true,
  parallels: ['A'],
  resKind: 'pdf',
  section: 'aprende',
  manualSection: false,
  actId: '',
  blockType: 'pdf',
  refId: '',
  title: '',
  desc: '',
  url: '',
  mediaId: '',
  thumbMediaId: '',
  allowDownload: true,
  published: true,
  addToLibrary: false,
  draftFiles: [],
  draftUpload: null
};

let brandDraft = {
  escuelaLogoLight: null,
  escuelaLogoDark: null,
  appLogoLight: null,
  appLogoDark: null,
  meta: {}
};

function makeUniqueId(prefix = 'id') {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
}

// Inicializa el contenedor de bloques adicionales sin duplicar las tarjetas curriculares base
function ensureActivityBlocks(act) {
  if (!act.blocks || typeof act.blocks !== 'object') {
    act.blocks = {
      aprende: [],
      experimenta: [],
      desafiate: []
    };
  }
  ['aprende', 'experimenta', 'desafiate'].forEach(sec => {
    if (!Array.isArray(act.blocks[sec])) act.blocks[sec] = [];
  });
  return act.blocks;
}

function getSelectedEditorActivity(courseKey = getActiveCourse()) {
  const list = getCourseActivities(courseKey, true);
  let act = list.find(a => a.id === editorState.actId) || list.find(a => !a.archived) || list[0];
  if (act) editorState.actId = act.id;
  return act || null;
}

// ---------- Refresco asíncrono de caché multimedia desde IndexedDB ----------
async function refreshMediaList(rerender = false) {
  mediaUiState.records = await ElectroMediaDB.list();
  mediaUiState.loaded = true;
  if (rerender && typeof currentSession !== 'undefined' && currentSession) {
    render();
  }
}

// ==============================================================================
// 1. GESTIÓN DE CONTENIDOS Y EDITOR VISUAL (Sección 5 + Sección 2 ordenamiento)
// ==============================================================================
function renderRichTextToolbar(targetId) {
  return `<div class="rte-toolbar" role="toolbar" aria-label="Formato de texto enriquecido">
    <button type="button" data-rte="${targetId}" data-cmd="bold" title="Negrita"><b>N</b></button>
    <button type="button" data-rte="${targetId}" data-cmd="italic" title="Cursiva"><i>K</i></button>
    <button type="button" data-rte="${targetId}" data-cmd="underline" title="Subrayado"><u>S</u></button>
    <button type="button" data-rte="${targetId}" data-cmd="formatBlock" data-val="H3" title="Título">H3</button>
    <button type="button" data-rte="${targetId}" data-cmd="formatBlock" data-val="H4" title="Subtítulo">H4</button>
    <button type="button" data-rte="${targetId}" data-cmd="insertUnorderedList" title="Lista con viñetas">• Lista</button>
    <button type="button" data-rte="${targetId}" data-cmd="insertOrderedList" title="Lista numerada">1. Lista</button>
    <button type="button" data-rte="${targetId}" data-cmd="justifyLeft" title="Alinear a la izquierda">⫷</button>
    <button type="button" data-rte="${targetId}" data-cmd="justifyCenter" title="Centrar">⫸</button>
    <button type="button" data-rte="${targetId}" data-cmd="justifyRight" title="Alinear a la derecha">⫸|</button>
    <label class="rte-color-label" title="Color de texto">
      <span>A</span>
      <input type="color" class="rte-color-pick" data-rtecolor="${targetId}" value="#51d8ed" aria-label="Color de texto">
    </label>
    <button type="button" data-rte="${targetId}" data-cmd="insertTable" title="Insertar tabla">Tabla</button>
    <button type="button" data-rte="${targetId}" data-cmd="createLink" title="Insertar enlace">🔗 Enlace</button>
    <button type="button" data-rte="${targetId}" data-cmd="insertImage" title="Insertar imagen">🖼 Imagen</button>
    <button type="button" data-rte="${targetId}" data-cmd="insertFormula" title="Insertar fórmula eléctrica">∑ Fórmula</button>
    <button type="button" data-rte="${targetId}" data-cmd="undo" title="Deshacer">↶</button>
    <button type="button" data-rte="${targetId}" data-cmd="redo" title="Rehacer">↷</button>
  </div>`;
}

function renderBlockEditorCard(act, sec, blk, idx, total) {
  const def = BLOCK_TYPE_DEFS.find(d => d.type === blk.type) || { label: blk.type, icon: '▪' };
  const mediaOpts = mediaUiState.records
    .map(m => `<option value="${esc(m.id)}" ${blk.mediaId === m.id ? 'selected' : ''}>${esc(m.title || m.name)} (${esc(m.kind)})</option>`)
    .join('');
  const linkedRec = blk.mediaId ? mediaUiState.records.find(m => m.id === blk.mediaId) : null;
  const isEditing = editorState.editingBlockId === blk.id;
  const isPublished = blk.published !== false;

  let bodyEditor = '';
  if (isEditing) {
    const isVisualImg = ['image', 'infographic', 'gallery', 'diagram'].includes(blk.type);
    const isDocFile = ['pdf', 'book', 'file', 'presentation', 'spreadsheet'].includes(blk.type);
    const isMediaAV = ['video', 'audio'].includes(blk.type);
    const isHtml = ['html_embed', 'animacion_html'].includes(blk.type);
    const isRich = ['richtext', 'table'].includes(blk.type);
    const isLink = ['link', 'ext_lab'].includes(blk.type);
    const isRefSim = blk.type === 'simulator';
    const isRefCalc = blk.type === 'calculator';
    const isRef3D = blk.type === 'model3d';
    const isGame = ['game', 'crossword', 'wordsearch', 'puzzle'].includes(blk.type);

    const needsMedia = isVisualImg || isDocFile || isMediaAV;
    const needsUrl = isLink || isHtml || isMediaAV;
    const imgRecords = mediaUiState.records.filter(m => m.kind === 'image');
    const customMods = typeof getCustomModulesList === 'function' ? getCustomModulesList('all') : [];
    const galIds = new Set(Array.isArray(blk.galleryMediaIds) ? blk.galleryMediaIds : []);
    const titleLabel = isVisualImg ? 'Título (opcional)' : (isRich ? 'Título opcional' : 'Título');

    bodyEditor = `<form class="block-edit-form" data-blkform="${esc(act.id)}:${sec}:${esc(blk.id)}">
      <div class="field"><label for="be_title">${titleLabel}</label><input id="be_title" value="${esc(blk.title || '')}" placeholder="Escribe un título descriptivo"></div>

      ${isRich ? `<div class="field">
        <label>Editor de texto enriquecido</label>
        ${renderRichTextToolbar('be_rte')}
        <div id="be_rte" class="rte-surface" contenteditable="true" data-rtesurface="1">${sanitizeRichHtml(blk.html || '<p>Escribe aquí el contenido educativo...</p>')}</div>
      </div>` : ''}

      ${needsMedia ? `<div class="grid g2">
        <div class="field">
          <label>${isVisualImg ? 'Seleccionar imagen / archivo previo' : 'Reutilizar archivo existente'} (${mediaUiState.records.length})</label>
          <select id="be_media"><option value="">— Ninguno / subir abajo —</option>${mediaOpts}</select>
          ${linkedRec ? `<small class="muted">Vinculado: <strong>${esc(linkedRec.name)}</strong> (${formatFileSize(linkedRec.size)})</small>` : ''}
        </div>
        <div class="field">
          <label>${isVisualImg ? 'Seleccionar imagen desde dispositivo' : 'Seleccionar archivo desde dispositivo'}</label>
          <div class="dropzone-box" data-dropzone="blk:${esc(act.id)}:${sec}:${esc(blk.id)}">
            <input type="file" id="be_fileup" ${isVisualImg ? 'accept="image/*"' : ''} data-blkfile="${esc(act.id)}:${sec}:${esc(blk.id)}">
            <small class="muted">Puedes arrastrar y soltar aquí</small>
          </div>
        </div>
      </div>` : ''}

      ${blk.type === 'gallery' && imgRecords.length ? `<div class="field">
        <label>Imágenes adicionales para la galería</label>
        <div style="display:flex;gap:8px;flex-wrap:wrap;padding:8px;border:1px solid var(--line);border-radius:10px;max-height:130px;overflow:auto;">
          ${imgRecords.map(im => `<label class="checkrow" style="margin:0;font-size:12px;">
            <input type="checkbox" class="be-gal-chk" value="${esc(im.id)}" ${galIds.has(im.id) ? 'checked' : ''}> ${esc(im.title || im.name)}
          </label>`).join('')}
        </div>
      </div>` : ''}

      ${isHtml ? `<div class="subpanel" style="padding:12px;margin-bottom:10px;">
        <div class="grid g2">
          <div class="field"><label for="be_htmlfile">Seleccionar archivo HTML (.html / .htm)</label>
            <input type="file" id="be_htmlfile" accept=".html,.htm,text/html" data-blkhtml="${esc(act.id)}:${sec}:${esc(blk.id)}">
            ${blk.htmlContent ? `<small class="muted">HTML cargado (${Math.round(blk.htmlContent.length / 1024)} KB · aislado en iframe sandbox)</small>` : ''}
          </div>
          <div class="field"><label for="be_ref">O elegir módulo guardado en Laboratorio</label><select id="be_ref">
            <option value="">— Usar archivo HTML o URL —</option>
            ${customMods.map(m => `<option value="${esc(m.id)}" ${blk.refId === m.id ? 'selected' : ''}>${esc(m.title)} (${m.kind === 'game' ? 'Juego' : m.kind === 'calc' ? 'Calc' : 'Sim'})</option>`).join('')}
          </select></div>
        </div>
        <div class="grid g3">
          <div class="field"><label for="be_height">Altura de visualización (px)</label><input id="be_height" type="number" min="220" max="900" value="${Number(blk.height || 440)}"></div>
          <div class="field" style="display:flex;align-items:center;padding-top:16px;">
            <label class="checkrow" style="margin:0;"><input type="checkbox" id="be_allowFs" ${blk.allowFullscreen !== false ? 'checked' : ''}> Permitir pantalla completa</label>
          </div>
          <div class="field" style="display:flex;align-items:center;padding-top:16px;">
            <label class="checkrow" style="margin:0;"><input type="checkbox" id="be_resp" ${blk.responsive !== false ? 'checked' : ''}> Adaptable</label>
          </div>
        </div>
      </div>` : ''}

      ${needsUrl ? `<div class="field"><label for="be_url">${isLink ? 'Dirección web (https://...)' : 'O dirección web externa (https://...)'}</label><input id="be_url" value="${esc(blk.url || '')}" placeholder="https://..."></div>` : ''}

      ${isGame ? `<div class="field"><label for="be_ref">Modalidad lúdica</label><select id="be_ref">
        ${typeof GAME_MODE_LIST !== 'undefined' ? GAME_MODE_LIST.map(([gid, gname]) => `<option value="${gid}" ${(blk.refId || blk.type) === gid ? 'selected' : ''}>${esc(gname)}</option>`).join('') : '<option value="faults">Detectives de circuito</option>'}
      </select></div>` : ''}

      ${isRefSim ? `<div class="field"><label for="be_ref">Simulador asignado</label><select id="be_ref">
        ${Object.entries(SIM_CATALOG).map(([k, v]) => `<option value="${k}" ${blk.refId === k ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}
        ${customMods.filter(m => m.kind !== 'game').map(m => `<option value="${esc(m.id)}" ${blk.refId === m.id ? 'selected' : ''}>[HTML] ${esc(m.title)}</option>`).join('')}
      </select></div>` : ''}
      ${isRefCalc ? `<div class="field"><label for="be_ref">Calculadora eléctrica</label><select id="be_ref">${CALCULATORS.map(c => `<option value="${c.id}" ${blk.refId === c.id ? 'selected' : ''}>${esc(c.title)} (${esc(c.badge)})</option>`).join('')}</select></div>` : ''}
      ${isRef3D ? `<div class="field"><label for="be_ref">Componente 3D</label><select id="be_ref">${Object.entries(MODELS_3D_CATALOG).map(([k, v]) => `<option value="${k}" ${blk.refId === k ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select></div>` : ''}

      ${!isRich && blk.type !== 'divider' ? `<div class="field"><label for="be_text">${blk.type === 'formula' ? 'Fórmula y explicación' : 'Descripción opcional'}</label><textarea id="be_text" rows="2">${esc(blk.text || '')}</textarea></div>` : ''}

      ${isVisualImg ? `<div class="field"><label for="be_size">Tamaño de visualización</label><select id="be_size">
        <option value="sm" ${blk.size === 'sm' ? 'selected' : ''}>Compacto</option>
        <option value="md" ${blk.size === 'md' ? 'selected' : ''}>Mediano</option>
        <option value="full" ${!blk.size || blk.size === 'full' ? 'selected' : ''}>Ancho completo</option>
      </select></div>` : ''}

      ${isDocFile ? `<div style="margin-bottom:10px;"><label class="checkrow" style="margin:0;"><input type="checkbox" id="be_allowDl" ${blk.allowDownload !== false ? 'checked' : ''}> Permitir descarga directa</label></div>` : ''}

      <details style="margin-bottom:10px;">
        <summary style="cursor:pointer;font-size:12px;font-weight:700;color:var(--muted);">Opciones de diseño y visibilidad</summary>
        <div class="grid g3" style="margin-top:8px;">
          <div class="field"><label for="be_align">Alineación</label><select id="be_align">
            <option value="left" ${blk.align === 'left' ? 'selected' : ''}>Izquierda</option>
            <option value="center" ${blk.align === 'center' ? 'selected' : ''}>Centrado</option>
            <option value="right" ${blk.align === 'right' ? 'selected' : ''}>Derecha</option>
          </select></div>
          <div class="field"><label for="be_layout">Distribución</label><select id="be_layout">
            <option value="stack" ${!blk.layout || blk.layout === 'stack' ? 'selected' : ''}>Bloque</option>
            <option value="half" ${blk.layout === 'half' ? 'selected' : ''}>Media columna</option>
          </select></div>
          <div class="field" style="display:flex;align-items:center;padding-top:16px;">
            <label class="checkrow" style="margin:0;"><input type="checkbox" id="be_pub" ${isPublished ? 'checked' : ''}> Publicado</label>
          </div>
        </div>
      </details>

      <div class="actions">
        <button type="submit" class="btn primary">Guardar</button>
        ${btn('Vista previa', `blkpreview:${sec}:${blk.id}`, 'secondary')}
        <button type="button" class="btn secondary" data-act="edblkclose">Cerrar</button>
      </div>
    </form>`;
  }

  return `<article class="blk-editor-item ${blk.hidden ? 'is-hidden-blk' : ''}" data-blk-id="${esc(blk.id)}" data-reorder-item="blk">
    <div class="spread" style="gap:8px;flex-wrap:wrap;">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <button type="button" class="drag-handle" data-drag-kind="block" data-drag-id="${esc(blk.id)}" title="Arrastrar para reordenar" aria-label="Mover bloque ${esc(blk.title || def.label)}">⋮⋮</button>
        <span class="tag">${def.icon} ${esc(def.label)}</span>
        <strong>${esc(blk.title || '(Sin título)')}</strong>
        <span class="tag ${isPublished ? 'ok' : 'lock'}">${isPublished ? 'Publicado' : 'Borrador'}</span>
        ${blk.hidden ? '<span class="tag lock">Oculto</span>' : ''}
      </div>
      <div style="display:flex;gap:5px;flex-wrap:wrap;">
        ${btn('↑', `blkmove:${sec}:${blk.id}:-1`, 'secondary', idx === 0 ? 'disabled' : '')}
        ${btn('↓', `blkmove:${sec}:${blk.id}:1`, 'secondary', idx === total - 1 ? 'disabled' : '')}
        ${btn(isEditing ? 'Cerrar' : 'Editar', `blkedit:${blk.id}`, isEditing ? 'primary' : 'secondary')}
        ${btn('Vista previa', `blkpreview:${sec}:${blk.id}`, 'secondary')}
        ${btn(isPublished ? 'Borrador' : 'Publicar', `blkpub:${sec}:${blk.id}`, 'secondary')}
        ${btn(blk.hidden ? 'Mostrar' : 'Ocultar', `blktoggle:${sec}:${blk.id}`, 'secondary')}
        ${btn('Copiar a...', `blkcopyask:${sec}:${blk.id}`, 'secondary')}
        ${btn('Duplicar', `blkdup:${sec}:${blk.id}`, 'secondary')}
        ${btn('Eliminar', `blkdelask:${sec}:${blk.id}`, 'danger')}
      </div>
    </div>
    ${bodyEditor}
  </article>`;
}

// ==============================================================================
// EDICIÓN DIRECTA EN SITIO ("Editar actividad") SIN SECCIÓN INDEPENDIENTE
// ==============================================================================
function renderInlineActivityMetaPanel(act) {
  if (!isTeacherUI() || !editorState.activityEditMode || !act) return '';
  if (!mediaUiState.loaded) refreshMediaList(true);
  editorState.actId = act.id;
  const mediaImgs = mediaUiState.records.filter(m => m.kind === 'image');
  const activeCoverId = editorState.coverDraftId || act.coverMediaId || '';
  const coverRec = activeCoverId ? mediaImgs.find(m => m.id === activeCoverId) : null;
  const coverPreviewUrl = coverRec ? ElectroMediaDB.getCachedUrl(coverRec) : '';
  return `<section class="card inline-editor-panel" style="border-color:var(--cyan);">
    <div class="spread" style="margin-bottom:10px;flex-wrap:wrap;gap:8px;">
      <div>
        <span class="tag now">Modo edición directa · ID ${esc(act.id)}</span>
        <span class="tag ${act.published === false ? 'lock' : 'ok'}" style="margin-left:6px;">${act.published === false ? 'Borrador' : 'Publicado'}</span>
        <small class="muted" style="margin-left:8px;">Edita portada, título, bloques y entregas directamente sin salir de la actividad.</small>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        ${btn('Vista previa del estudiante', 'role', 'secondary')}
        ${btn(act.published === false ? 'Publicar actividad' : 'Pasar a borrador', 'actpub:' + act.id, 'secondary')}
        ${btn('Duplicar', 'actdup:' + act.id, 'secondary')}
        ${btn('Archivar', 'actarchask:' + act.id, 'danger')}
        ${btn('Finalizar edición', 'toggleactedit', 'primary')}
      </div>
    </div>
    <form id="activityMetaForm" data-actid="${esc(act.id)}">
      <div class="grid g2">
        <div class="field"><label for="ea_title">Título de la actividad *</label><input id="ea_title" required value="${esc(act.t)}"></div>
        <div class="field"><label for="ea_cap">Capacidad priorizada</label><select id="ea_cap">
          ${Object.values(CAPACITIES).map(c => `<option value="${c.id}" ${act.capacity === c.id ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}
        </select></div>
      </div>
      <div class="field"><label for="ea_sub">Descripción / Contenido curricular *</label><input id="ea_sub" required value="${esc(act.sub)}"></div>
      <div class="grid g3" style="margin-top:6px;align-items:end;">
        <div class="field"><label for="ea_coverMedia">Portada (archivos guardados)</label><select id="ea_coverMedia">
          <option value="">— Ilustración SVG predeterminada —</option>
          ${mediaImgs.map(m => `<option value="${esc(m.id)}" ${activeCoverId === m.id ? 'selected' : ''}>${esc(m.title || m.name)}</option>`).join('')}
        </select></div>
        <div class="field">
          <label for="ea_coverUpload">O subir imagen de portada</label>
          <input type="file" id="ea_coverUpload" accept=".jpg,.jpeg,.png,.webp,.svg,image/*" data-actcover="${esc(act.id)}">
        </div>
        <div class="field">
          <label>Vista previa de portada</label>
          <div class="cover-preview-mini">
            ${coverPreviewUrl
              ? `<img src="${esc(coverPreviewUrl)}" alt="Portada seleccionada" style="max-height:56px;max-width:110px;border-radius:8px;object-fit:cover;border:1px solid var(--line);"> <small class="muted">${esc(coverRec?.name || 'Lista')}</small>`
              : '<small class="muted">Ilustración SVG técnica predeterminada</small>'}
          </div>
        </div>
      </div>
      <details>
        <summary style="cursor:pointer;font-weight:700;font-size:13px;color:var(--cyan);margin-bottom:10px;">Opciones curriculares adicionales (simulador base, fecha, propósito, reto, reflexión y visibilidad)</summary>
        <div class="grid g3">
          <div class="field"><label for="ea_sim">Simulador principal</label><select id="ea_sim">
            ${Object.entries(SIM_CATALOG).map(([k, v]) => `<option value="${k}" ${act.simType === k ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}
          </select></div>
          <div class="field"><label for="ea_date">Fecha orientativa</label><input id="ea_date" value="${esc(act.date || '')}" placeholder="Ej. 12–16 abril"></div>
          <div class="field"><label for="ea_pub">Visibilidad para estudiantes</label><select id="ea_pub">
            <option value="published" ${act.published !== false ? 'selected' : ''}>Publicado</option>
            <option value="draft" ${act.published === false ? 'selected' : ''}>Borrador</option>
          </select></div>
          <div class="field"><label for="ea_color">Color</label><input id="ea_color" type="color" value="${esc(act.color || '#51d8ed')}" style="height:40px;padding:4px;"></div>
        </div>
        <div class="grid g2">
          <div class="field"><label for="ea_challenge">Propósito formativo</label><input id="ea_challenge" value="${esc(act.challenge || '')}"></div>
          <div class="field"><label for="ea_product">Producto / reto sugerido</label><input id="ea_product" value="${esc(act.product || '')}"></div>
          <div class="field"><label for="ea_example">Ejemplo contextualizado</label><input id="ea_example" value="${esc(act.example || '')}"></div>
          <div class="field"><label for="ea_reflect">Pregunta de reflexión técnica</label><input id="ea_reflect" value="${esc(act.reflect || '')}"></div>
        </div>
      </details>
      <div class="actions" style="margin-top:8px;">
        <button type="submit" class="btn primary">Guardar cambios</button>
        ${btn('Publicar cambios', 'edpublishsave', 'secondary')}
        ${btn('Guardar como borrador', 'edsavedraft', 'secondary')}
        ${btn('Cancelar', 'canceledit', 'secondary')}
        ${btn('Finalizar edición', 'toggleactedit', 'secondary')}
      </div>
    </form>
  </section>`;
}

function renderInlineSectionBlocksPanel(act, sec) {
  if (!isTeacherUI() || !editorState.activityEditMode || !act) return '';
  ensureActivityBlocks(act);
  editorState.actId = act.id;
  editorState.section = sec;
  const blocks = act.blocks?.[sec] || [];
  const trash = (act.archivedBlocks || []).map((tb, ti) => ({ tb, ti })).filter(x => x.tb.section === sec);
  const pickerOpen = editorState.pickerOpenSec === sec;
  const curatedTypes = SECTION_CONTENT_TYPES[sec] || SECTION_CONTENT_TYPES.aprende;

  return `<section class="subpanel inline-blocks-editor" style="margin-top:16px;border-color:var(--cyan);">
    <div class="spread" style="margin-bottom:10px;flex-wrap:wrap;gap:8px;">
      <div>
        <div class="eyebrow">Bloques educativos de ${sec.toUpperCase()}</div>
        <small class="muted">Edita, ordena, oculta, duplica o añade nuevos contenidos directamente en esta sección.</small>
      </div>
      <span class="tag">${blocks.length} bloques</span>
    </div>
    <div class="stack" id="blkListContainer" data-reorder-list="block" style="margin-bottom:12px;">
      ${blocks.length ? blocks.map((b, bi) => renderBlockEditorCard(act, sec, b, bi, blocks.length)).join('') : '<div class="note">Sin bloques en este apartado todavía.</div>'}
    </div>
    <div class="spread" style="gap:8px;flex-wrap:wrap;">
      ${btn(pickerOpen ? 'Cerrar selector de contenido' : '+ Agregar contenido', `toggleblkpicker:${sec}`, 'primary')}
      <label class="btn secondary" style="cursor:pointer;margin:0;" title="Sube uno o varios archivos directamente aquí">
        ${icon('upload', 15)} Subir archivo(s) rápido aquí
        <input type="file" multiple class="hidden" data-blkdirectup="${esc(act.id)}:${sec}">
      </label>
    </div>
    ${pickerOpen ? `<div class="subpanel" style="margin-top:10px;padding:12px;border-color:var(--cyan);">
      <div class="eyebrow" style="margin-bottom:8px;">Selecciona el tipo de contenido para ${sec.toUpperCase()}</div>
      <div class="blk-palette">
        ${curatedTypes.map(([bType, bLabel, bIcon]) => `<button type="button" class="btn secondary blk-add-chip" data-act="blkadd:${sec}:${bType}">${bIcon} ${esc(bLabel)}</button>`).join('')}
      </div>
    </div>` : ''}
    ${trash.length ? `<details style="margin-top:10px;">
      <summary style="cursor:pointer;font-size:13px;font-weight:700;color:var(--amber);">Papelera recuperable de ${sec.toUpperCase()} (${trash.length})</summary>
      <div class="stack" style="margin-top:8px;">
        ${trash.map(({ tb, ti }) => `<div class="subpanel spread" style="padding:10px;">
          <div><strong>${esc(tb.block?.title || tb.block?.type || 'Recurso')}</strong><br><small class="muted">Eliminado el ${esc((tb.deletedAt || '').slice(0, 10))}</small></div>
          <div style="display:flex;gap:6px;">
            ${btn('Recuperar', `blkrestore:${ti}`, 'secondary')}
            ${btn('Borrar definitivo', `blkpurge:${ti}`, 'danger')}
          </div>
        </div>`).join('')}
      </div>
    </details>` : ''}
  </section>`;
}

// ==============================================================================
// 2. BIBLIOTECA MULTIMEDIA CENTRAL (IndexedDB · Sección 6)
// ==============================================================================
function resolveMediaSenderName(r) {
  if (!r) return '';
  if (r.uploadedByName) return r.uploadedByName;
  if (r.ownerProfileId && typeof getUserFullNameByProfileId === 'function') {
    const n = getUserFullNameByProfileId(r.ownerProfileId);
    if (n && n !== 'Estudiante') return n;
  }
  if (typeof db !== 'undefined' && Array.isArray(db.productionFiles) && Array.isArray(db.productions)) {
    const pf = db.productionFiles.find(f => f && f.mediaId === r.id);
    if (pf) {
      const prod = db.productions.find(p => p && p.id === pf.productionId);
      if (prod?.ownerProfileId && typeof getUserFullNameByProfileId === 'function') {
        return getUserFullNameByProfileId(prod.ownerProfileId);
      }
    }
  }
  if (r.uploadedBy && typeof db !== 'undefined' && db.users?.[r.uploadedBy]) {
    if (typeof getUserFullName === 'function') return getUserFullName(db.users[r.uploadedBy]);
    return db.users[r.uploadedBy].name || r.uploadedBy;
  }
  return r.uploadedBy || '';
}

function teacherMedia() {
  if (!teacherGuard()) return accessDeniedTeacher();
  if (!mediaUiState.loaded) refreshMediaList(true);

  const q = mediaUiState.search.trim().toLowerCase();
  const filtered = mediaUiState.records.filter(r => {
    if (mediaUiState.kind !== 'all' && r.kind !== mediaUiState.kind) return false;
    if (mediaUiState.course !== 'all' && r.course !== 'all' && r.course !== mediaUiState.course) return false;
    if (!q) return true;
    const sender = resolveMediaSenderName(r);
    return `${r.title || ''} ${r.name} ${r.desc || ''} ${r.topic || ''} ${r.kind} ${sender}`.toLowerCase().includes(q);
  });

  const totalBytes = mediaUiState.records.reduce((s, r) => s + Number(r.size || 0), 0);

  return head(
    'Gestión docente',
    'Repositorio de archivos reutilizables',
    'Visualiza, descarga o limpia archivos guardados localmente en IndexedDB. Para incorporar nuevos materiales, ingresa directamente a la actividad y activa el modo de edición.'
  ) +
  `<section class="card">
    <div class="spread" style="flex-wrap:wrap;gap:10px;">
      <div>
        <h2 style="margin:0;">Archivos conservados para reutilizar en actividades</h2>
        <small class="muted">Todos los documentos, imágenes, videos, audios y recursos previos se conservan aquí para vincularlos desde Aprende, Experimenta o Desafíate sin volver a subirlos.</small>
      </div>
      <span class="pill">${mediaUiState.records.length} archivos · ${formatFileSize(totalBytes)} en IndexedDB</span>
    </div>
    <div class="actions" style="margin-top:10px;">
      ${btn('Ir a Actividades para agregar contenido', 'nav:class', 'primary')}
    </div>
  </section>

  <section class="card">
    <div class="grid g3" style="margin-bottom:14px;">
      <div class="field" style="margin:0;"><label for="mediaSearch">Buscar recurso</label><input id="mediaSearch" type="search" value="${esc(mediaUiState.search)}" placeholder="Título, nombre, estudiante o temática..."></div>
      <div class="field" style="margin:0;"><label for="mediaFilterKind">Tipo de archivo</label><select id="mediaFilterKind">
        <option value="all">Todos los tipos</option>
        ${Object.entries(MEDIA_ALLOWED_TYPES).map(([k, sp]) => `<option value="${k}" ${mediaUiState.kind === k ? 'selected' : ''}>${esc(sp.label)}</option>`).join('')}
      </select></div>
      <div class="field" style="margin:0;"><label for="mediaFilterCourse">Curso</label><select id="mediaFilterCourse">
        <option value="all">Todos</option>
        ${Object.entries(COURSES).map(([k, c]) => `<option value="${k}" ${mediaUiState.course === k ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}
      </select></div>
    </div>

    ${filtered.length
      ? `<div class="grid g3">
          ${filtered.map(r => {
            const url = ElectroMediaDB.getCachedUrl(r);
            const senderName = resolveMediaSenderName(r);
            const linkedPf = (typeof db !== 'undefined' && Array.isArray(db.productionFiles)) ? db.productionFiles.find(f => f && f.mediaId === r.id) : null;
            const linkedProd = (linkedPf && typeof getProductionById === 'function') ? getProductionById(linkedPf.productionId) : null;
            const hasGrade = linkedProd && linkedProd.grade !== undefined && linkedProd.grade !== null && linkedProd.grade !== '';
            const thumb = r.kind === 'image' && url
              ? `<img src="${url}" alt="${esc(r.title || r.name)}" class="media-thumb" data-act="zoomimg:${esc(url)}:${esc(r.title || r.name)}">`
              : `<div class="media-icon-box">${esc(r.ext?.toUpperCase() || r.kind.toUpperCase())}</div>`;
            return `<article class="card" style="padding:14px;background:var(--panel2);box-shadow:none;">
              ${thumb}
              <div class="spread" style="margin-top:10px;gap:6px;"><span class="tag">${esc(r.kind)}</span><span class="tag ${r.published === false ? 'lock' : 'ok'}">${r.published === false ? 'Borrador' : 'Publicado'}</span>${hasGrade ? `<span class="tag ${Number(linkedProd.grade) >= 51 ? 'ok' : 'lock'}">Nota: ${esc(String(linkedProd.grade))}/100</span>` : ''}<small class="muted">${formatFileSize(r.size)}</small></div>
              <h3 style="margin-top:6px;word-break:break-word;">${esc(r.title || r.name)}</h3>
              ${senderName ? `<div style="margin:4px 0;"><span class="tag" style="border-color:rgba(81,216,237,.45);color:var(--cyan);">Enviado por: ${esc(senderName)}</span></div>` : ''}
              ${r.title && r.title !== r.name ? `<small class="muted" style="display:block;">Archivo: ${esc(r.name)}</small>` : ''}
              ${r.desc ? `<p style="margin:4px 0 6px;font-size:13px;">${esc(r.desc)}</p>` : ''}
              <small class="muted">${esc(r.course === 'all' ? 'Todos los cursos' : (COURSES[r.course]?.short || r.course))}${r.topic ? ' · ' + esc(r.topic) : ''}${r.allowDownload === false ? ' · Solo lectura' : ''}</small>
              <div class="actions" style="margin-top:10px;">
                ${linkedProd ? btn(hasGrade ? `Calificar (${linkedProd.grade}/100)` : 'Calificar nota', `openprod:${linkedProd.id}`, 'primary') : ''}
                ${btn('Ver recurso', `mediapreview:${r.id}`, 'secondary')}
                ${btn('Descargar', `mediadownload:${r.id}`, 'secondary')}
                ${btn('Eliminar', `mediadelask:${r.id}`, 'danger')}
              </div>
            </article>`;
          }).join('')}
        </div>`
      : '<div class="empty">No hay archivos multimedia cargados en esta selección.</div>'}
  </section>`;
}

// ==============================================================================
// 3. ADAPTACIÓN INTELIGENTE DE LOGOTIPOS (Sección 7)
// ==============================================================================
function resolveThemeLogo(kind, theme = db.theme) {
  const b = getBrand();
  if (kind === 'escuela') {
    if (theme === 'light') return b.escuelaLogoLight || b.escuelaLogo || defaultBranding.escuelaLogo;
    return b.escuelaLogoDark || b.escuelaLogo || b.escuelaLogoLight || defaultBranding.escuelaLogo;
  }
  if (theme === 'light') return b.appLogoLight || b.appLogo || defaultBranding.appLogo;
  return b.appLogoDark || b.appLogo || b.appLogoLight || defaultBranding.appLogo;
}

function teacherBranding() {
  if (!teacherGuard()) return accessDeniedTeacher();
  const b = getBrand();
  const curSize = Number(b.logoSize || 46);
  const unmasked = Boolean(b.logoUnmasked);

  const logoCard = (slotKey, title, subtitle, curSrc, metaKey) => {
    const draft = brandDraft[slotKey];
    const previewSrc = draft ? draft.dataUrl : curSrc;
    const meta = draft || brandDraft.meta[metaKey];
    return `<article class="card" style="background:var(--panel2);box-shadow:none;">
      <div class="spread"><strong>${esc(title)}</strong>${meta ? `<span class="tag now">${meta.width}×${meta.height} · ${esc(meta.shape)}</span>` : ''}</div>
      <small class="muted">${esc(subtitle)}</small>
      <div class="logo-preview-stage ${slotKey.includes('Dark') ? 'stage-dark' : 'stage-light'}">
        <img src="${esc(previewSrc)}" alt="${esc(title)}" style="max-height:${curSize}px;max-width:100%;object-fit:contain;border-radius:${unmasked ? '0' : '10px'};">
      </div>
      ${meta ? `<small class="muted" style="display:block;margin-bottom:8px;">Relación ${meta.ratio}:1 · ${meta.isJpg ? 'JPG (fondo conservado)' : (meta.hasTransparency ? 'Con transparencia' : 'Sin transparencia')}${meta.trimmed ? ' · Márgenes transparentes recortados' : ''}</small>` : ''}
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <input type="file" id="up_${slotKey}" data-logoslot="${slotKey}" accept=".png,.jpg,.jpeg,.svg,.webp,image/png,image/jpeg,image/svg+xml,image/webp" class="hidden">
        <label for="up_${slotKey}" class="btn secondary" style="cursor:pointer;">${icon('upload', 15)} Seleccionar archivo</label>
        ${draft ? btn('Descartar vista previa', `branddiscard:${slotKey}`, 'secondary') : ''}
      </div>
    </article>`;
  };

  return head(
    'Administración',
    'Identidad visual y logotipos inteligentes',
    'Ajuste independiente para institución y plataforma, modos claro y oscuro, detección de proporción y conservación fiel de fondos JPG o transparencias.'
  ) +
  `<section class="card">
    <div class="spread" style="flex-wrap:wrap;gap:10px;margin-bottom:14px;">
      <div>
        <h2>Adaptación de logotipos</h2>
        <small class="muted">Compatible con PNG, JPG, JPEG, SVG sanitizado y WebP · Emplea <code>object-fit: contain</code> sin deformar.</small>
      </div>
      <label class="checkrow" style="margin:0;">
        <input type="checkbox" id="brandTrimAlpha" ${b.logoTrimAlpha ? 'checked' : ''}> Recortar márgenes transparentes en PNG/WebP (nunca altera JPG)
      </label>
    </div>

    <div class="grid g2" style="margin-bottom:14px;">
      <div class="field">
        <label for="brandLogoSize">Tamaño visual de logotipos en menú y acceso: <output id="brandLogoSizeOut">${curSize}</output> px</label>
        <input type="range" id="brandLogoSize" min="32" max="84" step="2" value="${curSize}">
      </div>
      <div class="field" style="display:flex;align-items:center;">
        <label class="checkrow" style="margin:0;">
          <input type="checkbox" id="brandUnmasked" ${unmasked ? 'checked' : ''}> Quitar marcos, fondos y bordes impuestos alrededor del logotipo
        </label>
      </div>
    </div>

    <div class="grid g2">
      ${logoCard('escuelaLogoDark', 'Institución · Modo oscuro', 'Panel izquierdo de acceso', b.escuelaLogoDark || b.escuelaLogo, 'escuelaDark')}
      ${logoCard('escuelaLogoLight', 'Institución · Modo claro', 'Alternativa para fondos claros', b.escuelaLogoLight || b.escuelaLogo, 'escuelaLight')}
      ${logoCard('appLogoDark', 'ElectroMax · Modo oscuro', 'Encabezado y barra lateral oscura', b.appLogoDark || b.appLogo, 'appDark')}
      ${logoCard('appLogoLight', 'ElectroMax · Modo claro', 'Encabezado y barra lateral clara', b.appLogoLight || b.appLogo, 'appLight')}
    </div>

    <hr style="border:0;border-top:1px solid var(--line);margin:18px 0;">
    <h3>Textos e identidad institucional</h3>
    <div class="grid g2" style="margin-top:10px;">
      <div class="field"><label for="brandBannerTitle">Título superior</label><input id="brandBannerTitle" maxlength="50" value="${esc(b.bannerTitle)}"></div>
      <div class="field"><label for="brandBannerScript">Subtítulo caligráfico</label><input id="brandBannerScript" maxlength="70" value="${esc(b.bannerScript)}"></div>
      <div class="field"><label for="brandAppMain">Nombre de plataforma (Parte 1)</label><input id="brandAppMain" maxlength="30" value="${esc(b.appNameMain)}"></div>
      <div class="field"><label for="brandAppAccent">Nombre de plataforma (Parte resaltada)</label><input id="brandAppAccent" maxlength="30" value="${esc(b.appNameAccent)}"></div>
      <div class="field"><label for="brandAppSub">Subtítulo</label><input id="brandAppSub" maxlength="60" value="${esc(b.appSubtitle)}"></div>
      <div class="field"><label for="brandFooter1">Pie de menú - Línea 1</label><input id="brandFooter1" maxlength="60" value="${esc(b.footerLine1)}"></div>
      <div class="field"><label for="brandFooter2">Pie de menú - Línea 2</label><input id="brandFooter2" maxlength="70" value="${esc(b.footerLine2)}"></div>
    </div>
    <div class="actions" style="margin-top:14px;">
      ${btn('Guardar cambios e identidad visual', 'savebranding', 'primary')}
      ${btn('Restaurar originales', 'resetbrandingask', 'danger')}
    </div>
  </section>`;
}

// ==============================================================================
// 4. PANELES CENTRALIZADOS: GESTIÓN DOCENTE Y CONFIGURACIÓN
// ==============================================================================
// ==============================================================================
// 4. PUBLICADOR CENTRALIZADO "MATERIALES Y RECURSOS" Y GESTIÓN DOCENTE
// ==============================================================================
function teacherResourcesHub() {
  if (!teacherGuard()) return accessDeniedTeacher();
  if (!mediaUiState.loaded) refreshMediaList(true);

  const crs = COURSES[resourceHubState.course] ? resourceHubState.course : getActiveCourse();
  resourceHubState.course = crs;
  const acts = getCourseActivities(crs, false);
  if (!acts.some(a => a.id === resourceHubState.actId)) {
    resourceHubState.actId = acts[0]?.id || '';
  }

  const resKind = resourceHubState.resKind || resourceHubState.blockType || 'pdf';
  const suggested = getSuggestedSectionForResource(resKind);
  if (!resourceHubState.manualSection) {
    resourceHubState.section = suggested.defaultSection;
  }
  resourceHubState.blockType = suggested.blockType;
  if (!resourceHubState.refId && suggested.defaultRefId) {
    resourceHubState.refId = suggested.defaultRefId;
  }

  const sec = resourceHubState.section || suggested.defaultSection || 'aprende';
  const needsActivity = ['aprende', 'experimenta', 'desafiate'].includes(sec);
  const parList = typeof getCourseParallels === 'function' ? getCourseParallels(crs) : PARALLELS;
  const parSet = new Set(Array.isArray(resourceHubState.parallels) ? resourceHubState.parallels : []);

  const groups = ['Aprende', 'Experimenta', 'Desafíate', 'Biblioteca'];
  const groupedOptsHtml = groups.map(grp => {
    const items = RESOURCE_TYPE_CATALOG.filter(r => r.group === grp);
    return `<optgroup label="${esc(grp)}">${items.map(r => `<option value="${esc(r.id)}" ${resKind === r.id ? 'selected' : ''}>${esc(r.label)}</option>`).join('')}</optgroup>`;
  }).join('');

  const customMods = typeof getCustomModulesList === 'function' ? getCustomModulesList('all') : [];
  let refFieldHtml = '';
  if (resKind === 'simulator') {
    refFieldHtml = `<div class="field">
      <label for="rhRefId">Simulador asignado</label>
      <select id="rhRefId">
        ${Object.entries(SIM_CATALOG).map(([k, v]) => `<option value="${esc(k)}" ${resourceHubState.refId === k ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}
        ${customMods.filter(m => m.kind !== 'game' && m.kind !== 'calc').map(m => `<option value="${esc(m.id)}" ${resourceHubState.refId === m.id ? 'selected' : ''}>[HTML] ${esc(m.title)}</option>`).join('')}
      </select>
    </div>`;
  } else if (resKind === 'calculator') {
    refFieldHtml = `<div class="field">
      <label for="rhRefId">Calculadora vinculada</label>
      <select id="rhRefId">
        ${typeof CALCULATORS !== 'undefined' ? CALCULATORS.map(c => `<option value="${esc(c.id)}" ${resourceHubState.refId === c.id ? 'selected' : ''}>${esc(c.title)} (${esc(c.badge)})</option>`).join('') : ''}
      </select>
    </div>`;
  } else if (resKind === 'game' || resKind === 'crossword' || resKind === 'wordsearch') {
    const curRef = resourceHubState.refId || suggested.defaultRefId || 'faults';
    refFieldHtml = `<div class="field">
      <label for="rhRefId">Modalidad lúdica</label>
      <select id="rhRefId">
        ${typeof GAME_MODE_LIST !== 'undefined' ? GAME_MODE_LIST.map(([gid, glabel]) => `<option value="${esc(gid)}" ${curRef === gid ? 'selected' : ''}>${esc(glabel)}</option>`).join('') : '<option value="crossword">Crucigrama técnico</option>'}
      </select>
    </div>`;
  }

  const queuedFiles = Array.isArray(resourceHubState.draftFiles) && resourceHubState.draftFiles.length
    ? resourceHubState.draftFiles
    : (resourceHubState.draftUpload ? [resourceHubState.draftUpload] : []);

  const mediaOpts = mediaUiState.records
    .map(m => `<option value="${esc(m.id)}" ${resourceHubState.mediaId === m.id ? 'selected' : ''}>${esc(m.title || m.name)} (${esc(m.kind)} · ${formatFileSize(m.size)})</option>`)
    .join('');
  const thumbOpts = mediaUiState.records
    .filter(m => m.kind === 'image')
    .map(m => `<option value="${esc(m.id)}" ${resourceHubState.thumbMediaId === m.id ? 'selected' : ''}>${esc(m.title || m.name)}</option>`)
    .join('');

  const secNames = {
    aprende: 'APRENDE',
    experimenta: 'EXPERIMENTA',
    desafiate: 'DESAFÍATE',
    library: 'BIBLIOTECA',
    lab: 'LABORATORIO'
  };

  return head(
    'Vinculación automática',
    'Agregar material educativo',
    'Selecciona el curso, actividad y tipo de recurso: ElectroMax clasifica el apartado automáticamente, guarda los archivos en IndexedDB y crea el bloque dentro de la actividad al instante.'
  ) +
  `<form id="resourceHubForm" class="card" style="border-color:var(--cyan);">
    <div class="subpanel" style="padding:14px;margin-bottom:14px;">
      <div class="spread" style="gap:8px;flex-wrap:wrap;">
        <div class="eyebrow">Paso 1 · Clasificación y destino automático</div>
        <span class="tag ${resourceHubState.manualSection ? 'now' : 'ok'}">${resourceHubState.manualSection ? 'Destino manual: ' + secNames[sec] : 'Sugerido automáticamente: ' + (secNames[suggested.defaultSection] || 'APRENDE')}</span>
      </div>
      <div class="grid g2" style="margin-top:8px;">
        <div class="field">
          <label for="rhType">Tipo de recurso (define el apartado sugerido)</label>
          <select id="rhType">${groupedOptsHtml}</select>
        </div>
        <div class="field">
          <label for="rhSection">Apartado destino (puedes ajustarlo manualmente)</label>
          <select id="rhSection">
            <option value="aprende" ${sec === 'aprende' ? 'selected' : ''}>Actividad · Aprende</option>
            <option value="experimenta" ${sec === 'experimenta' ? 'selected' : ''}>Actividad · Experimenta</option>
            <option value="desafiate" ${sec === 'desafiate' ? 'selected' : ''}>Actividad · Desafíate</option>
            <option value="library" ${sec === 'library' ? 'selected' : ''}>Biblioteca digital</option>
            <option value="lab" ${sec === 'lab' ? 'selected' : ''}>Laboratorio virtual</option>
          </select>
        </div>
      </div>
      <div class="grid g3">
        <div class="field">
          <label for="rhCourse">Año de escolaridad / Curso</label>
          <select id="rhCourse">
            ${Object.entries(COURSES).map(([k, c]) => `<option value="${k}" ${crs === k ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}
          </select>
        </div>
        ${needsActivity ? `<div class="field" id="rhActField">
          <label for="rhActivity">Actividad destino (${acts.length})</label>
          <select id="rhActivity">
            ${acts.map((a, idx) => `<option value="${esc(a.id)}" ${resourceHubState.actId === a.id ? 'selected' : ''}>Actividad ${String(idx + 1).padStart(2, '0')} · ${esc(a.t)}</option>`).join('')}
          </select>
        </div>` : `<div class="field"><label>Destino general</label><div class="note" style="margin:0;padding:9px 12px;">Se publicará directamente en <strong>${sec === 'library' ? 'Biblioteca digital' : 'Laboratorio virtual'}</strong> sin requerir actividad específica.</div></div>`}
        ${refFieldHtml || `<div class="field"><label>Regla de clasificación HTML</label><small class="muted" style="display:block;padding-top:6px;">Un archivo <code>.html</code> se clasifica según la finalidad elegida (Simulador → Experimenta, Juego → Desafíate).</small></div>`}
      </div>
      <div class="field" style="margin-top:4px;margin-bottom:0;">
        <label>Paralelos destinatarios</label>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
          <label class="checkrow" style="margin:0;"><input type="checkbox" id="rhAllParallels" ${resourceHubState.allParallels ? 'checked' : ''}> Todos los paralelos</label>
          ${!resourceHubState.allParallels ? parList.map(pKey => `<label class="checkrow" style="margin:0;font-size:13px;"><input type="checkbox" class="rh-par-chk" value="${esc(pKey)}" ${parSet.has(pKey) ? 'checked' : ''}> Paralelo "${esc(pKey)}"</label>`).join('') : ''}
        </div>
      </div>
    </div>

    <div class="subpanel" style="padding:14px;margin-bottom:14px;">
      <div class="eyebrow">Paso 2 · Información del material y archivo(s) reales</div>
      <div class="grid g2" style="margin-top:8px;">
        <div class="field">
          <label for="rhTitle">Título del material (opcional si adjuntas archivos)</label>
          <input id="rhTitle" maxlength="120" value="${esc(resourceHubState.title)}" placeholder="Ej. Guía de dimensionamiento · o se usará el nombre del archivo">
        </div>
        <div class="field">
          <label for="rhThumbMedia">Miniatura / portada opcional (imagen)</label>
          <select id="rhThumbMedia"><option value="">— Sin miniatura personalizada —</option>${thumbOpts}</select>
        </div>
      </div>
      <div class="field">
        <label for="rhDesc">Descripción opcional</label>
        <textarea id="rhDesc" rows="2" maxlength="320" placeholder="Indicaciones breves o contexto de uso para el estudiante...">${esc(resourceHubState.desc)}</textarea>
      </div>
      <div class="grid g2">
        <div class="field">
          <label for="rhFile">Adjuntar uno o varios archivos reales (arrastrar y soltar)</label>
          <div class="dropzone-box" data-dropzone="reshub">
            <input type="file" id="rhFile" multiple>
            ${queuedFiles.length
              ? `<div style="font-size:12px;">
                  <strong>${queuedFiles.length} archivo(s) listos:</strong>
                  <ul style="margin:4px 0 6px 16px;">${queuedFiles.map(f => `<li>${esc(f.name)} (${formatFileSize(f.size)})</li>`).join('')}</ul>
                  ${btn('Quitar archivos en cola', 'rhclearfiles', 'secondary')}
                </div>`
              : '<small class="muted">Arrastra uno o varios archivos (PDF, infografías, imágenes, Word, PowerPoint, Excel/CSV, video, audio o .html autónomo)</small>'}
          </div>
        </div>
        <div class="field">
          <label for="rhMedia">O reutilizar archivo ya almacenado (${mediaUiState.records.length})</label>
          <select id="rhMedia"><option value="">— Seleccionar de IndexedDB —</option>${mediaOpts}</select>
          <label for="rhUrl" style="margin-top:8px;display:block;">O enlace externo seguro (https://)</label>
          <input id="rhUrl" value="${esc(resourceHubState.url)}" placeholder="https://...">
        </div>
      </div>
    </div>

    <div class="subpanel" style="padding:14px;margin-bottom:14px;">
      <div class="eyebrow">Paso 3 · Opciones de publicación</div>
      <div class="grid g3" style="margin-top:8px;">
        <div class="field" style="margin:0;">
          <label for="rhPublished">Visibilidad estudiantil</label>
          <select id="rhPublished">
            <option value="published" ${resourceHubState.published !== false ? 'selected' : ''}>Publicar inmediatamente</option>
            <option value="draft" ${resourceHubState.published === false ? 'selected' : ''}>Guardar como borrador</option>
          </select>
        </div>
        <div class="field" style="display:flex;align-items:center;padding-top:18px;margin:0;">
          <label class="checkrow" style="margin:0;"><input type="checkbox" id="rhAllowDl" ${resourceHubState.allowDownload !== false ? 'checked' : ''}> Permitir descarga directa</label>
        </div>
        <div class="field" style="display:flex;align-items:center;padding-top:18px;margin:0;">
          <label class="checkrow" style="margin:0;"><input type="checkbox" id="rhAddLib" ${resourceHubState.addToLibrary ? 'checked' : ''}> Copiar referencia en Biblioteca digital</label>
        </div>
      </div>
      <small class="muted" style="display:block;margin-top:10px;">Etapa prototipo local: los archivos se guardan en <code>IndexedDB</code> únicamente dentro de este navegador, perfil y origen (sin saturar <code>localStorage</code> ni sincronizar entre dispositivos; arquitectura preparada para migrar a PostgreSQL / Neon).</small>
    </div>

    <div class="actions">
      <button type="submit" class="btn primary">Publicar material</button>
      ${btn('Vista previa', 'rhpreview', 'secondary')}
      ${btn('Limpiar formulario', 'rhreset', 'secondary')}
    </div>
  </form>`;
}

function teacherGestion() {
  if (!teacherGuard()) return accessDeniedTeacher();
  const gt = editorState.gestionTab || 'resumen';
  const pendingInbox = (db?.messages || []).filter(m => m.status === 'pendiente').length;
  const tabs = [
    ['resumen', 'Resumen'],
    ['students', 'Estudiantes y cursos'],
    ['attendance', 'Asistencia'],
    ['schedule', 'Programación'],
    ['projects', 'Producciones estudiantiles'],
    ['inbox', `Buzón${pendingInbox ? ' (' + pendingInbox + ')' : ''}`],
    ['media', 'Archivos'],
    ['rewards', 'Recompensas']
  ];
  let inner = '';
  if (gt === 'students') inner = teacherStudents();
  else if (gt === 'attendance') inner = teacherAttendance();
  else if (gt === 'schedule') inner = teacherSchedule();
  else if (gt === 'projects') inner = teacherProjects();
  else if (gt === 'inbox') inner = typeof teacherInboxView === 'function' ? teacherInboxView() : '';
  else if (gt === 'media') inner = teacherMedia();
  else if (gt === 'rewards') inner = teacherRewards() + teacherBadges();
  else inner = teacherHome();

  return `<div class="hub-nav">
    <div class="spread" style="margin-bottom:8px;flex-wrap:wrap;gap:8px;">
      <div><div class="eyebrow">Administración pedagógica</div><h1 style="font-size:clamp(22px,2.4vw,30px);">Gestión docente</h1></div>
      ${btn('Modo Proyector', 'toggleprojector', 'secondary')}
    </div>
    <div class="tabs" role="tablist" aria-label="Herramientas de gestión docente">
      ${tabs.map(([id, label]) => `<button type="button" role="tab" aria-selected="${gt === id}" class="${gt === id ? 'active' : ''}" data-act="gestiontab:${id}">${esc(label)}</button>`).join('')}
    </div>
  </div>
  <div class="hub-body">${inner}</div>`;
}

function teacherConfig() {
  if (!teacherGuard()) return accessDeniedTeacher();
  const ct = editorState.configTab || 'branding';
  const tabs = [
    ['branding', 'Identidad visual y logotipos'],
    ['personalization', 'Personalización y temas'],
    ['users', 'Usuarios'],
    ['backup', 'Copias de seguridad']
  ];
  let inner = '';
  if (ct === 'personalization') {
    inner = `<section class="card">
      <h2>Personalización visual y aula</h2>
      <p>Alterna entre tema claro/oscuro, activa el modo proyector o comprueba la vista estudiantil sin cambiar tus permisos reales.</p>
      <div class="actions" style="margin-top:12px;">
        ${btn(db.theme === 'light' ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro', 'toggletheme', 'primary')}
        ${btn('Activar Modo Proyector', 'toggleprojector', 'secondary')}
        ${btn('Vista previa estudiantil', 'role', 'secondary')}
      </div>
    </section>` + teacherSettings();
  } else if (ct === 'users') {
    inner = teacherUsers();
  } else if (ct === 'backup') {
    inner = teacherBackup();
  } else {
    inner = teacherBranding();
  }

  return `<div class="hub-nav">
    <div class="spread" style="margin-bottom:8px;flex-wrap:wrap;gap:8px;">
      <div><div class="eyebrow">Sistema e identidad</div><h1 style="font-size:clamp(22px,2.4vw,30px);">Configuración</h1></div>
    </div>
    <div class="tabs" role="tablist" aria-label="Opciones de configuración">
      ${tabs.map(([id, label]) => `<button type="button" role="tab" aria-selected="${ct === id}" class="${ct === id ? 'active' : ''}" data-act="configtab:${id}">${esc(label)}</button>`).join('')}
    </div>
  </div>
  <div class="hub-body">${inner}</div>`;
}

function glossaryView() {
  const isTeacher = typeof isTeacherUI === 'function' && isTeacherUI();
  const editOn = isTeacher && Boolean(glossaryUiState.editMode);
  const allTerms = getGlossaryTerms();
  const q = search.trim().toLowerCase();
  const cats = Array.from(new Set(allTerms.map(g => g.cat || 'General').filter(Boolean))).sort((a, b) => a.localeCompare(b, 'es'));
  const presentLetters = new Set(allTerms.map(g => normalizeFirstLetter(g.term)));
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  const filtered = allTerms.filter(g => {
    const qOk = !q || `${g.term} ${g.cat} ${g.def} ${g.sym} ${g.formula || ''} ${g.example || ''}`.toLowerCase().includes(q);
    const catOk = glossaryUiState.cat === 'ALL' || (g.cat || 'General') === glossaryUiState.cat;
    const alphaOk = glossaryUiState.alpha === 'ALL' || normalizeFirstLetter(g.term) === glossaryUiState.alpha;
    return qOk && catOk && alphaOk;
  });

  const editingItem = editOn && glossaryUiState.editingId
    ? allTerms.find(g => g.id === glossaryUiState.editingId)
    : null;
  const imgRecords = (typeof mediaUiState !== 'undefined' ? mediaUiState.records : []).filter(m => m.kind === 'image');

  const topActions = `<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
    ${btn('← Volver a actividades', 'nav:class', 'secondary')}
    ${isTeacher ? btn(editOn ? 'Salir del modo de edición' : 'Activar modo de edición', 'toggleglossedit', editOn ? 'primary' : 'secondary') : ''}
  </div>`;

  const editorPanel = editOn ? `<section class="card" style="margin-bottom:16px;border-color:var(--cyan);">
    <div class="spread" style="margin-bottom:10px;flex-wrap:wrap;gap:8px;">
      <div>
        <div class="eyebrow">Edición docente del glosario</div>
        <h2 style="margin:0;">${editingItem ? 'Editar término: ' + esc(editingItem.term) : 'Agregar nuevo término técnico'}</h2>
      </div>
      ${editingItem ? btn('Crear término nuevo', 'glossnew', 'secondary') : ''}
    </div>
    <form id="glossaryTermForm" data-editid="${esc(editingItem?.id || '')}">
      <div class="grid g3">
        <div class="field"><label for="glTerm">Término eléctrico *</label><input id="glTerm" required maxlength="100" value="${esc(editingItem?.term || '')}" placeholder="Ej. Contactor electromagnético"></div>
        <div class="field">
          <label for="glCat">Categoría temática *</label>
          <input id="glCat" required maxlength="60" list="glCatList" value="${esc(editingItem?.cat || '')}" placeholder="Ej. Protecciones, Máquinas, Domótica">
          <datalist id="glCatList">${cats.map(c => `<option value="${esc(c)}">`).join('')}</datalist>
        </div>
        <div class="field"><label for="glSym">Símbolo eléctrico / unidad</label><input id="glSym" maxlength="60" value="${esc(editingItem?.sym || '')}" placeholder="Ej. KM / A1-A2"></div>
      </div>
      <div class="field"><label for="glDef">Concepto o definición *</label><textarea id="glDef" rows="2" required maxlength="600" placeholder="Explica de forma clara qué es y cómo funciona...">${esc(editingItem?.def || '')}</textarea></div>
      <div class="grid g2">
        <div class="field"><label for="glFormula">Fórmula (opcional)</label><input id="glFormula" maxlength="120" value="${esc(editingItem?.formula || '')}" placeholder="Ej. P = √3 · V · I · cos φ"></div>
        <div class="field"><label for="glExample">Ejemplo práctico de aplicación</label><input id="glExample" maxlength="260" value="${esc(editingItem?.example || '')}" placeholder="Ej. Arranque directo de un motor trifásico de 3 HP"></div>
      </div>
      <div class="grid g2">
        <div class="field">
          <label for="glImgMedia">Imagen o esquema existente (${imgRecords.length})</label>
          <select id="glImgMedia">
            <option value="">— Sin imagen —</option>
            ${imgRecords.map(m => `<option value="${esc(m.id)}" ${editingItem?.imageMediaId === m.id ? 'selected' : ''}>${esc(m.title || m.name)}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label for="glImgFile">O subir imagen de componente / esquema</label>
          <input type="file" id="glImgFile" accept="image/jpeg,image/png,image/webp,image/svg+xml">
          <small class="muted">Se guarda localmente en IndexedDB para evitar saturar localStorage.</small>
        </div>
      </div>
      <div class="actions">
        <button type="submit" class="btn primary">${editingItem ? 'Guardar cambios del término' : 'Agregar término al glosario'}</button>
        ${editingItem ? btn('Cancelar edición', 'glossnew', 'secondary') : ''}
      </div>
    </form>
  </section>` : '';

  const cardsHtml = filtered.map(g => {
    const realIdx = allTerms.findIndex(x => x.id === g.id);
    const imgRec = g.imageMediaId && typeof mediaUiState !== 'undefined'
      ? mediaUiState.records.find(m => m.id === g.imageMediaId)
      : null;
    const imgUrl = imgRec && typeof ElectroMediaDB !== 'undefined' ? ElectroMediaDB.getCachedUrl(imgRec) : '';
    return `<article class="card" style="display:flex;flex-direction:column;gap:8px;">
      <div class="spread" style="gap:6px;flex-wrap:wrap;">
        <span class="tag now">${esc(g.cat || 'General')}</span>
        ${g.sym ? `<span class="tag">${esc(g.sym)}</span>` : ''}
      </div>
      <h3 style="margin:2px 0 0;">${esc(g.term)}</h3>
      <p style="margin:0;">${esc(g.def)}</p>
      ${g.formula ? `<div class="subpanel" style="padding:8px 12px;font-family:var(--mono);font-size:13px;"><strong>Fórmula:</strong> ${esc(g.formula)}</div>` : ''}
      ${g.example ? `<div class="note" style="margin:0;padding:8px 12px;font-size:13px;"><strong>Ejemplo práctico:</strong> ${esc(g.example)}</div>` : ''}
      ${imgUrl ? `<img class="glossary-term-img" src="${esc(imgUrl)}" alt="Esquema o componente de ${esc(g.term)}" data-act="zoomimg:${esc(imgUrl)}:${esc(g.term)}" style="cursor:zoom-in;">` : ''}
      ${editOn ? `<div class="actions" style="margin-top:auto;padding-top:6px;">
        ${realIdx > 0 ? btn('↑', `glossmove:${g.id}:-1`, 'secondary', 'title="Subir"') : ''}
        ${realIdx < allTerms.length - 1 ? btn('↓', `glossmove:${g.id}:1`, 'secondary', 'title="Bajar"') : ''}
        ${btn('Editar', 'glossedit:' + g.id, 'secondary')}
        ${btn('Eliminar', 'glossdelask:' + g.id, 'danger')}
      </div>` : ''}
    </article>`;
  }).join('');

  return head('Consulta técnica', 'Glosario técnico y simbología', 'Conceptos fundamentales, símbolos eléctricos, fórmulas, imágenes de componentes y ejemplos prácticos de Electricidad Industrial.', topActions) +
    editorPanel +
    `<div class="card" style="margin-bottom:14px;">
      <div class="spread" style="gap:10px;flex-wrap:wrap;margin-bottom:10px;">
        <input class="searchbar" id="glossarySearch" type="search" style="margin:0;flex:1;min-width:220px;" placeholder="Buscar término, categoría, símbolo, fórmula o ejemplo..." value="${esc(search)}" aria-label="Buscar en glosario técnico">
        <span class="pill">${filtered.length} de ${allTerms.length} términos</span>
      </div>
      <div class="alpha-bar" role="group" aria-label="Filtro alfabético">
        <button type="button" class="${glossaryUiState.alpha === 'ALL' ? 'active' : ''}" data-act="glossalpha:ALL">Todas</button>
        ${alphabet.map(l => `<button type="button" class="${glossaryUiState.alpha === l ? 'active' : ''}" data-act="glossalpha:${l}" ${presentLetters.has(l) ? '' : 'style="opacity:.45;"'}>${l}</button>`).join('')}
      </div>
      <div class="tabs" style="margin-top:10px;margin-bottom:0;" role="tablist" aria-label="Categorías del glosario">
        <button type="button" class="${glossaryUiState.cat === 'ALL' ? 'active' : ''}" data-act="glosscat:ALL">Todas las categorías</button>
        ${cats.map(c => `<button type="button" class="${glossaryUiState.cat === c ? 'active' : ''}" data-act="glosscat:${esc(c)}">${esc(c)}</button>`).join('')}
      </div>
    </div>
    <div class="grid g2">${cardsHtml || '<div class="empty">No existen términos que coincidan con el filtro seleccionado.</div>'}</div>`;
}
