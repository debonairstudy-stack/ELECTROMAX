// ==============================================================================
// ELECTROMAX - MÓDULO MULTIMEDIA, SANITIZACIÓN E ADAPTACIÓN DE LOGOTIPOS
// Arquitectura preparada para almacenamiento local IndexedDB y futura migración remota
// ==============================================================================

const MEDIA_ALLOWED_TYPES = {
  image: {
    label: 'Imagen / Infografía',
    exts: ['jpg', 'jpeg', 'png', 'webp', 'svg'],
    mimes: ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'],
    maxBytes: 8 * 1024 * 1024
  },
  pdf: {
    label: 'Documento PDF',
    exts: ['pdf'],
    mimes: ['application/pdf'],
    maxBytes: 25 * 1024 * 1024
  },
  doc: {
    label: 'Documento Word / Texto',
    exts: ['doc', 'docx', 'txt', 'md', 'rtf'],
    mimes: [
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain',
      'text/markdown',
      'application/rtf'
    ],
    maxBytes: 20 * 1024 * 1024
  },
  presentation: {
    label: 'Presentación',
    exts: ['ppt', 'pptx', 'odp'],
    mimes: [
      'application/vnd.ms-powerpoint',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'application/vnd.oasis.opendocument.presentation'
    ],
    maxBytes: 30 * 1024 * 1024
  },
  spreadsheet: {
    label: 'Hoja de cálculo',
    exts: ['xls', 'xlsx', 'csv', 'ods'],
    mimes: [
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'text/csv',
      'application/vnd.oasis.opendocument.spreadsheet'
    ],
    maxBytes: 15 * 1024 * 1024
  },
  video: {
    label: 'Video MP4',
    exts: ['mp4', 'webm'],
    mimes: ['video/mp4', 'video/webm'],
    maxBytes: 80 * 1024 * 1024
  },
  audio: {
    label: 'Audio',
    exts: ['mp3', 'wav', 'ogg', 'm4a'],
    mimes: ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg', 'audio/mp4'],
    maxBytes: 25 * 1024 * 1024
  },
  tech: {
    label: 'Archivo técnico / esquema',
    exts: ['ino', 'json', 'hex', 'zip'],
    mimes: ['application/json', 'application/zip', 'text/plain', 'application/octet-stream'],
    maxBytes: 15 * 1024 * 1024
  }
};

const BLOCKED_EXECUTABLE_EXTS = new Set([
  'exe', 'bat', 'cmd', 'com', 'msi', 'ps1', 'vbs', 'js', 'mjs', 'cjs',
  'php', 'py', 'rb', 'sh', 'dll', 'scr', 'pif', 'hta', 'html', 'htm'
]);

function getFileExtension(name) {
  const parts = String(name || '').toLowerCase().split('.');
  return parts.length > 1 ? parts.pop() : '';
}

function classifyMediaFile(file) {
  const ext = getFileExtension(file?.name || '');
  const mime = String(file?.type || '').toLowerCase();
  if (!ext || BLOCKED_EXECUTABLE_EXTS.has(ext)) {
    return { ok: false, error: `Extensión no permitida por seguridad (.${ext || 'desconocida'}).` };
  }
  for (const [kind, spec] of Object.entries(MEDIA_ALLOWED_TYPES)) {
    if (spec.exts.includes(ext) || (mime && spec.mimes.includes(mime))) {
      if ((file.size || 0) > spec.maxBytes) {
        const mb = Math.round(spec.maxBytes / (1024 * 1024));
        return { ok: false, error: `El archivo supera el límite máximo de ${mb} MB para ${spec.label}.` };
      }
      return { ok: true, kind, ext, mime: mime || spec.mimes[0], label: spec.label };
    }
  }
  return { ok: false, error: `Formato no admitido (.${ext}). Usa imágenes, PDF, Office, texto, MP4, audio o archivos técnicos permitidos.` };
}

function isSafeHttpUrl(raw) {
  const txt = String(raw || '').trim();
  if (!txt) return false;
  if (txt.startsWith('#') || txt.startsWith('/')) return true;
  try {
    const u = new URL(txt, 'https://electromax.local');
    return u.protocol === 'http:' || u.protocol === 'https:' || u.protocol === 'mailto:';
  } catch {
    return false;
  }
}

function isSafeImageSrc(raw) {
  const txt = String(raw || '').trim();
  if (!txt) return false;
  if (/^data:image\/(png|jpe?g|webp|gif);base64,[a-z0-9+/=\s]+$/i.test(txt)) return true;
  return isSafeHttpUrl(txt);
}

function sanitizeInlineStyle(styleText, allowColor = true, allowAlign = true) {
  const parts = String(styleText || '').split(';');
  const safe = [];
  for (const part of parts) {
    const idx = part.indexOf(':');
    if (idx < 0) continue;
    const prop = part.slice(0, idx).trim().toLowerCase();
    const val = part.slice(idx + 1).trim();
    if (allowAlign && prop === 'text-align' && /^(left|center|right|justify)$/i.test(val)) {
      safe.push(`text-align:${val.toLowerCase()}`);
    } else if (
      allowColor &&
      prop === 'color' &&
      (/^(#[0-9a-f]{3,8}|rgb\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*\)|[a-z]{3,20})$/i.test(val))
    ) {
      safe.push(`color:${val}`);
    }
  }
  return safe.join(';');
}

// Sanitización segura de HTML enriquecido para bloques del docente
function sanitizeRichHtml(rawHtml) {
  const input = String(rawHtml || '');
  if (!input.trim()) return '';
  const allowedTags = new Set([
    'P', 'DIV', 'BR', 'B', 'STRONG', 'I', 'EM', 'U', 'S', 'SPAN',
    'H3', 'H4', 'UL', 'OL', 'LI', 'BLOCKQUOTE', 'HR',
    'TABLE', 'THEAD', 'TBODY', 'TR', 'TH', 'TD', 'A', 'IMG', 'CODE', 'SUB', 'SUP'
  ]);
  const removeWithContent = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'SVG', 'MATH', 'FORM', 'INPUT', 'BUTTON', 'TEXTAREA']);

  if (typeof DOMParser !== 'undefined') {
    const doc = new DOMParser().parseFromString(`<div>${input}</div>`, 'text/html');
    const root = doc.body.firstElementChild;
    const walk = (node) => {
      for (const child of Array.from(node.childNodes)) {
        if (child.nodeType === 3) continue; // Text node
        if (child.nodeType !== 1) { child.remove(); continue; }
        const tag = child.tagName.toUpperCase();
        if (removeWithContent.has(tag)) {
          child.remove();
          continue;
        }
        walk(child);
        if (!allowedTags.has(tag)) {
          // Desenvolver contenedores benignos (FONT, SECTION, etc.) conservando su texto
          const frag = doc.createDocumentFragment();
          while (child.firstChild) frag.appendChild(child.firstChild);
          child.replaceWith(frag);
          continue;
        }
        let savedStyle = '';
        let savedClass = '';
        for (const attr of Array.from(child.attributes)) {
          const name = attr.name.toLowerCase();
          if (tag === 'A' && name === 'href' && isSafeHttpUrl(attr.value)) continue;
          if (tag === 'IMG' && name === 'src' && isSafeImageSrc(attr.value)) continue;
          if (tag === 'IMG' && name === 'alt') continue;
          if ((tag === 'TD' || tag === 'TH') && (name === 'colspan' || name === 'rowspan')) continue;
          if (name === 'style') {
            savedStyle = sanitizeInlineStyle(attr.value, true, true);
            continue;
          }
          if (tag === 'SPAN' && name === 'class' && attr.value.trim() === 'math-chip') {
            savedClass = 'math-chip';
            continue;
          }
          child.removeAttribute(attr.name);
        }
        if (savedStyle) child.setAttribute('style', savedStyle);
        else child.removeAttribute('style');
        if (savedClass) child.setAttribute('class', savedClass);
        else if (child.hasAttribute('class')) child.removeAttribute('class');

        if (tag === 'A') {
          if (!child.getAttribute('href')) {
            const frag = doc.createDocumentFragment();
            while (child.firstChild) frag.appendChild(child.firstChild);
            child.replaceWith(frag);
          } else {
            child.setAttribute('target', '_blank');
            child.setAttribute('rel', 'noopener noreferrer');
          }
        } else if (tag === 'IMG') {
          if (!child.getAttribute('src')) {
            child.remove();
          } else {
            child.setAttribute('loading', 'lazy');
          }
        }
      }
    };
    walk(root);
    return root.innerHTML;
  }
  // Fallback mínimo si corre en entorno sin DOMParser (p. ej. pruebas Node)
  return input
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/<iframe[\s\S]*?>[\s\S]*?<\/iframe>/gi, '')
    .replace(/\son\w+\s*=\s*(['"]).*?\1/gi, '')
    .replace(/\son\w+\s*=\s*[^\s>]+/gi, '')
    .replace(/\sstyle\s*=\s*(['"])(.*?)\1/gi, (_, q, st) => {
      const clean = sanitizeInlineStyle(st, true, true);
      return clean ? ` style=${q}${clean}${q}` : '';
    })
    .replace(/javascript:/gi, '');
}

// Sanitización estricta de archivos SVG antes de almacenarlos o renderizarlos
function sanitizeSvgText(svgText) {
  const raw = String(svgText || '').trim();
  if (!raw.toLowerCase().includes('<svg')) {
    throw new Error('El archivo SVG no contiene una etiqueta raíz <svg> válida.');
  }
  if (typeof DOMParser === 'undefined') {
    if (/<script|javascript:|foreignObject/i.test(raw)) {
      throw new Error('SVG bloqueado por contener elementos activos no permitidos.');
    }
    return raw;
  }
  const doc = new DOMParser().parseFromString(raw, 'image/svg+xml');
  if (doc.querySelector('parsererror')) {
    throw new Error('El archivo SVG tiene errores de sintaxis XML.');
  }
  const svg = doc.documentElement;
  if (!svg || svg.tagName.toLowerCase() !== 'svg') {
    throw new Error('El documento XML no tiene raíz <svg>.');
  }
  const forbiddenTags = new Set(['script', 'foreignobject', 'iframe', 'object', 'embed', 'audio', 'video', 'link', 'meta']);
  const walkSvg = (el) => {
    for (const child of Array.from(el.children)) {
      const t = child.tagName.toLowerCase();
      if (forbiddenTags.has(t)) {
        child.remove();
        continue;
      }
      for (const attr of Array.from(child.attributes)) {
        const an = attr.name.toLowerCase();
        const av = attr.value.trim().toLowerCase();
        if (an.startsWith('on') || av.includes('javascript:') || av.includes('data:text/html')) {
          child.removeAttribute(attr.name);
        } else if ((an === 'href' || an === 'xlink:href') && !av.startsWith('#')) {
          child.removeAttribute(attr.name);
        }
      }
      walkSvg(child);
    }
  };
  for (const attr of Array.from(svg.attributes)) {
    const an = attr.name.toLowerCase();
    if (an.startsWith('on')) svg.removeAttribute(attr.name);
  }
  walkSvg(svg);
  return new XMLSerializer().serializeToString(svg);
}

// Almacenamiento central multimedia usando IndexedDB (con fallback en memoria)
const ElectroMediaDB = (() => {
  const DB_NAME = 'electromax-media-v1';
  const STORE = 'files';
  const MAX_REMOTE_BYTES = 4.2 * 1024 * 1024;
  const memoryFallback = new Map();
  const objectUrlCache = new Map();
  let dbPromise = null;
  let remoteMediaSupported = typeof window !== 'undefined' && /^https?:$/i.test(window.location?.protocol || '') && typeof window.fetch === 'function';

  function hasIDB() {
    return typeof indexedDB !== 'undefined';
  }

  function blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      try {
        const reader = new FileReader();
        reader.onload = () => {
          const res = String(reader.result || '');
          const idx = res.indexOf(',');
          resolve(idx >= 0 ? res.slice(idx + 1) : res);
        };
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(blob);
      } catch (e) {
        reject(e);
      }
    });
  }

  function base64ToBlob(base64, mimeType) {
    const bin = atob(base64);
    const len = bin.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
    return new Blob([bytes], { type: mimeType || 'application/octet-stream' });
  }

  function extractMediaMeta(rec) {
    const { blob, dataUrl, remoteUrl, dataBase64, ...meta } = rec || {};
    return meta;
  }

  async function saveLocalOnly(clean) {
    memoryFallback.set(clean.id, clean);
    objectUrlCache.delete(clean.id);
    const database = await openDB();
    if (!database) return clean;
    return new Promise((resolve, reject) => {
      const tx = database.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).put(clean);
      tx.oncomplete = () => resolve(clean);
      tx.onerror = () => reject(tx.error);
    });
  }

  async function syncMediaToRemote(clean) {
    if (!remoteMediaSupported) return;
    try {
      let dataBase64 = null;
      if (clean.blob) {
        if ((clean.blob.size || clean.size || 0) > MAX_REMOTE_BYTES) {
          if (typeof window.toast === 'function') {
            window.toast('Archivo mayor a 4 MB: guardado solo en este dispositivo.');
          }
          return;
        }
        dataBase64 = await blobToBase64(clean.blob);
      } else if (typeof clean.dataUrl === 'string' && clean.dataUrl.includes(',')) {
        const b64 = clean.dataUrl.split(',')[1] || '';
        if (b64.length * 0.75 > MAX_REMOTE_BYTES) return;
        dataBase64 = b64;
      }

      const res = await fetch('/api/media', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({
          id: clean.id,
          meta: extractMediaMeta(clean),
          mimeType: clean.mime || clean.blob?.type || 'application/octet-stream',
          sizeBytes: clean.size || clean.blob?.size || 0,
          dataBase64
        })
      });
      if (res.status === 503 || res.status === 404) {
        remoteMediaSupported = false;
      }
    } catch {
      // Sin conexión o modo local: IndexedDB conserva el archivo
    }
  }

  function openDB() {
    if (!hasIDB()) return Promise.resolve(null);
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = (e) => {
          const database = e.target.result;
          if (!database.objectStoreNames.contains(STORE)) {
            const st = database.createObjectStore(STORE, { keyPath: 'id' });
            st.createIndex('kind', 'kind', { unique: false });
            st.createIndex('course', 'course', { unique: false });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
    return dbPromise;
  }

  async function put(record) {
    const clean = {
      ...record,
      updatedAt: new Date().toISOString(),
      storageDriver: hasIDB() ? 'indexeddb' : 'memory',
      remoteUrl: record.remoteUrl || null
    };
    const saved = await saveLocalOnly(clean);
    await syncMediaToRemote(clean);
    return saved;
  }

  async function getLocal(id) {
    if (!id) return null;
    if (memoryFallback.has(id)) return memoryFallback.get(id);
    const database = await openDB();
    if (!database) return null;
    return new Promise((resolve) => {
      const tx = database.transaction(STORE, 'readonly');
      const req = tx.objectStore(STORE).get(id);
      req.onsuccess = () => {
        if (req.result) memoryFallback.set(id, req.result);
        resolve(req.result || null);
      };
      req.onerror = () => resolve(null);
    });
  }

  async function get(id) {
    if (!id) return null;
    const local = await getLocal(id);
    if (local && (local.blob || local.dataUrl || local.remoteUrl)) return local;

    if (remoteMediaSupported) {
      try {
        const res = await fetch(`/api/media?id=${encodeURIComponent(id)}`, {
          method: 'GET',
          headers: { Accept: 'application/json' },
          credentials: 'same-origin',
          cache: 'no-store'
        });
        if (res.status === 503 || res.status === 404 && !local) {
          if (res.status === 503) remoteMediaSupported = false;
        }
        if (res.ok) {
          const data = await res.json().catch(() => null);
          const item = data?.item;
          if (item && item.dataBase64) {
            const blob = base64ToBlob(item.dataBase64, item.mime);
            const { dataBase64, ...rest } = item;
            const hydrated = {
              ...rest,
              blob,
              storageDriver: 'neon'
            };
            await saveLocalOnly(hydrated);
            return hydrated;
          }
        }
      } catch {
        // Fallback local si no hay red
      }
    }
    return local;
  }

  async function listLocal() {
    const database = await openDB();
    if (!database) return Array.from(memoryFallback.values());
    return new Promise((resolve) => {
      const tx = database.transaction(STORE, 'readonly');
      const req = tx.objectStore(STORE).getAll();
      req.onsuccess = () => {
        const rows = Array.isArray(req.result) ? req.result : [];
        rows.forEach((r) => memoryFallback.set(r.id, r));
        rows.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
        resolve(rows);
      };
      req.onerror = () => resolve(Array.from(memoryFallback.values()));
    });
  }

  async function list() {
    const localRows = await listLocal();
    const byId = new Map();
    localRows.forEach((r) => {
      if (r && r.id) byId.set(r.id, r);
    });

    if (remoteMediaSupported) {
      try {
        const res = await fetch('/api/media', {
          method: 'GET',
          headers: { Accept: 'application/json' },
          credentials: 'same-origin',
          cache: 'no-store'
        });
        if (res.status === 503) {
          remoteMediaSupported = false;
        } else if (res.ok) {
          const data = await res.json().catch(() => null);
          if (Array.isArray(data?.items)) {
            data.items.forEach((item) => {
              if (!item || !item.id) return;
              const existing = byId.get(item.id);
              if (existing) {
                byId.set(item.id, { ...item, ...existing, blob: existing.blob });
              } else {
                byId.set(item.id, item);
              }
            });
          }
        }
      } catch {
        // Fallback a listado local
      }
    }

    const merged = Array.from(byId.values());
    merged.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    return merged;
  }

  async function remove(id) {
    memoryFallback.delete(id);
    const prevUrl = objectUrlCache.get(id);
    if (prevUrl && typeof URL !== 'undefined' && URL.revokeObjectURL) {
      try { URL.revokeObjectURL(prevUrl); } catch {}
    }
    objectUrlCache.delete(id);
    if (remoteMediaSupported) {
      try {
        await fetch(`/api/media?id=${encodeURIComponent(id)}`, {
          method: 'DELETE',
          credentials: 'same-origin'
        });
      } catch {}
    }
    const database = await openDB();
    if (!database) return true;
    return new Promise((resolve) => {
      const tx = database.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).delete(id);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  }

  async function updateMeta(id, patch) {
    const cur = await get(id);
    if (!cur) return null;
    const next = { ...cur, ...patch, updatedAt: new Date().toISOString() };
    await saveLocalOnly(next);
    if (remoteMediaSupported) {
      try {
        await fetch('/api/media', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'same-origin',
          body: JSON.stringify({
            id: next.id,
            meta: extractMediaMeta(next),
            mimeType: next.mime || 'application/octet-stream',
            sizeBytes: next.size || 0
          })
        });
      } catch {}
    }
    return next;
  }

  function getCachedUrl(record) {
    if (!record) return '';
    if (record.remoteUrl) return record.remoteUrl;
    if (record.dataUrl) return record.dataUrl;
    if (objectUrlCache.has(record.id)) return objectUrlCache.get(record.id);
    if (record.blob && typeof URL !== 'undefined' && URL.createObjectURL) {
      const u = URL.createObjectURL(record.blob);
      objectUrlCache.set(record.id, u);
      return u;
    }
    return '';
  }

  async function getUrlById(id) {
    const rec = await get(id);
    return getCachedUrl(rec);
  }

  async function stats() {
    const all = await list();
    const bytes = all.reduce((s, r) => s + Number(r.size || 0), 0);
    return { count: all.length, bytes, driver: hasIDB() ? 'IndexedDB' : 'Memoria temporal' };
  }

  return { put, get, list, remove, updateMeta, getCachedUrl, getUrlById, stats };
})();

function formatFileSize(bytes) {
  const b = Number(bytes || 0);
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / (1024 * 1024)).toFixed(2)} MB`;
}

// ==============================================================================
// ADAPTACIÓN INTELIGENTE DE LOGOTIPOS (Sección 7)
// Conserva relación de aspecto, respeta fondos JPG, recorte opcional de transparencia
// ==============================================================================
function classifyLogoShape(width, height) {
  if (!width || !height) return 'cuadrado';
  const ratio = width / height;
  if (ratio > 1.28) return 'horizontal';
  if (ratio < 0.78) return 'vertical';
  return 'cuadrado';
}

function readImageFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(String(e.target.result || ''));
    reader.onerror = () => reject(new Error('No se pudo leer el archivo seleccionado.'));
    reader.readAsDataURL(file);
  });
}

function readFileAsText(file) {
  if (file && typeof file.text === 'function') {
    return file.text().then(t => String(t || ''));
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(String(e.target.result || ''));
    reader.onerror = () => reject(new Error('No se pudo leer el archivo de texto/SVG.'));
    reader.readAsText(file);
  });
}

async function analyzeAndAdaptLogo(file, { trimTransparent = false, maxDim = 512 } = {}) {
  if (!file) throw new Error('Selecciona un archivo de logotipo.');
  const ext = getFileExtension(file.name);
  const mime = String(file.type || '').toLowerCase();
  const allowed = ['png', 'jpg', 'jpeg', 'svg', 'webp'];
  if (!allowed.includes(ext) && !['image/png', 'image/jpeg', 'image/svg+xml', 'image/webp'].includes(mime)) {
    throw new Error('Formato no compatible. Usa PNG, JPG, JPEG, SVG o WebP.');
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('El logotipo supera el máximo recomendado de 5 MB.');
  }

  // Caso SVG sanitizado (mantiene transparencia e integridad vectorial)
  if (ext === 'svg' || mime === 'image/svg+xml') {
    const rawSvg = await readFileAsText(file);
    const cleanSvg = sanitizeSvgText(rawSvg);
    const encoded = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(cleanSvg);
    let w = 256, h = 256;
    if (typeof DOMParser !== 'undefined') {
      const doc = new DOMParser().parseFromString(cleanSvg, 'image/svg+xml');
      const vb = doc.documentElement.getAttribute('viewBox');
      if (vb) {
        const nums = vb.trim().split(/[\s,]+/).map(Number);
        if (nums.length === 4 && nums[2] > 0 && nums[3] > 0) {
          w = Math.round(nums[2]);
          h = Math.round(nums[3]);
        }
      }
    }
    return {
      dataUrl: encoded,
      width: w,
      height: h,
      ratio: Number((w / h).toFixed(2)),
      shape: classifyLogoShape(w, h),
      hasTransparency: true,
      trimmed: false,
      isJpg: false,
      mime: 'image/svg+xml'
    };
  }

  const rawUrl = await readImageFileAsDataUrl(file);
  const isJpg = ext === 'jpg' || ext === 'jpeg' || mime === 'image/jpeg';

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const natW = img.naturalWidth || img.width || 256;
      const natH = img.naturalHeight || img.height || 256;

      // Análisis de recorte SOLO si NO es JPG y el usuario activó recorte de márgenes transparentes
      const workCanvas = document.createElement('canvas');
      workCanvas.width = natW;
      workCanvas.height = natH;
      const wCtx = workCanvas.getContext('2d');
      wCtx.drawImage(img, 0, 0, natW, natH);

      let cropX = 0, cropY = 0, cropW = natW, cropH = natH;
      let hasTransparency = false;
      let trimmed = false;

      if (!isJpg) {
        try {
          const pixels = wCtx.getImageData(0, 0, natW, natH).data;
          let minX = natW, minY = natH, maxX = -1, maxY = -1;
          for (let y = 0; y < natH; y++) {
            for (let x = 0; x < natW; x++) {
              const a = pixels[(y * natW + x) * 4 + 3];
              if (a < 250) hasTransparency = true;
              if (a > 8) {
                if (x < minX) minX = x;
                if (x > maxX) maxX = x;
                if (y < minY) minY = y;
                if (y > maxY) maxY = y;
              }
            }
          }
          if (trimTransparent && hasTransparency && maxX >= minX && maxY >= minY) {
            const pad = 2;
            cropX = Math.max(0, minX - pad);
            cropY = Math.max(0, minY - pad);
            cropW = Math.min(natW - cropX, (maxX - minX + 1) + pad * 2);
            cropH = Math.min(natH - cropY, (maxY - minY + 1) + pad * 2);
            trimmed = (cropW < natW || cropH < natH);
          }
        } catch {
          // Si falla la inspección de píxeles, mantener tamaño original
        }
      }

      // Escalar proporcionalmente sin deformar ni imponer máscara cuadrada
      const scale = Math.min(1, maxDim / Math.max(cropW, cropH));
      const outW = Math.max(1, Math.round(cropW * scale));
      const outH = Math.max(1, Math.round(cropH * scale));
      const outCanvas = document.createElement('canvas');
      outCanvas.width = outW;
      outCanvas.height = outH;
      const oCtx = outCanvas.getContext('2d');
      if (isJpg) {
        oCtx.fillStyle = '#ffffff';
        oCtx.fillRect(0, 0, outW, outH);
      }
      oCtx.drawImage(workCanvas, cropX, cropY, cropW, cropH, 0, 0, outW, outH);

      const outMime = isJpg ? 'image/jpeg' : 'image/png';
      const dataUrl = outCanvas.toDataURL(outMime, isJpg ? 0.9 : 0.95);
      resolve({
        dataUrl,
        width: outW,
        height: outH,
        ratio: Number((outW / outH).toFixed(2)),
        shape: classifyLogoShape(outW, outH),
        hasTransparency: !isJpg && hasTransparency,
        trimmed,
        isJpg,
        mime: outMime
      });
    };
    img.onerror = () => reject(new Error('No se pudo procesar la imagen del logotipo.'));
    img.src = rawUrl;
  });
}


// ==============================================================================
// MÓDULOS HTML INTERACTIVOS AISLADOS (EXPERIMENTA / DESAFÍATE / LABORATORIO)
// ==============================================================================
function inspectCustomHtmlModule(htmlText) {
  const txt = String(htmlText || '');
  const externalUrls = [];
  const relativeRefs = [];
  const tagRegex = /<(?:script|link|img|video|audio|source|iframe)\b[^>]*?\b(?:src|href)\s*=\s*["']([^"']+)["']/gi;
  let m;
  while ((m = tagRegex.exec(txt)) !== null) {
    const ref = (m[1] || '').trim();
    if (!ref || ref.startsWith('data:') || ref.startsWith('blob:') || ref.startsWith('#')) continue;
    if (/^https?:\/\//i.test(ref) || ref.startsWith('//')) {
      externalUrls.push(ref);
    } else {
      relativeRefs.push(ref);
    }
  }
  const hasInlineScript = /<script\b[^>]*>[\s\S]*?<\/script>/i.test(txt);
  const hasInlineStyle = /<style\b[^>]*>[\s\S]*?<\/style>/i.test(txt);
  return {
    externalUrls: [...new Set(externalUrls)],
    relativeRefs: [...new Set(relativeRefs)],
    hasInlineScript,
    hasInlineStyle,
    sizeBytes: txt.length
  };
}

async function readCustomHtmlModuleFile(file) {
  if (!file) throw new Error('No se seleccionó archivo HTML.');
  const ext = getFileExtension(file.name);
  if (ext !== 'html' && ext !== 'htm') {
    throw new Error('Solo se admiten archivos HTML autónomos (.html o .htm) para módulos aislados.');
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('El módulo HTML supera el límite de 5 MB.');
  }
  const html = await readFileAsText(file);
  const analysis = inspectCustomHtmlModule(html);
  return { name: file.name, html, analysis };
}

function renderSandboxedModuleFrame(mod, frameDomId = '') {
  const height = Math.max(220, Math.min(900, Number(mod?.height) || 440));
  const sizeCls = mod?.size ? `blk-size-${mod.size}` : 'blk-size-full';
  const safeId = esc(frameDomId || ('modframe_' + (mod?.id || '1')));
  const isResponsive = mod?.responsive !== false;
  const wrapStyle = isResponsive ? `width:100%;` : `width:min(100%, 760px);margin:0 auto;`;
  const frameStyle = `width:100%;height:${height}px;border:1px solid var(--line);border-radius:12px;background:#fff;display:block;`;

  let iframeHtml = '';
  if (mod?.htmlContent && mod.htmlContent.trim()) {
    iframeHtml = `<iframe id="${safeId}" title="${esc(mod.title || 'Módulo interactivo')}" sandbox="allow-scripts allow-forms" referrerpolicy="no-referrer" srcdoc="${esc(mod.htmlContent)}" style="${frameStyle}" loading="lazy"></iframe>`;
  } else if (typeof isSafeHttpUrl === 'function' ? isSafeHttpUrl(mod?.url) : /^https?:\/\//i.test(mod?.url || '')) {
    iframeHtml = `<iframe id="${safeId}" title="${esc(mod.title || 'Recurso externo')}" sandbox="allow-scripts allow-forms allow-popups" referrerpolicy="no-referrer" src="${esc(mod.url)}" style="${frameStyle}" loading="lazy"></iframe>`;
  } else {
    iframeHtml = `<div class="note warn">Configura un archivo HTML autónomo o una URL segura (https://) para ejecutar este módulo interactivo.</div>`;
  }

  const relDeps = mod?.analysis?.relativeRefs || [];
  const extDeps = mod?.analysis?.externalUrls || [];
  const depWarn = (relDeps.length || extDeps.length)
    ? `<div class="note ${relDeps.length ? 'warn' : ''}" style="margin-top:8px;">
        ${relDeps.length ? `<strong>Dependencias locales no empaquetadas detectadas (${relDeps.length}):</strong> <code>${esc(relDeps.slice(0, 4).join(', '))}</code>. Si este HTML depende de archivos .js/.css externos locales, combínalos en un único HTML autónomo.<br>` : ''}
        ${extDeps.length ? `<small class="muted"><strong>Recursos externos CDN/URL (${extDeps.length}):</strong> requieren conexión a Internet para cargarse dentro del entorno aislado.</small>` : ''}
      </div>`
    : '';

  return `<div class="isolated-mod-wrap ${sizeCls}" style="${wrapStyle}">
    <div class="spread" style="margin-bottom:8px;flex-wrap:wrap;gap:6px;">
      <span class="tag now">Entorno aislado (sandbox)</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        ${mod?.allowFullscreen !== false ? `<button type="button" class="btn secondary" data-act="modfullscreen:${safeId}">⛶ Pantalla completa</button>` : ''}
        ${mod?.url && /^https?:\/\//i.test(mod.url) ? `<a class="btn secondary" href="${esc(mod.url)}" target="_blank" rel="noopener noreferrer">Abrir aparte ↗</a>` : ''}
      </div>
    </div>
    ${iframeHtml}
    ${depWarn}
  </div>`;
}

// ==============================================================================
// UTILIDADES DE LECTURA CSV/TXT Y SERIALIZACIÓN DE ARCHIVOS PARA RESPALDO
// ==============================================================================
async function readMediaRecordText(rec, maxChars = 60000) {
  if (!rec) return '';
  try {
    if (rec.blob && typeof rec.blob.text === 'function') {
      const txt = await rec.blob.text();
      return txt.slice(0, maxChars);
    }
    if (rec.dataUrl && rec.dataUrl.startsWith('data:')) {
      const idx = rec.dataUrl.indexOf(',');
      if (idx > -1) {
        const meta = rec.dataUrl.slice(0, idx);
        const body = rec.dataUrl.slice(idx + 1);
        if (meta.includes(';base64')) {
          return atob(body).slice(0, maxChars);
        }
        return decodeURIComponent(body).slice(0, maxChars);
      }
    }
  } catch {
    return '';
  }
  return '';
}

function parseCsvPreviewRows(csvText, maxRows = 45, maxCols = 14) {
  const lines = String(csvText || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n').filter(l => l.trim().length > 0);
  if (!lines.length) return [];
  const sep = lines[0].includes(';') && !lines[0].includes(',') ? ';' : ',';
  return lines.slice(0, maxRows).map(line => {
    const row = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') { cur += '"'; i++; }
        else inQuotes = !inQuotes;
      } else if (ch === sep && !inQuotes) {
        row.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    row.push(cur.trim());
    return row.slice(0, maxCols);
  });
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    if (!blob) return resolve('');
    if (typeof FileReader === 'undefined') return resolve('');
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Error leyendo blob'));
    reader.readAsDataURL(blob);
  });
}

function dataUrlToBlob(dataUrl, fallbackMime = 'application/octet-stream') {
  try {
    const str = String(dataUrl || '');
    const comma = str.indexOf(',');
    if (comma < 0 || !str.startsWith('data:')) return null;
    const header = str.slice(5, comma);
    const body = str.slice(comma + 1);
    const isBase64 = header.includes(';base64');
    const mime = header.split(';')[0] || fallbackMime;
    if (!isBase64) {
      return new Blob([decodeURIComponent(body)], { type: mime });
    }
    const bin = atob(body);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new Blob([bytes], { type: mime });
  } catch {
    return null;
  }
}
