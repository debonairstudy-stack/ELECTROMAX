// ==============================================================================
// ELECTROMAX — MINIJUEGOS INTERACTIVOS, BANCO ALEATORIO, CRONÓMETRO, CRUCIGRAMAS 2D
//              Y SISTEMA DE RECOMPENSAS ANTI-ABUSO
// ==============================================================================
// Nota: Arquitectura preparada para futuros retos sincronizados entre pares.
// No simula funciones multijugador mientras opere en almacenamiento local.

// ---------------- Utilidades: Fisher-Yates y normalización ----------------
function fisherYatesShuffle(arr) {
  const out = Array.isArray(arr) ? arr.slice() : [];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}

function normalizeSpanishWord(str) {
  return String(str || '')
    .trim()
    .toUpperCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Z]/g, '');
}

// ---------------- Cronómetro único controlado (sin fugas de intervalo) ----------------
const electroTimer = {
  mode: 'elapsed', // 'elapsed' | 'countdown'
  running: false,
  startedAt: 0,
  elapsedSec: 0,
  limitSec: 0,
  intervalId: null,
  contextKey: '',
  onExpire: null,

  formatMMSS(totalSeconds) {
    const s = Math.max(0, Math.floor(Number(totalSeconds) || 0));
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  },

  getDisplaySeconds() {
    if (this.mode === 'countdown' && this.limitSec > 0) {
      return Math.max(0, this.limitSec - this.elapsedSec);
    }
    return this.elapsedSec;
  },

  updateDOM() {
    const el = typeof $ === 'function' ? $('electroTimerDisplay') : null;
    if (!el) return;
    const rem = this.getDisplaySeconds();
    const label = this.mode === 'countdown' ? '⏳ ' : '⏱ ';
    el.textContent = label + this.formatMMSS(rem);
    el.classList.toggle('is-warn', this.mode === 'countdown' && rem <= 10 && rem > 0);
  },

  start(opts = {}) {
    this.stop();
    this.mode = opts.mode === 'countdown' && Number(opts.limitSec) > 0 ? 'countdown' : 'elapsed';
    this.limitSec = this.mode === 'countdown' ? Math.max(10, Math.floor(Number(opts.limitSec) || 60)) : 0;
    this.contextKey = opts.contextKey || '';
    this.onExpire = typeof opts.onExpire === 'function' ? opts.onExpire : null;
    this.elapsedSec = 0;
    this.startedAt = Date.now();
    this.running = true;
    this.updateDOM();
    this.intervalId = setInterval(() => {
      if (!this.running) {
        this.stop();
        return;
      }
      this.elapsedSec = Math.floor((Date.now() - this.startedAt) / 1000);
      this.updateDOM();
      if (this.mode === 'countdown' && this.elapsedSec >= this.limitSec) {
        const cb = this.onExpire;
        this.stop();
        if (cb) cb();
      }
    }, 500);
  },

  stop() {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.running && this.startedAt > 0) {
      this.elapsedSec = Math.max(this.elapsedSec, Math.floor((Date.now() - this.startedAt) / 1000));
    }
    this.running = false;
    return this.elapsedSec;
  },

  reset() {
    this.stop();
    this.elapsedSec = 0;
    this.startedAt = 0;
    this.contextKey = '';
    this.onExpire = null;
    this.updateDOM();
  },

  renderPillHtml() {
    const rem = this.getDisplaySeconds();
    const label = this.mode === 'countdown' ? '⏳ ' : '⏱ ';
    const warn = this.mode === 'countdown' && rem <= 10 && rem > 0 ? ' is-warn' : '';
    return `<span class="timer-pill${warn}" id="electroTimerDisplay" aria-label="Cronómetro de reto">${label}${this.formatMMSS(rem)}</span>`;
  }
};

// ---------------- Sistema de recompensas anti-abuso y marcas personales ----------------
function awardRewardOnce(claimKey, xp, opts = {}) {
  const p = typeof profile === 'function' ? profile() : null;
  if (!p || !claimKey) return { awarded: false, xp: 0 };
  if (typeof isTeacherSession === 'function' && isTeacherSession()) {
    return { awarded: false, xp: 0 };
  }
  p.rewardedClaims = (p.rewardedClaims && typeof p.rewardedClaims === 'object') ? p.rewardedClaims : {};
  if (p.rewardedClaims[claimKey]) {
    return { awarded: false, xp: 0, alreadyClaimed: true };
  }
  const bonus = Number(opts.speedBonus) > 0 ? Math.floor(Number(opts.speedBonus)) : 0;
  const total = Math.max(0, Math.floor(Number(xp) || 0)) + bonus;
  p.rewardedClaims[claimKey] = new Date().toISOString();
  if (total > 0) p.xp = (p.xp || 0) + total;
  if (opts.countWin) p.gameWins = (p.gameWins || 0) + 1;
  if (typeof save === 'function') save();
  return { awarded: true, xp: total, bonus };
}

function recordPersonalBest(recordKey, elapsedSec) {
  const p = typeof profile === 'function' ? profile() : null;
  const sec = Math.max(1, Math.floor(Number(elapsedSec) || 1));
  if (!p || !recordKey) return { isNewRecord: false, bestSec: sec, prevSec: null };
  p.personalRecords = (p.personalRecords && typeof p.personalRecords === 'object') ? p.personalRecords : {};
  const prev = Number.isFinite(p.personalRecords[recordKey]) ? p.personalRecords[recordKey] : null;
  let isNewRecord = false;
  if (prev === null || sec < prev) {
    p.personalRecords[recordKey] = sec;
    isNewRecord = true;
    if (typeof save === 'function') save();
  }
  return { isNewRecord, bestSec: p.personalRecords[recordKey], prevSec: prev };
}

function hasClaimedReward(claimKey) {
  const p = typeof profile === 'function' ? profile() : null;
  return Boolean(p?.rewardedClaims && p.rewardedClaims[claimKey]);
}

function awardGameXp(delta, countWin = true, claimKey = '', speedBonus = 0) {
  if (claimKey) {
    return awardRewardOnce(claimKey, delta, { countWin, speedBonus });
  }
  const p = typeof profile === 'function' ? profile() : null;
  if (!p || (typeof isTeacherSession === 'function' && isTeacherSession())) return { awarded: false, xp: 0 };
  p.xp = (p.xp || 0) + delta;
  if (countWin) p.gameWins = (p.gameWins || 0) + 1;
  if (typeof save === 'function') save();
  return { awarded: true, xp: delta };
}

// ---------------- Casos de Detectives Eléctricos con esquemas SVG ----------------
const GAME_FAULTS_CASES = [
  {
    id: 'f_earth',
    title: 'Tablero domiciliario con descarga leve en carcasa metálica',
    clue: 'Al medir tensión entre la carcasa de la lavadora y una referencia externa aparecen 48 V CA. El diferencial no dispara porque no existe retorno físico a tierra.',
    opts: [
      { id: 'a', text: 'Ausencia de conductor de puesta a tierra (PE)' },
      { id: 'b', text: 'Bombilla LED quemada en el pasillo' },
      { id: 'c', text: 'Exceso de calibre en fase de 6 mm²' },
      { id: 'd', text: 'Interruptor simple instalado al revés' }
    ],
    correctId: 'a',
    explain: 'Sin puesta a tierra (PE) vinculada al electrodo, una falla de aislamiento mantiene tensión peligrosa en la carcasa y retrasa o impide el disparo del interruptor diferencial.'
  },
  {
    id: 'f_loose',
    title: 'Borne recalentado en tomacorriente de 20 A',
    clue: 'Un circuito de plancha eléctrica presenta olor a aislante caliente y parpadeo de voltaje bajo carga, pero el termomagnético de 20 A no salta.',
    opts: [
      { id: 'a', text: 'Contacto flojo que eleva la resistencia de contacto (efecto Joule)' },
      { id: 'b', text: 'Frecuencia de red elevada a 120 Hz' },
      { id: 'c', text: 'Tensión de batería demasiado baja' },
      { id: 'd', text: 'Conductor de puesta a tierra de color verde' }
    ],
    correctId: 'a',
    explain: 'Un empalme o borne flojo crea una resistencia puntual alta; por efecto Joule (P = I²·R) genera calor intenso sin superar la corriente nominal del termomagnético.'
  },
  {
    id: 'f_led_rev',
    title: 'Diodo LED no enciende en protoboard con resistencia de 330 Ω',
    clue: 'La fuente entrega 5,0 V CC medidos con multímetro, la resistencia está intacta, pero la corriente medida en la malla es exactamente 0,0 mA.',
    opts: [
      { id: 'a', text: 'El diodo LED está conectado en polarización inversa (ánodo al negativo)' },
      { id: 'b', text: 'La resistencia de 330 Ω hace cortocircuito directo' },
      { id: 'c', text: 'El multímetro está en escala de frecuencia' },
      { id: 'd', text: 'Falta conectar un transformador reductor de CA' }
    ],
    correctId: 'a',
    explain: 'El LED es un semiconductor polarizado: en polarización inversa bloquea la corriente (0 mA). Basta invertir su ánodo (+) hacia la resistencia positiva.'
  },
  {
    id: 'f_diff_neutral',
    title: 'Disparo instantáneo del interruptor diferencial al encender una lámpara',
    clue: 'Al accionar el interruptor de iluminación exterior, el diferencial (ID 30 mA) salta inmediatamente aunque no haya cortocircuito en el termomagnético.',
    opts: [
      { id: 'a', text: 'Derivación de corriente a tierra o neutro cruzado fuera del diferencial' },
      { id: 'b', text: 'Uso de luminaria LED de alta eficacia luminosa' },
      { id: 'c', text: 'Factor de potencia igual a 1,00' },
      { id: 'd', text: 'Batería de 12 V descargada' }
    ],
    correctId: 'a',
    explain: 'Cuando la corriente de fase retorna por tierra o por otro neutro que no pasa por el toroide del diferencial, se produce un desequilibrio > 30 mA y el ID protege el circuito.'
  },
  {
    id: 'f_motor_phase',
    title: 'Motor trifásico zumba con fuerza pero no gira al pulsar marcha',
    clue: 'El contactor cierra su bobina y sus contactos principales, pero en una de las tres fases (L3) se miden 0 V después del fusible.',
    opts: [
      { id: 'a', text: 'Falta de una fase (marcha en monofásico por fusible abierto)' },
      { id: 'b', text: 'Velocidad síncrona excesiva de 6000 RPM' },
      { id: 'c', text: 'Condensador fotovoltaico invertido' },
      { id: 'd', text: 'Resistencia de iluminación muy brillante' }
    ],
    correctId: 'a',
    explain: 'Sin una fase no se genera campo magnético rotatorio completo; el motor queda bloqueado absorbiendo corriente elevada y debe desconectarse de inmediato mediante relé térmico.'
  },
  {
    id: 'f_conmutado',
    title: 'Luz de pasillo solo enciende cuando ambos interruptores están en una posición',
    clue: 'Al cablear un circuito conmutado simple (escalera), se conectaron erróneamente los puentes viajeros dejando los retornos en serie.',
    opts: [
      { id: 'a', text: 'Borne común conectado a un tornillo viajero en uno de los conmutadores' },
      { id: 'b', text: 'Cableado paralelo ideal entre luminarias LED' },
      { id: 'c', text: 'Presencia de sensor PIR en modo automático' },
      { id: 'd', text: 'Termomagnético bipolar correctamente dimensionado' }
    ],
    correctId: 'a',
    explain: 'En un circuito conmutado, el común de entrada recibe fase, ambos viajeros enlazan los contactos laterales, y el común de salida va a la luminaria.'
  }
];

function renderFaultSchematicSVG(caseId) {
  const drawings = {
    f_earth: `<rect x="20" y="25" width="75" height="60" rx="6" fill="#0d2233" stroke="#51d8ed" stroke-width="2"/><text x="57" y="50" text-anchor="middle" fill="#eef6fb" font-size="10">ID 30mA</text><path d="M95 42h85M95 66h85" stroke="#fbbf24" stroke-width="2"/><rect x="180" y="22" width="110" height="72" rx="8" fill="#182e42" stroke="#f87171" stroke-width="2.5"/><text x="235" y="52" text-anchor="middle" fill="#eef6fb" font-size="11">Carcasa metálica</text><text x="235" y="70" text-anchor="middle" fill="#fb7185" font-size="11" font-weight="bold">48 V CA ⚠</text><path d="M235 94v18" stroke="#34d399" stroke-width="2" stroke-dasharray="4 4"/><text x="235" y="122" text-anchor="middle" fill="#fb7185" font-size="10">PE desconectado ✕</text>`,
    f_loose: `<path d="M20 62h80" stroke="#f59e0b" stroke-width="3"/><rect x="100" y="45" width="52" height="34" rx="5" fill="#10293e" stroke="#51d8ed" stroke-width="2"/><text x="126" y="66" text-anchor="middle" fill="#eef6fb" font-size="10">ITM 20A</text><path d="M152 62h58" stroke="#f59e0b" stroke-width="3"/><circle cx="222" cy="62" r="14" fill="rgba(251,113,133,.28)" stroke="#fb7185" stroke-width="2.5"/><text x="222" y="66" text-anchor="middle" fill="#ffd166" font-size="11" font-weight="bold">ΔT</text><path d="M236 62h74" stroke="#f59e0b" stroke-width="3"/><text x="222" y="96" text-anchor="middle" fill="#fb7185" font-size="10">Borne flojo · I²·R</text>`,
    f_led_rev: `<rect x="22" y="38" width="56" height="44" rx="6" fill="#0d2233" stroke="#51d8ed" stroke-width="2"/><text x="50" y="64" text-anchor="middle" fill="#eef6fb" font-size="11">+5V CC</text><path d="M78 52h42" stroke="#fbbf24" stroke-width="2.5"/><rect x="120" y="44" width="50" height="16" rx="3" fill="#1c3b52" stroke="#51d8ed" stroke-width="2"/><text x="145" y="56" text-anchor="middle" fill="#eef6fb" font-size="9">330 Ω</text><path d="M170 52h38" stroke="#fbbf24" stroke-width="2.5"/><line x1="208" y1="38" x2="208" y2="66" stroke="#fb7185" stroke-width="3"/><polygon points="236,38 236,66 208,52" fill="none" stroke="#fb7185" stroke-width="2.5"/><path d="M236 52h46v36H50V82" fill="none" stroke="#51d8ed" stroke-width="2"/><text x="222" y="28" text-anchor="middle" fill="#fb7185" font-size="10">LED invertido (I = 0 mA)</text>`,
    f_diff_neutral: `<rect x="24" y="30" width="76" height="62" rx="6" fill="#0d2233" stroke="#51d8ed" stroke-width="2"/><text x="62" y="58" text-anchor="middle" fill="#eef6fb" font-size="10">Toroide ID</text><text x="62" y="74" text-anchor="middle" fill="#fb7185" font-size="10">IΔ &gt; 30mA</text><path d="M100 45h120" stroke="#f59e0b" stroke-width="2.5"/><circle cx="240" cy="58" r="18" fill="#183248" stroke="#fbbf24" stroke-width="2"/><text x="240" y="62" text-anchor="middle" fill="#fbbf24" font-size="12">💡</text><path d="M222 72H100" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4 4"/><path d="M240 76v32" stroke="#fb7185" stroke-width="2.5"/><text x="240" y="120" text-anchor="middle" fill="#fb7185" font-size="10">Fuga / Neutro externo</text>`,
    f_motor_phase: `<text x="26" y="35" fill="#f59e0b" font-size="10">L1</text><path d="M46 31h144" stroke="#f59e0b" stroke-width="2.5"/><text x="26" y="62" fill="#38bdf8" font-size="10">L2</text><path d="M46 58h144" stroke="#38bdf8" stroke-width="2.5"/><text x="26" y="89" fill="#fb7185" font-size="10">L3</text><path d="M46 85h44" stroke="#fb7185" stroke-width="2.5"/><rect x="90" y="76" width="32" height="18" rx="3" fill="#2b1218" stroke="#fb7185" stroke-width="2"/><text x="106" y="89" text-anchor="middle" fill="#fb7185" font-size="9">✕ 0V</text><path d="M122 85h68" stroke="#fb7185" stroke-width="2" stroke-dasharray="4 4"/><circle cx="235" cy="58" r="32" fill="#102a40" stroke="#51d8ed" stroke-width="2.5"/><text x="235" y="55" text-anchor="middle" fill="#eef6fb" font-size="12" font-weight="bold">M 3Φ</text><text x="235" y="71" text-anchor="middle" fill="#fb7185" font-size="9">Bloqueado</text>`,
    f_conmutado: `<rect x="26" y="36" width="66" height="50" rx="6" fill="#0d2233" stroke="#51d8ed" stroke-width="2"/><text x="59" y="65" text-anchor="middle" fill="#eef6fb" font-size="10">S1 (SPDT)</text><path d="M92 48h88M92 74h88" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5 3"/><rect x="180" y="36" width="66" height="50" rx="6" fill="#0d2233" stroke="#fb7185" stroke-width="2"/><text x="213" y="65" text-anchor="middle" fill="#fb7185" font-size="10">S2 error</text><circle cx="288" cy="61" r="16" fill="#163246" stroke="#fbbf24" stroke-width="2"/><text x="288" y="65" text-anchor="middle" fill="#fbbf24" font-size="11">💡</text><path d="M246 61h26" stroke="#f59e0b" stroke-width="2"/>`
  };
  const inner = drawings[caseId] || drawings.f_earth;
  return `<div style="margin:10px 0;padding:8px;border:1px solid var(--line);border-radius:10px;background:rgba(8,20,34,.55);max-width:420px;">
    <svg viewBox="0 0 330 130" width="100%" style="display:block;max-height:130px;" role="img" aria-label="Esquema técnico del caso">${inner}</svg>
  </div>`;
}

const GAME_MATCH_PAIRS = [
  { id: 'm1', left: 'Interruptor Termomagnético', right: 'Protege conductores frente a sobrecargas y cortocircuitos' },
  { id: 'm2', left: 'Interruptor Diferencial (30 mA)', right: 'Protege personas ante fugas o derivaciones a tierra' },
  { id: 'm3', left: 'Conductor PE (Verde/Amarillo)', right: 'Camino de baja resistencia hacia la jabalina de tierra' },
  { id: 'm4', left: 'Contactor Electromagnético', right: 'Conmuta cargas de potencia mediante bobina de mando' },
  { id: 'm5', left: 'Relé Térmico', right: 'Detecta sobrecorriente sostenida por dilatación bimetálica' },
  { id: 'm6', left: 'Diodo Rectificador', right: 'Conduce la corriente en un solo sentido (CA a CC)' }
];

const BADGES_CATALOG = [
  { id: 'first_learn', icon: 'book', title: 'Explorador de conceptos', desc: 'Comprende tu primera actividad en APRENDE.', check: p => countExploredByKey(p, 'learn') >= 1 },
  { id: 'first_sim', icon: 'flask', title: 'Experimentador virtual', desc: 'Manipula al menos un simulador en EXPERIMENTA.', check: p => countExploredByKey(p, 'sim') >= 1 },
  { id: 'first_challenge', icon: 'bolt', title: 'Criterio técnico', desc: 'Completa un reto técnico en DESAFÍATE.', check: p => countExploredByKey(p, 'challenge') >= 1 },
  { id: 'game_detective', icon: 'gamepad', title: 'Detective de fallas', desc: 'Resuelve 3 o más aciertos en minijuegos eléctricos.', check: p => (p.gameWins || 0) >= 3 },
  { id: 'calc_user', icon: 'sliders', title: 'Calculista de taller', desc: 'Guarda al menos 1 calculadora favorita para consulta rápida.', check: p => (p.favCalcs || []).length >= 1 },
  { id: 'project_maker', icon: 'folder', title: 'Documentador técnico', desc: 'Registra tu primera producción individual o grupal.', check: p => (typeof getStudentProductions === 'function' ? getStudentProductions(p.id).length : (p.projects || []).length) >= 1 },
  { id: 'master_xp', icon: 'award', title: 'Trayectoria constante', desc: 'Alcanza 100 XP de participación activa.', check: p => (p.xp || 0) >= 100 }
];

const AVATAR_CATALOG = [
  { id: 'spark', label: 'Aprendiz Eléctrico', minXp: 0, color: '#51d8ed', svg: '<circle cx="24" cy="24" r="20" fill="#0f2538" stroke="#51d8ed" stroke-width="2.5"/><path d="M26 11L16 25h8l-2 12 10-14h-8z" fill="#51d8ed"/>' },
  { id: 'circuit', label: 'Técnico IEC', minXp: 30, color: '#38bdf8', svg: '<rect x="5" y="5" width="38" height="38" rx="10" fill="#102a43" stroke="#38bdf8" stroke-width="2.5"/><path d="M12 24h7l3-7 4 14 3-7h7" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' },
  { id: 'motor', label: 'Especialista Fuerza', minXp: 60, color: '#fbbf24', svg: '<circle cx="24" cy="24" r="19" fill="#2a1f08" stroke="#fbbf24" stroke-width="2.5"/><circle cx="24" cy="24" r="9" fill="none" stroke="#fbbf24" stroke-width="2.5"/><text x="24" y="28" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="bold">3Φ</text>' },
  { id: 'solar', label: 'Gestor Solar', minXp: 100, color: '#34d399', svg: '<rect x="6" y="10" width="36" height="28" rx="6" fill="#0d2f25" stroke="#34d399" stroke-width="2.5"/><path d="M6 24h36M18 10v28M30 10v28" stroke="#34d399" stroke-width="1.8"/>' },
  { id: 'domotic', label: 'Maestro Domótico', minXp: 150, color: '#c084fc', svg: '<polygon points="24,6 42,20 42,40 6,40 6,20" fill="#23123a" stroke="#c084fc" stroke-width="2.5"/><circle cx="24" cy="28" r="5" fill="#c084fc"/>' }
];

const GAME_MODE_LIST = [
  ['faults', 'Detectives de circuito'],
  ['ohm_rush', 'Reto de cálculo técnico'],
  ['crossword', 'Crucigrama técnico 2D'],
  ['match', 'Asociación IEC'],
  ['order', 'Ordenar procedimientos'],
  ['memory', 'Juego de memoria'],
  ['wordsearch', 'Sopa de letras'],
  ['puzzle', 'Rompecabezas de tablero'],
  ['custom_html', 'Juego HTML aislado']
];

const GAME_ORDER_STEPS = [
  { id: 'o1', text: '1. Desconectar la alimentación principal (corte efectivo)' },
  { id: 'o2', text: '2. Bloquear y señalizar el interruptor general' },
  { id: 'o3', text: '3. Verificar ausencia de tensión con instrumento comprobado' },
  { id: 'o4', text: '4. Realizar el empalme, ajuste o cambio de componente' },
  { id: 'o5', text: '5. Inspeccionar continuidad, aislar y recién energizar' }
];

const GAME_MEMORY_CARDS = [
  { key: 'V', label: 'Voltio (V)', pair: 'Tensión eléctrica' },
  { key: 'I', label: 'Amperio (A)', pair: 'Corriente eléctrica' },
  { key: 'R', label: 'Ohmio (Ω)', pair: 'Resistencia eléctrica' },
  { key: 'P', label: 'Watt (W)', pair: 'Potencia eléctrica' }
];

const GAME_WORDSEARCH_WORDS = ['OHMIO', 'FASE', 'NEUTRO', 'TIERRA', 'DIODO', 'RELE'];

const DEFAULT_CROSSWORD_ENTRIES = [
  { word: 'OHMIO', clue: 'Unidad de medida de la resistencia eléctrica' },
  { word: 'TIERRA', clue: 'Conductor de protección color verde/amarillo (PE)' },
  { word: 'VOLTIO', clue: 'Unidad de medida de la tensión o diferencia de potencial' },
  { word: 'DIODO', clue: 'Semiconductor que permite el paso de corriente en un solo sentido' },
  { word: 'AMPERIO', clue: 'Unidad de intensidad de corriente eléctrica' },
  { word: 'RELE', clue: 'Dispositivo electromagnético que acciona contactos mediante bobina' }
];

// Mantener compatibilidad si algún código externo consulta GAME_CROSSWORD_CLUES
const GAME_CROSSWORD_CLUES = DEFAULT_CROSSWORD_ENTRIES.map((e, i) => ({
  id: 'cw' + (i + 1),
  dir: i % 2 === 0 ? 'H' + (i + 1) : 'V' + (i + 1),
  clue: e.clue,
  answer: e.word
}));

const GAME_PUZZLE_PIECES = [
  { id: 'pz1', slot: 'Cabecera de tablero', part: 'Interruptor General Termomagnético' },
  { id: 'pz2', slot: 'Protección de personas', part: 'Disyuntor Diferencial 30 mA' },
  { id: 'pz3', slot: 'Barra de descarga segura', part: 'Bornes de Puesta a Tierra (PE)' },
  { id: 'pz4', slot: 'Rama de iluminación 1.5 mm²', part: 'Llave Térmica C10 / C16' }
];

// ---------------- Generador real de Crucigrama 2D con intersecciones ----------------
function getCrosswordEntriesForActivity(actId = '') {
  if (actId && db?.crosswordsByAct && Array.isArray(db.crosswordsByAct[actId]) && db.crosswordsByAct[actId].length >= 2) {
    return db.crosswordsByAct[actId];
  }
  return DEFAULT_CROSSWORD_ENTRIES;
}

function buildCrosswordGrid(rawEntries) {
  const cleaned = (rawEntries || [])
    .map((e, idx) => ({
      id: e.id || ('cw_' + idx),
      word: normalizeSpanishWord(e.word || e.answer || ''),
      clue: String(e.clue || '').trim()
    }))
    .filter(e => e.word.length >= 2 && e.clue);

  if (!cleaned.length) {
    return { rows: 0, cols: 0, grid: [], placed: [], acrossClues: [], downClues: [], intersections: 0 };
  }

  // Ordenar de mayor a menor longitud para maximizar intersecciones reales
  const sorted = cleaned.slice().sort((a, b) => b.word.length - a.word.length);
  const cells = new Map(); // "r,c" -> { ch, acrossId, downId }
  const placed = [];
  let intersectionCount = 0;

  const key = (r, c) => `${r},${c}`;
  const getCh = (r, c) => cells.get(key(r, c))?.ch || null;

  const canPlace = (word, r0, c0, dir) => {
    const dr = dir === 'V' ? 1 : 0;
    const dc = dir === 'H' ? 1 : 0;
    // Celda anterior y posterior deben estar vacías
    if (getCh(r0 - dr, c0 - dc) !== null) return -1;
    if (getCh(r0 + dr * word.length, c0 + dc * word.length) !== null) return -1;

    let crosses = 0;
    for (let k = 0; k < word.length; k++) {
      const r = r0 + dr * k;
      const c = c0 + dc * k;
      const existing = cells.get(key(r, c));
      if (existing) {
        if (existing.ch !== word[k]) return -1;
        // Evitar superponer en la misma dirección
        if (dir === 'H' && existing.acrossId) return -1;
        if (dir === 'V' && existing.downId) return -1;
        crosses++;
      } else {
        // Vecinos laterales no deben tocar letras ajenas
        const pr = dir === 'H' ? 1 : 0;
        const pc = dir === 'V' ? 1 : 0;
        if (getCh(r - pr, c - pc) !== null || getCh(r + pr, c + pc) !== null) return -1;
      }
    }
    return crosses;
  };

  const commitPlace = (entry, r0, c0, dir) => {
    const dr = dir === 'V' ? 1 : 0;
    const dc = dir === 'H' ? 1 : 0;
    let crosses = 0;
    for (let k = 0; k < entry.word.length; k++) {
      const r = r0 + dr * k;
      const c = c0 + dc * k;
      const kStr = key(r, c);
      const prev = cells.get(kStr);
      if (prev) {
        crosses++;
        if (dir === 'H') prev.acrossId = entry.id;
        else prev.downId = entry.id;
      } else {
        cells.set(kStr, {
          ch: entry.word[k],
          acrossId: dir === 'H' ? entry.id : null,
          downId: dir === 'V' ? entry.id : null
        });
      }
    }
    intersectionCount += crosses;
    placed.push({ ...entry, r: r0, c: c0, dir, crosses });
  };

  // Colocar la primera palabra horizontal en (0,0)
  commitPlace(sorted[0], 0, 0, 'H');

  for (let i = 1; i < sorted.length; i++) {
    const entry = sorted[i];
    let best = null;
    for (const [kStr, cell] of cells.entries()) {
      const [cr, cc] = kStr.split(',').map(Number);
      for (let k = 0; k < entry.word.length; k++) {
        if (entry.word[k] !== cell.ch) continue;
        // Intentar perpendicular
        for (const dir of ['V', 'H']) {
          const r0 = dir === 'V' ? cr - k : cr;
          const c0 = dir === 'H' ? cc - k : cc;
          const score = canPlace(entry.word, r0, c0, dir);
          if (score > 0 && (!best || score > best.score)) {
            best = { r0, c0, dir, score };
          }
        }
      }
    }
    if (best) {
      commitPlace(entry, best.r0, best.c0, best.dir);
    } else {
      // Fallback limpio separado por una fila si no comparte letras
      let maxR = 0, minC = 0;
      for (const kStr of cells.keys()) {
        const [cr, cc] = kStr.split(',').map(Number);
        if (cr > maxR) maxR = cr;
        if (cc < minC) minC = cc;
      }
      commitPlace(entry, maxR + 2, minC, 'H');
    }
  }

  // Normalizar coordenadas a [0..rows-1] x [0..cols-1]
  let minR = Infinity, maxR = -Infinity, minC = Infinity, maxC = -Infinity;
  for (const kStr of cells.keys()) {
    const [r, c] = kStr.split(',').map(Number);
    if (r < minR) minR = r;
    if (r > maxR) maxR = r;
    if (c < minC) minC = c;
    if (c > maxC) maxC = c;
  }
  const rows = maxR - minR + 1;
  const cols = maxC - minC + 1;
  const grid = Array.from({ length: rows }, () => Array.from({ length: cols }, () => null));

  for (const [kStr, cell] of cells.entries()) {
    const [r, c] = kStr.split(',').map(Number);
    grid[r - minR][c - minC] = { ch: cell.ch, num: 0, acrossId: cell.acrossId, downId: cell.downId };
  }

  placed.forEach(p => {
    p.r -= minR;
    p.c -= minC;
  });

  // Asignar números estándar en orden de lectura
  const startsMap = new Map();
  placed.forEach(p => {
    const sk = `${p.r},${p.c}`;
    if (!startsMap.has(sk)) startsMap.set(sk, []);
    startsMap.get(sk).push(p);
  });

  let nextNum = 1;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const sk = `${r},${c}`;
      if (startsMap.has(sk)) {
        grid[r][c].num = nextNum;
        startsMap.get(sk).forEach(p => { p.num = nextNum; });
        nextNum++;
      }
    }
  }

  const acrossClues = placed.filter(p => p.dir === 'H').sort((a, b) => a.num - b.num);
  const downClues = placed.filter(p => p.dir === 'V').sort((a, b) => a.num - b.num);
  return { rows, cols, grid, placed, acrossClues, downClues, intersections: intersectionCount };
}

// ---------------- Generador dinámico de Sopa de Letras ----------------
function buildWordsearchGrid(words = GAME_WORDSEARCH_WORDS, rows = 8, cols = 8) {
  const cleanWords = (words || []).map(normalizeSpanishWord).filter(w => w.length >= 3 && w.length <= Math.max(rows, cols));
  const grid = Array.from({ length: rows }, () => Array.from({ length: cols }, () => ''));
  const placed = [];
  const dirs = [[0, 1], [1, 0], [0, -1], [1, 1]];
  const alphabet = 'ABCDEFGHIKLMNOPRSTUVWZ';

  for (const w of fisherYatesShuffle(cleanWords)) {
    let ok = false;
    for (let tries = 0; tries < 80 && !ok; tries++) {
      const [dr, dc] = dirs[Math.floor(Math.random() * dirs.length)];
      const r0 = Math.floor(Math.random() * rows);
      const c0 = Math.floor(Math.random() * cols);
      const rEnd = r0 + dr * (w.length - 1);
      const cEnd = c0 + dc * (w.length - 1);
      if (rEnd < 0 || rEnd >= rows || cEnd < 0 || cEnd >= cols) continue;
      let fits = true;
      for (let k = 0; k < w.length; k++) {
        const cur = grid[r0 + dr * k][c0 + dc * k];
        if (cur && cur !== w[k]) { fits = false; break; }
      }
      if (fits) {
        for (let k = 0; k < w.length; k++) {
          grid[r0 + dr * k][c0 + dc * k] = w[k];
        }
        placed.push(w);
        ok = true;
      }
    }
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (!grid[r][c]) grid[r][c] = alphabet[Math.floor(Math.random() * alphabet.length)];
    }
  }
  return { grid, words: placed };
}

// ---------------- Estado de minijuegos y Desafíate ----------------
let gameState = {
  activeGame: 'faults',
  desafiateActiveId: '', // '' = tarjetas de desafíos; 'quiz' | 'faults' | 'crossword' | ...
  desafiateActId: '',
  faultIdx: 0,
  faultShuffledOpts: null,
  faultPicked: null,
  faultChecked: false,
  ohmProblem: null,
  ohmPicked: null,
  ohmChecked: false,
  ohmUseCountdown: false,
  ohmRoundNo: 1,
  matchLeftSel: null,
  matchRightOrder: null,
  matchedIds: [],
  matchError: '',
  orderSeq: ['o3', 'o1', 'o5', 'o2', 'o4'],
  orderChecked: false,
  memDeck: null,
  memOpen: [],
  memMatched: [],
  wsBoard: null,
  wsSelected: [],
  wsFound: [],
  cwActId: '',
  cwLayout: null,
  cwCellValues: {},
  cwDir: 'H',
  cwChecked: false,
  cwLastTime: 0,
  cwAnswers: {},
  puzzlePicks: {},
  puzzleChecked: false,
  customHtmlId: '',
  editingQbId: ''
};

function countExploredByKey(p, key) {
  let n = 0;
  Object.values(p?.explored || {}).forEach(cMap => {
    Object.values(cMap || {}).forEach(entry => {
      if (entry && entry[key]) n++;
    });
  });
  return n;
}

function getDisabledBadgesSet() {
  return new Set(Array.isArray(db?.disabledBadges) ? db.disabledBadges : []);
}

function getProfileBadges(p) {
  const disabled = getDisabledBadgesSet();
  return BADGES_CATALOG.filter(b => !disabled.has(b.id)).map(b => ({
    ...b,
    unlocked: Boolean(b.check(p))
  }));
}

// ---------------- Generador variable de problemas de cálculo técnico ----------------
function makeOhmGameProblem() {
  const randPick = arr => arr[Math.floor(Math.random() * arr.length)];
  const kind = randPick(['I_ohm', 'V_ohm', 'R_ohm', 'P_ac', 'R_led', 'E_kwh']);
  let q = '', exact = 0, unit = '', formula = '', detail = '';

  if (kind === 'I_ohm') {
    const I = randPick([2, 3, 4, 5, 6, 8, 10]);
    const R = randPick([4, 5, 6, 8, 10, 12, 22, 44]);
    const V = I * R;
    exact = I; unit = 'A'; formula = 'I = V / R';
    q = `Una carga resistiva de ${R} Ω se alimenta con ${V} V. ¿Cuál es la corriente que circula?`;
    detail = `${V} V / ${R} Ω = ${I} A`;
  } else if (kind === 'V_ohm') {
    const I = randPick([2, 3, 4, 5, 6, 8]);
    const R = randPick([5, 6, 8, 10, 12, 15, 20]);
    const V = I * R;
    exact = V; unit = 'V'; formula = 'V = I × R';
    q = `Por un circuito de ${R} Ω circulan ${I} A constantes. ¿Qué tensión se está aplicando?`;
    detail = `${I} A × ${R} Ω = ${V} V`;
  } else if (kind === 'R_ohm') {
    const R = randPick([10, 12, 15, 20, 22, 44, 55]);
    const I = randPick([2, 4, 5, 10]);
    const V = R * I;
    exact = R; unit = 'Ω'; formula = 'R = V / I';
    q = `Un calefactor toma ${I} A al conectarse a ${V} V. ¿Cuál es su resistencia equivalente?`;
    detail = `${V} V / ${I} A = ${R} Ω`;
  } else if (kind === 'P_ac') {
    const V = randPick([12, 24, 110, 220]);
    const I = randPick([2, 3, 4, 5, 8, 10]);
    const P = V * I;
    exact = P; unit = 'W'; formula = 'P = V × I';
    q = `Una carga puramente resistiva absorbe ${I} A bajo ${V} V. ¿Cuál es su potencia activa?`;
    detail = `${V} V × ${I} A = ${P} W`;
  } else if (kind === 'R_led') {
    const Vs = randPick([5, 9, 12]);
    const Vled = 2;
    const I_mA = randPick([10, 20]);
    const R = Math.round(((Vs - Vled) / (I_mA / 1000)));
    exact = R; unit = 'Ω'; formula = 'R = (Vfuente − Vled) / I';
    q = `Debes conectar un LED (Vled = 2 V, I = ${I_mA} mA) a una fuente de ${Vs} V CC. ¿Qué resistencia limitadora necesitas?`;
    detail = `(${Vs} − 2) V / ${I_mA / 1000} A = ${R} Ω`;
  } else {
    const P_w = randPick([500, 1000, 1500, 2000, 2500]);
    const hrs = randPick([2, 3, 4, 5]);
    const E = +((P_w / 1000) * hrs).toFixed(2);
    exact = E; unit = 'kWh'; formula = 'E = (P / 1000) × t';
    q = `Un equipo de ${P_w} W opera durante ${hrs} horas continuas. ¿Cuánta energía consume?`;
    detail = `${P_w / 1000} kW × ${hrs} h = ${E} kWh`;
  }

  const answer = `${exact} ${unit}`;
  const candidates = [
    exact,
    +(exact * 2).toFixed(2),
    Math.max(0.5, +(exact / 2).toFixed(2)),
    +(exact + Math.max(1, Math.round(exact * 0.25))).toFixed(2)
  ];
  const uniqueOpts = [...new Set(candidates.map(n => `${n} ${unit}`))];
  let extra = 1;
  while (uniqueOpts.length < 4) {
    const val = `${+(exact + extra * 3).toFixed(2)} ${unit}`;
    if (!uniqueOpts.includes(val)) uniqueOpts.push(val);
    extra++;
  }

  return {
    id: `ohm_${kind}_${exact}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    q,
    answer,
    formula,
    detail,
    opts: fisherYatesShuffle(uniqueOpts.slice(0, 4))
  };
}

// ---------------- Banco de preguntas aleatorio (Fisher-Yates + optionId) ----------------
function normalizeQuestion(qItem, idx = 0) {
  if (!qItem) return null;
  if (Array.isArray(qItem)) {
    const rawOpts = Array.isArray(qItem[1]) ? qItem[1] : [];
    const options = rawOpts.map((txt, oi) => ({ id: 'opt_' + oi, text: String(txt) }));
    const cIdx = Math.max(0, Math.min(options.length - 1, Number(qItem[2]) || 0));
    return {
      id: 'q_base_' + idx,
      text: String(qItem[0] || ''),
      options,
      correctOptionId: options[cIdx]?.id || 'opt_0',
      feedback: String(qItem[3] || 'Revisa los fundamentos eléctricos aplicados en esta actividad.'),
      topic: '',
      difficulty: 'Intermedio',
      imageMediaId: ''
    };
  }
  const options = Array.isArray(qItem.options)
    ? qItem.options.map((o, oi) => typeof o === 'string' ? { id: 'opt_' + oi, text: o } : { id: o.id || ('opt_' + oi), text: String(o.text || '') })
    : [];
  const validCorrect = options.some(o => o.id === qItem.correctOptionId)
    ? qItem.correctOptionId
    : (options[0]?.id || 'opt_0');
  return {
    id: qItem.id || ('q_' + idx),
    text: String(qItem.text || qItem.q || ''),
    options,
    correctOptionId: validCorrect,
    feedback: String(qItem.feedback || qItem.explain || ''),
    topic: String(qItem.topic || ''),
    difficulty: qItem.difficulty || 'Intermedio',
    imageMediaId: qItem.imageMediaId || ''
  };
}

function getActivityChallengeConfig(act) {
  const actId = act?.id || '';
  const saved = (db?.challengeConfig && actId) ? db.challengeConfig[actId] : null;
  return {
    quizCount: Math.max(1, Math.min(10, Number(saved?.quizCount) || 4)),
    quizRandom: saved?.quizRandom !== undefined ? Boolean(saved.quizRandom) : true,
    timerMode: saved?.timerMode === 'countdown' ? 'countdown' : 'elapsed',
    timerSeconds: Math.max(15, Math.min(600, Number(saved?.timerSeconds) || 90))
  };
}

function getActivityQuestionBank(act) {
  if (!act) return [];
  const saved = db?.questionBanks?.[act.id];
  const raw = (Array.isArray(saved) && saved.length) ? saved : (Array.isArray(act.quiz) ? act.quiz : []);
  return raw.map((item, idx) => normalizeQuestion(item, idx)).filter(Boolean);
}

function getEffectiveChallengeQuestions(act) {
  const bank = getActivityQuestionBank(act);
  if (!bank.length) return [];
  const cfg = getActivityChallengeConfig(act);
  const selected = cfg.quizRandom
    ? fisherYatesShuffle(bank).slice(0, Math.min(cfg.quizCount, bank.length))
    : bank.slice(0, Math.min(cfg.quizCount, bank.length));
  // Mezclar también el orden de las opciones A/B/C/D preservando correctOptionId
  return selected.map(q => ({
    ...q,
    shuffledOptions: fisherYatesShuffle(q.options)
  }));
}

function ensureCrosswordForActivity(actId = '') {
  if (!gameState.cwLayout || gameState.cwActId !== actId) {
    const entries = getCrosswordEntriesForActivity(actId);
    gameState.cwActId = actId;
    gameState.cwLayout = buildCrosswordGrid(entries);
    gameState.cwCellValues = {};
    gameState.cwChecked = false;
    gameState.cwLastTime = 0;
  }
  return gameState.cwLayout;
}

// ---------------- Render de cada minijuego con cronómetro y anti-abuso ----------------
function renderArcadeGameHTML(compact = false, forcedMode = null, actId = '') {
  const g = forcedMode || gameState.activeGame || 'faults';
  let body = '';

  if (g === 'ohm_rush') {
    if (!gameState.ohmProblem) {
      gameState.ohmProblem = makeOhmGameProblem();
      electroTimer.start({
        mode: gameState.ohmUseCountdown ? 'countdown' : 'elapsed',
        limitSec: 30,
        contextKey: 'ohm_rush',
        onExpire: () => {
          if (!gameState.ohmChecked) {
            gameState.ohmChecked = true;
            if (typeof render === 'function') render();
          }
        }
      });
    }
    const pr = gameState.ohmProblem;
    const isRight = gameState.ohmChecked && gameState.ohmPicked === pr.answer;
    body = `<div class="subpanel">
      <div class="spread" style="gap:8px;flex-wrap:wrap;">
        <div class="eyebrow">Reto de cálculo técnico · Valores variables (Ronda #${gameState.ohmRoundNo})</div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          ${electroTimer.renderPillHtml()}
          <button type="button" class="btn secondary" style="padding:4px 10px;font-size:12px;" data-act="gameohmtogglertimer">${gameState.ohmUseCountdown ? '⏳ Límite 30s activo' : '⏱ Cronómetro libre'}</button>
        </div>
      </div>
      <h3 style="margin:10px 0;">${esc(pr.q)}</h3>
      <div class="grid g2" style="margin:12px 0;">
        ${pr.opts.map(opt => {
          const isPick = gameState.ohmPicked === opt;
          const cls = gameState.ohmChecked ? (opt === pr.answer ? 'good' : (isPick ? 'bad' : '')) : '';
          return `<label class="option ${cls}" style="margin:0;">
            <input type="radio" name="ohmgame" ${isPick ? 'checked' : ''} ${gameState.ohmChecked ? 'disabled' : ''} data-act="gameohmpick:${esc(opt)}"> ${esc(opt)}
          </label>`;
        }).join('')}
      </div>
      ${gameState.ohmChecked ? `<div class="feedback ${isRight ? 'good' : 'bad'}">
        <strong>${isRight ? '¡Cálculo correcto!' : (gameState.ohmPicked ? 'Revisión de fórmula:' : 'Tiempo concluido — Revisión de fórmula:')}</strong>
        Fórmula: <code>${esc(pr.formula)}</code> · Procedimiento: <code>${esc(pr.detail)}</code> · Resultado: <strong>${esc(pr.answer)}</strong> · Tiempo: <strong>${electroTimer.formatMMSS(electroTimer.elapsedSec)}</strong>.
      </div>` : ''}
      <div class="actions" style="margin-top:12px;">
        ${gameState.ohmChecked
          ? btn('Siguiente cálculo con nuevos valores', 'gameohmnext', 'primary')
          : btn('Verificar respuesta', 'gameohmcheck', 'primary', gameState.ohmPicked ? '' : 'disabled')}
      </div>
    </div>`;
  } else if (g === 'match') {
    if (!gameState.matchRightOrder) {
      gameState.matchRightOrder = fisherYatesShuffle(GAME_MATCH_PAIRS);
      electroTimer.start({ mode: 'elapsed', contextKey: 'match' });
    }
    const remainingRight = GAME_MATCH_PAIRS.filter(x => !gameState.matchedIds.includes(x.id));
    const orderedRight = gameState.matchRightOrder;
    const bestRec = profile()?.personalRecords?.['match'];
    body = `<div class="subpanel">
      <div class="spread" style="gap:8px;flex-wrap:wrap;">
        <div class="eyebrow">Asociación técnica · Protección y componentes IEC</div>
        <div style="display:flex;gap:8px;align-items:center;">
          ${electroTimer.renderPillHtml()}
          <span class="tag ${remainingRight.length === 0 ? 'ok' : 'now'}">${gameState.matchedIds.length} / ${GAME_MATCH_PAIRS.length} parejas</span>
        </div>
      </div>
      <p class="muted" style="margin:6px 0 12px;">Haz clic primero en un componente (izquierda) y luego en su función eléctrica (derecha).${bestRec ? ` Mejor tiempo personal: <strong>${electroTimer.formatMMSS(bestRec)}</strong>.` : ''}</p>
      ${gameState.matchError ? `<div class="feedback bad" style="margin-bottom:10px;">${esc(gameState.matchError)}</div>` : ''}
      ${remainingRight.length === 0
        ? `<div class="feedback good"><strong>¡Tablero completado en ${electroTimer.formatMMSS(electroTimer.elapsedSec)}!</strong> Relacionaste correctamente todos los componentes de protección y electrónica.</div>
           <div class="actions" style="margin-top:10px;">${btn('Jugar otra vez (sin costo)', 'matchreset', 'primary')}</div>`
        : `<div class="grid g2">
            <div class="stack" style="gap:8px;">
              ${GAME_MATCH_PAIRS.map(pItem => {
                const done = gameState.matchedIds.includes(pItem.id);
                const sel = gameState.matchLeftSel === pItem.id;
                return `<button type="button" class="btn ${sel ? 'primary' : 'secondary'}" style="justify-content:flex-start;text-align:left;${done ? 'opacity:.45;' : ''}" ${done ? 'disabled' : ''} data-act="matchleft:${pItem.id}">${done ? '✓ ' : ''}${esc(pItem.left)}</button>`;
              }).join('')}
            </div>
            <div class="stack" style="gap:8px;">
              ${orderedRight.map(pItem => {
                const done = gameState.matchedIds.includes(pItem.id);
                return `<button type="button" class="btn secondary" style="justify-content:flex-start;text-align:left;white-space:normal;height:auto;padding:10px 12px;${done ? 'opacity:.45;' : ''}" ${done ? 'disabled' : ''} data-act="matchright:${pItem.id}">${done ? '✓ ' : ''}${esc(pItem.right)}</button>`;
              }).join('')}
            </div>
          </div>`}
    </div>`;
  } else if (g === 'order') {
    if (!electroTimer.running && !gameState.orderChecked && electroTimer.contextKey !== 'order') {
      electroTimer.start({ mode: 'elapsed', contextKey: 'order' });
    }
    const stepMap = Object.fromEntries(GAME_ORDER_STEPS.map(s => [s.id, s.text.replace(/^\d+\.\s*/, '')]));
    const isCorrect = gameState.orderChecked && gameState.orderSeq.every((id, idx) => id === GAME_ORDER_STEPS[idx].id);
    body = `<div class="subpanel">
      <div class="spread" style="gap:8px;flex-wrap:wrap;">
        <div class="eyebrow">Ordenamiento de procedimientos · 5 Reglas de oro sin tensión</div>
        ${electroTimer.renderPillHtml()}
      </div>
      <p class="muted" style="margin:6px 0 12px;">Ordena secuencialmente los pasos seguros para intervenir un tablero eléctrico usando ↑ y ↓.</p>
      <div class="stack" style="gap:8px;">
        ${gameState.orderSeq.map((sid, idx) => `<div class="spread" style="padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--panel2);gap:8px;">
          <span><strong>Paso ${idx + 1}:</strong> ${esc(stepMap[sid] || sid)}</span>
          <div style="display:flex;gap:4px;">
            ${btn('↑', `ordermove:${idx}:-1`, 'secondary', idx === 0 ? 'disabled' : '')}
            ${btn('↓', `ordermove:${idx}:1`, 'secondary', idx === gameState.orderSeq.length - 1 ? 'disabled' : '')}
          </div>
        </div>`).join('')}
      </div>
      ${gameState.orderChecked ? `<div class="feedback ${isCorrect ? 'good' : 'bad'}" style="margin-top:12px;">
        ${isCorrect ? `<strong>¡Secuencia segura perfecta en ${electroTimer.formatMMSS(electroTimer.elapsedSec)}!</strong> Aplicaste correctamente las reglas de oro sin tensión.` : '<strong>Revisa el orden:</strong> Primero se corta la alimentación, luego se bloquea, se verifica ausencia de tensión, se trabaja y recién al final se aísla/energiza.'}
      </div>` : ''}
      <div class="actions" style="margin-top:12px;">
        ${btn('Comprobar secuencia', 'ordercheck', 'primary')}
        ${btn('Mezclar de nuevo', 'orderreset', 'secondary')}
      </div>
    </div>`;
  } else if (g === 'memory') {
    if (!gameState.memDeck) {
      const cards = [];
      GAME_MEMORY_CARDS.forEach(m => {
        cards.push({ cid: m.key + '_a', key: m.key, txt: m.label });
        cards.push({ cid: m.key + '_b', key: m.key, txt: m.pair });
      });
      gameState.memDeck = fisherYatesShuffle(cards);
      electroTimer.start({ mode: 'elapsed', contextKey: 'memory' });
    }
    const allFound = gameState.memMatched.length === GAME_MEMORY_CARDS.length;
    const bestRec = profile()?.personalRecords?.['memory'];
    body = `<div class="subpanel">
      <div class="spread" style="gap:8px;flex-wrap:wrap;">
        <div class="eyebrow">Juego de memoria · Magnitudes y unidades</div>
        <div style="display:flex;gap:8px;align-items:center;">
          ${electroTimer.renderPillHtml()}
          <span class="tag ${allFound ? 'ok' : 'now'}">${gameState.memMatched.length} / ${GAME_MEMORY_CARDS.length} pares</span>
        </div>
      </div>
      ${bestRec ? `<small class="muted" style="display:block;margin-top:4px;">Mejor marca personal: <strong>${electroTimer.formatMMSS(bestRec)}</strong></small>` : ''}
      <div class="grid g4" style="margin:12px 0;">
        ${gameState.memDeck.map(card => {
          const isMatched = gameState.memMatched.includes(card.key);
          const isOpen = isMatched || gameState.memOpen.includes(card.cid);
          return `<button type="button" class="card" style="min-height:84px;display:grid;place-items:center;text-align:center;padding:10px;border-color:${isMatched ? 'var(--cyan)' : (isOpen ? '#fbbf24' : 'var(--line)')};background:${isOpen ? 'var(--panel2)' : 'var(--panel)'};cursor:pointer;" ${isMatched ? 'disabled' : ''} data-act="memflip:${card.cid}">
            <strong style="font-size:13px;">${isOpen ? esc(card.txt) : '?'}</strong>
          </button>`;
        }).join('')}
      </div>
      ${allFound ? `<div class="feedback good"><strong>¡Memoria completada en ${electroTimer.formatMMSS(electroTimer.elapsedSec)}!</strong> Relacionaste todas las magnitudes eléctricas y sus unidades.</div>` : ''}
      <div class="actions">${btn('Barajar tablero nuevo', 'memreset', 'secondary')}</div>
    </div>`;
  } else if (g === 'wordsearch') {
    if (!gameState.wsBoard) {
      gameState.wsBoard = buildWordsearchGrid(GAME_WORDSEARCH_WORDS, 8, 8);
      gameState.wsSelected = [];
      gameState.wsFound = [];
      electroTimer.start({ mode: 'elapsed', contextKey: 'wordsearch' });
    }
    const ws = gameState.wsBoard;
    const allFound = ws.words.length > 0 && gameState.wsFound.length === ws.words.length;
    body = `<div class="subpanel">
      <div class="spread" style="gap:8px;flex-wrap:wrap;">
        <div class="eyebrow">Sopa de letras eléctrica (tablero dinámico)</div>
        <div style="display:flex;gap:8px;align-items:center;">
          ${electroTimer.renderPillHtml()}
          <span class="tag ${allFound ? 'ok' : 'now'}">${gameState.wsFound.length} / ${ws.words.length} palabras</span>
        </div>
      </div>
      <p class="muted" style="margin:6px 0 10px;">Haz clic en las letras en orden para formar un término técnico y presiona <strong>Validar palabra</strong>.</p>
      <div style="display:grid;grid-template-columns:repeat(8,minmax(0,42px));max-width:364px;gap:4px;margin-bottom:10px;">
        ${ws.grid.map((row, r) => row.map((ch, c) => {
          const pos = `${r}-${c}`;
          const isSel = gameState.wsSelected.includes(pos);
          return `<button type="button" class="btn ${isSel ? 'primary' : 'secondary'}" style="padding:8px 0;justify-content:center;font-weight:800;" data-act="wscell:${pos}">${ch}</button>`;
        }).join('')).join('')}
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
        ${ws.words.map(w => `<span class="tag ${gameState.wsFound.includes(w) ? 'ok' : ''}">${gameState.wsFound.includes(w) ? '✓ ' : ''}${w}</span>`).join('')}
      </div>
      ${allFound ? `<div class="feedback good" style="margin-bottom:10px;"><strong>¡Sopa de letras completada en ${electroTimer.formatMMSS(electroTimer.elapsedSec)}!</strong></div>` : ''}
      <div class="actions">
        ${btn('Validar palabra seleccionada', 'wscheck', 'primary', gameState.wsSelected.length < 3 ? 'disabled' : '')}
        ${btn('Limpiar selección', 'wsclear', 'secondary')}
        ${btn('Nuevo tablero aleatorio', 'wsreset', 'secondary')}
      </div>
    </div>`;
  } else if (g === 'crossword') {
    const layout = ensureCrosswordForActivity(actId);
    if (!electroTimer.running && !gameState.cwChecked && electroTimer.contextKey !== ('cw:' + actId)) {
      electroTimer.start({ mode: 'elapsed', contextKey: 'cw:' + actId });
    }
    const isEditTeacher = typeof isTeacherUI === 'function' && isTeacherUI() && typeof editorState !== 'undefined' && editorState.activityEditMode;
    let totalLetters = 0, correctLetters = 0;
    for (let r = 0; r < layout.rows; r++) {
      for (let c = 0; c < layout.cols; c++) {
        const cell = layout.grid[r][c];
        if (!cell) continue;
        totalLetters++;
        const entered = normalizeSpanishWord(gameState.cwCellValues[`${r}-${c}`] || '');
        if (entered === cell.ch) correctLetters++;
      }
    }
    const allSolved = gameState.cwChecked && totalLetters > 0 && correctLetters === totalLetters;
    const bestRec = profile()?.personalRecords?.['cw:' + (actId || 'global')];

    const gridCellsHtml = layout.grid.map((row, r) => row.map((cell, c) => {
      if (!cell) return '<div class="cw-cell-box is-black" aria-hidden="true"></div>';
      const k = `${r}-${c}`;
      const val = normalizeSpanishWord(gameState.cwCellValues[k] || '').slice(0, 1);
      const cls = gameState.cwChecked ? (val === cell.ch ? 'is-good' : 'is-bad') : '';
      return `<div class="cw-cell-box is-letter ${cls}">
        ${cell.num ? `<span class="cw-cell-num">${cell.num}</span>` : ''}
        <input class="cw-cell-inp" type="text" maxlength="1" autocomplete="off" spellcheck="false"
          data-cwcell="${k}" data-r="${r}" data-c="${c}"
          aria-label="Fila ${r + 1}, columna ${c + 1}${cell.num ? ', inicio pista ' + cell.num : ''}"
          value="${esc(val)}">
      </div>`;
    }).join('')).join('');

    const teacherCwEditor = isEditTeacher && actId ? `<details style="margin-top:14px;border-top:1px dashed var(--line);padding-top:10px;">
      <summary style="cursor:pointer;font-weight:700;font-size:13px;color:var(--cyan);">Configurar palabras y pistas del crucigrama de esta actividad</summary>
      <div class="stack" style="gap:6px;margin:10px 0;">
        ${getCrosswordEntriesForActivity(actId).map((en, idx) => `<div class="spread" style="padding:6px 10px;border:1px solid var(--line);border-radius:8px;gap:8px;">
          <small><strong>${esc(normalizeSpanishWord(en.word))}</strong>: ${esc(en.clue)}</small>
          ${getCrosswordEntriesForActivity(actId).length > 2 ? btn('Quitar', `cwdelword:${actId}:${idx}`, 'danger', 'style="padding:4px 8px;font-size:12px;"') : ''}
        </div>`).join('')}
      </div>
      <form id="cwAddWordForm" data-actid="${esc(actId)}">
        <div class="grid g2">
          <div class="field"><label for="cwNewWord">Palabra técnica (sin espacios) *</label><input id="cwNewWord" required maxlength="18" placeholder="Ej. CONTACTOR"></div>
          <div class="field"><label for="cwNewClue">Pista o definición *</label><input id="cwNewClue" required maxlength="140" placeholder="Ej. Interruptor accionado por bobina electromagnética"></div>
        </div>
        <button type="submit" class="btn primary">+ Agregar palabra y regenerar crucigrama</button>
      </form>
    </details>` : '';

    body = `<div class="subpanel">
      <div class="spread" style="gap:8px;flex-wrap:wrap;">
        <div class="eyebrow">Crucigrama técnico 2D · ${layout.placed.length} palabras · ${layout.intersections} cruce(s)</div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          ${electroTimer.renderPillHtml()}
          <button type="button" class="btn secondary" style="padding:4px 10px;font-size:12px;" data-act="cwdir">Dirección: ${gameState.cwDir === 'V' ? 'Vertical ↓' : 'Horizontal →'}</button>
        </div>
      </div>
      <div class="note" style="margin:8px 0 12px;font-size:12.5px;">
        <strong>Regla de escritura:</strong> Escribe una letra por casilla en mayúsculas automáticas, <strong>sin tildes ni espacios</strong> (usa flechas o teclado para desplazarte).${bestRec ? ` Mejor marca: <strong>${electroTimer.formatMMSS(bestRec)}</strong>.` : ''}
      </div>
      <div class="cw-grid-wrap">
        <div class="cw-grid" style="grid-template-columns:repeat(${layout.cols}, auto);" role="grid" aria-label="Tablero de crucigrama técnico">
          ${gridCellsHtml}
        </div>
      </div>
      <div class="grid g2" style="margin-top:14px;">
        <div class="subpanel" style="padding:10px 12px;">
          <strong style="display:block;margin-bottom:6px;">Horizontales (→)</strong>
          <ul style="margin:0 0 0 16px;font-size:13px;">
            ${layout.acrossClues.map(cl => `<li><strong>${cl.num}.</strong> ${esc(cl.clue)} <small class="muted">(${cl.word.length} letras)</small></li>`).join('') || '<li class="muted">—</li>'}
          </ul>
        </div>
        <div class="subpanel" style="padding:10px 12px;">
          <strong style="display:block;margin-bottom:6px;">Verticales (↓)</strong>
          <ul style="margin:0 0 0 16px;font-size:13px;">
            ${layout.downClues.map(cl => `<li><strong>${cl.num}.</strong> ${esc(cl.clue)} <small class="muted">(${cl.word.length} letras)</small></li>`).join('') || '<li class="muted">—</li>'}
          </ul>
        </div>
      </div>
      ${gameState.cwChecked ? `<div class="feedback ${allSolved ? 'good' : 'bad'}" style="margin-top:12px;">
        ${allSolved
          ? `<strong>¡Crucigrama completado en ${electroTimer.formatMMSS(gameState.cwLastTime || electroTimer.elapsedSec)}!</strong> Todas las intersecciones técnicas son correctas.`
          : `Llevas ${correctLetters} de ${totalLetters} letras correctas. Revisa las casillas marcadas en rojo y verifica los cruces.`}
      </div>` : ''}
      <div class="actions" style="margin-top:12px;">
        ${btn('Comprobar crucigrama', 'cwcheck', 'primary')}
        ${btn('Reiniciar casillas', 'cwreset', 'secondary')}
      </div>
      ${teacherCwEditor}
    </div>`;
  } else if (g === 'puzzle') {
    if (!electroTimer.running && !gameState.puzzleChecked && electroTimer.contextKey !== 'puzzle') {
      electroTimer.start({ mode: 'elapsed', contextKey: 'puzzle' });
    }
    const allOk = gameState.puzzleChecked && GAME_PUZZLE_PIECES.every(pz => gameState.puzzlePicks[pz.id] === pz.part);
    body = `<div class="subpanel">
      <div class="spread" style="gap:8px;flex-wrap:wrap;">
        <div class="eyebrow">Rompecabezas de conexión · Tablero residencial</div>
        ${electroTimer.renderPillHtml()}
      </div>
      <p class="muted" style="margin:6px 0 12px;">Asigna la protección o elemento correcto a cada ubicación del tablero eléctrico.</p>
      <div class="grid g2">
        ${GAME_PUZZLE_PIECES.map(pz => {
          const pick = gameState.puzzlePicks[pz.id] || '';
          return `<div class="field" style="margin:0;">
            <label for="pz_${pz.id}"><strong>${esc(pz.slot)}</strong></label>
            <select id="pz_${pz.id}" data-puzzle="${pz.id}">
              <option value="">— Selecciona pieza —</option>
              ${GAME_PUZZLE_PIECES.map(opt => `<option value="${esc(opt.part)}" ${pick === opt.part ? 'selected' : ''}>${esc(opt.part)}</option>`).join('')}
            </select>
          </div>`;
        }).join('')}
      </div>
      ${gameState.puzzleChecked ? `<div class="feedback ${allOk ? 'good' : 'bad'}" style="margin-top:10px;">
        ${allOk ? `<strong>¡Tablero ensamblado correctamente en ${electroTimer.formatMMSS(electroTimer.elapsedSec)}!</strong>` : 'Revisa la función de cada protección y su orden dentro del tablero.'}
      </div>` : ''}
      <div class="actions" style="margin-top:12px;">
        ${btn('Verificar armado', 'puzzlecheck', 'primary')}
        ${btn('Reiniciar', 'puzzlereset', 'secondary')}
      </div>
    </div>`;
  } else if (g === 'custom_html') {
    const htmlGames = typeof getCustomModulesList === 'function' ? getCustomModulesList('game') : [];
    const activeMod = htmlGames.find(m => m.id === gameState.customHtmlId) || htmlGames[0] || null;
    body = `<div class="subpanel">
      <div class="spread" style="margin-bottom:10px;gap:8px;flex-wrap:wrap;">
        <div class="eyebrow">Juegos HTML personalizados (entorno aislado sandbox)</div>
        ${isTeacherUI() ? btn('Cargar juego HTML en Laboratorio', 'nav:lab', 'secondary') : ''}
      </div>
      ${htmlGames.length
        ? `<div class="tabs" style="margin-bottom:10px;">${htmlGames.map(m => `<button type="button" class="${activeMod?.id === m.id ? 'active' : ''}" data-act="gamecustomsel:${m.id}">${esc(m.title)}</button>`).join('')}</div>
           ${activeMod && typeof renderSandboxedModuleFrame === 'function' ? renderSandboxedModuleFrame(activeMod, 'gamehtml_' + activeMod.id) : ''}`
        : '<div class="note">El docente puede incorporar juegos HTML autónomos desde <strong>Laboratorio → Simuladores → Agregar módulo HTML (Juego)</strong> o en <strong>Activar modo de edición → Desafíate</strong>.</div>'}
    </div>`;
  } else {
    // DETECTIVES DE CIRCUITO con esquema SVG y opciones mezcladas por Fisher-Yates
    const fc = GAME_FAULTS_CASES[gameState.faultIdx % GAME_FAULTS_CASES.length];
    if (!gameState.faultShuffledOpts || gameState.faultShuffledOpts.caseId !== fc.id) {
      gameState.faultShuffledOpts = { caseId: fc.id, opts: fisherYatesShuffle(fc.opts) };
      electroTimer.start({ mode: 'elapsed', contextKey: 'fault:' + fc.id });
    }
    const opts = gameState.faultShuffledOpts.opts;
    const isHit = gameState.faultChecked && gameState.faultPicked === fc.correctId;
    body = `<div class="subpanel">
      <div class="spread" style="gap:8px;flex-wrap:wrap;">
        <div class="eyebrow">Detective de circuito · Caso ${(gameState.faultIdx % GAME_FAULTS_CASES.length) + 1} de ${GAME_FAULTS_CASES.length}</div>
        ${electroTimer.renderPillHtml()}
      </div>
      <h3 style="margin:8px 0;">${esc(fc.title)}</h3>
      ${renderFaultSchematicSVG(fc.id)}
      <div class="note" style="margin-bottom:12px;"><strong>Síntoma observado en taller:</strong> ${esc(fc.clue)}</div>
      <div class="stack" style="gap:8px;">
        ${opts.map(o => {
          const picked = gameState.faultPicked === o.id;
          const cls = gameState.faultChecked ? (o.id === fc.correctId ? 'good' : (picked ? 'bad' : '')) : '';
          return `<label class="option ${cls}" style="margin:0;">
            <input type="radio" name="faultgame" ${picked ? 'checked' : ''} ${gameState.faultChecked ? 'disabled' : ''} data-act="faultpick:${esc(o.id)}"> ${esc(o.text)}
          </label>`;
        }).join('')}
      </div>
      ${gameState.faultChecked ? `<div class="feedback ${isHit ? 'good' : 'bad'}" style="margin-top:12px;">
        <strong>${isHit ? `¡Diagnóstico certero en ${electroTimer.formatMMSS(electroTimer.elapsedSec)}!` : 'Pista técnica de revisión:'}</strong><br>${esc(fc.explain)}
      </div>` : ''}
      <div class="actions" style="margin-top:12px;">
        ${gameState.faultChecked
          ? btn('Siguiente caso técnico', 'faultnext', 'primary')
          : btn('Comprobar diagnóstico', 'faultcheck', 'primary', !gameState.faultPicked ? 'disabled' : '')}
      </div>
    </div>`;
  }

  return `<div class="${compact ? '' : 'card'}">
    ${forcedMode ? '' : `<div class="tabs" style="margin-bottom:14px;">
      ${GAME_MODE_LIST.map(([gid, glabel]) => `<button type="button" class="${g === gid ? 'active' : ''}" data-act="gamemode:${gid}">${esc(glabel)}</button>`).join('')}
    </div>`}
    ${body}
  </div>`;
}

// ---------------- Tarjetas visuales de Desafíate (Sección 10) ----------------
const DESAFIATE_CARDS_CATALOG = [
  { id: 'quiz', icon: '🎲', title: 'Banco de preguntas aleatorias', type: 'Preguntas aleatorias', diff: 'Intermedio', xp: 25, desc: 'Reto técnico de análisis con preguntas no repetidas, opciones mezcladas y retroalimentación inmediata.', claimPrefix: 'quiz:' },
  { id: 'crossword', icon: '✍', title: 'Crucigrama técnico 2D', type: 'Crucigrama', diff: 'Intermedio', xp: 20, desc: 'Cuadrícula real con palabras eléctricas cruzadas, pistas horizontales y verticales.', claimPrefix: 'cw:' },
  { id: 'faults', icon: '🔍', title: 'Detectives eléctricos', type: 'Diagnóstico de fallas', diff: 'Avanzado', xp: 15, desc: 'Analiza esquemas con fallas reales de taller y determina la causa técnica.', claimPrefix: 'fault:' },
  { id: 'ohm_rush', icon: '🧮', title: 'Reto de cálculo técnico', type: 'Cálculo aplicado', diff: 'Intermedio', xp: 15, desc: 'Resuelve problemas con valores variables de Ley de Ohm, potencia, LED y energía.', claimPrefix: 'ohm:' },
  { id: 'memory', icon: '🧠', title: 'Memoria eléctrica', type: 'Memoria', diff: 'Básico', xp: 20, desc: 'Encuentra los pares entre magnitudes eléctricas y sus unidades normalizadas.', claimPrefix: 'memory' },
  { id: 'match', icon: '🔗', title: 'Asociación de conceptos IEC', type: 'Asociación', diff: 'Básico', xp: 20, desc: 'Relaciona cada dispositivo de protección o maniobra con su función exacta.', claimPrefix: 'match' },
  { id: 'order', icon: '📋', title: 'Ordenar procedimientos seguros', type: 'Secuencia', diff: 'Básico', xp: 15, desc: 'Ordena correctamente las cinco reglas de oro para intervenir un tablero sin tensión.', claimPrefix: 'order' },
  { id: 'wordsearch', icon: '🔎', title: 'Sopa de letras eléctrica', type: 'Sopa de letras', diff: 'Básico', xp: 15, desc: 'Encuentra términos técnicos en un tablero que cambia en cada nuevo intento.', claimPrefix: 'ws_complete' },
  { id: 'puzzle', icon: '🧩', title: 'Rompecabezas de tablero', type: 'Armado', diff: 'Intermedio', xp: 15, desc: 'Ubica cada protección y componente en el punto correcto de un tablero residencial.', claimPrefix: 'puzzle' }
];

function getActivityDesafiateCards(act) {
  const actId = act?.id || '';
  const disabledSet = new Set(Array.isArray(db?.disabledChallenges?.[actId]) ? db.disabledChallenges[actId] : []);
  const orderSaved = Array.isArray(db?.challengeConfig?.[actId]?.cardOrder) ? db.challengeConfig[actId].cardOrder : null;
  let cards = DESAFIATE_CARDS_CATALOG.slice();
  const htmlGames = typeof getCustomModulesList === 'function' ? getCustomModulesList('game') : [];
  if (htmlGames.length) {
    cards.push({ id: 'custom_html', icon: '🕹', title: 'Juegos HTML interactivos', type: 'HTML aislado', diff: 'Variable', xp: 15, desc: `${htmlGames.length} juego(s) interactivo(s) incorporado(s) por el docente.`, claimPrefix: 'custom_html' });
  }
  if (orderSaved) {
    const pos = id => { const i = orderSaved.indexOf(id); return i >= 0 ? i : 999; };
    cards.sort((a, b) => pos(a.id) - pos(b.id));
  }
  return cards.map(c => ({ ...c, hidden: disabledSet.has(c.id) }));
}

function renderDesafiateHubHTML(act, actIdx) {
  const actId = act?.id || '';
  const isTeacher = typeof isTeacherUI === 'function' && isTeacherUI();
  const editOn = Boolean(isTeacher && typeof editorState !== 'undefined' && editorState.activityEditMode);
  if (gameState.desafiateActId !== actId) {
    gameState.desafiateActId = actId;
    gameState.desafiateActiveId = '';
  }

  const activeId = gameState.desafiateActiveId;
  if (activeId) {
    const backBar = `<div class="spread" style="margin-bottom:12px;gap:8px;flex-wrap:wrap;">
      ${btn('← Volver a desafíos', 'desafiateback', 'secondary')}
      ${btn('Mis recompensas', 'nav:rewards', 'secondary')}
    </div>`;
    if (activeId === 'quiz') {
      return `<div class="subpanel" style="margin-top:16px;">
        ${backBar}
        ${typeof challengeHTML === 'function' ? challengeHTML() : ''}
      </div>${renderQuestionBankEditor(act)}`;
    }
    return `<div class="subpanel" style="margin-top:16px;">
      ${backBar}
      ${renderArcadeGameHTML(true, activeId, actId)}
    </div>`;
  }

  const cards = getActivityDesafiateCards(act);
  const visibleCards = editOn ? cards : cards.filter(c => !c.hidden);
  const p = typeof profile === 'function' ? profile() : null;

  const cardsHtml = visibleCards.map((c, idx) => {
    const claimKey = c.claimPrefix.endsWith(':') ? c.claimPrefix + actId : c.claimPrefix;
    const claimed = c.id !== 'faults' && c.id !== 'ohm_rush' && hasClaimedReward(claimKey);
    const recKey = c.id === 'quiz' ? 'quiz:' + actId : (c.id === 'crossword' ? 'cw:' + actId : c.id);
    const bestTime = p?.personalRecords?.[recKey];
    return `<article class="challenge-card" style="opacity:${c.hidden ? 0.55 : 1};">
      <div class="spread" style="gap:6px;flex-wrap:wrap;">
        <span class="tag now">${c.icon} ${esc(c.type)}</span>
        <span class="tag">${esc(c.diff)}</span>
      </div>
      <h3 style="margin:2px 0 0;">${esc(c.title)}</h3>
      <p style="margin:0;font-size:13.5px;color:var(--muted);">${esc(c.desc)}</p>
      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <span class="tag ${claimed ? 'ok' : ''}">${claimed ? '✓ Recompensa obtenida (rejugable)' : `+${c.xp} XP disponibles`}</span>
        ${bestTime ? `<span class="tag">⏱ Récord: ${electroTimer.formatMMSS(bestTime)}</span>` : ''}
        ${c.hidden ? '<span class="tag lock">Oculto</span>' : ''}
      </div>
      <div class="actions" style="margin-top:auto;padding-top:6px;">
        ${btn('Iniciar desafío', `desafiateopen:${actId}:${c.id}`, 'primary')}
        ${editOn ? `
          ${idx > 0 ? btn('↑', `chmove:${actId}:${c.id}:-1`, 'secondary', 'title="Subir"') : ''}
          ${idx < visibleCards.length - 1 ? btn('↓', `chmove:${actId}:${c.id}:1`, 'secondary', 'title="Bajar"') : ''}
          ${btn(c.hidden ? 'Mostrar' : 'Ocultar', `chtoggle:${actId}:${c.id}`, 'secondary')}
        ` : ''}
      </div>
    </article>`;
  }).join('');

  return `<div style="margin-top:16px;">
    <div class="spread" style="margin-bottom:10px;gap:8px;flex-wrap:wrap;">
      <div>
        <div class="eyebrow">Experiencias interactivas · Sin calificación académica</div>
        <h3 style="margin:0;">Elige un desafío técnico para iniciar</h3>
      </div>
      ${btn('Mis recompensas (' + (p?.xp || 0) + ' XP)', 'nav:rewards', 'secondary')}
    </div>
    <div class="challenge-card-grid">${cardsHtml || '<div class="empty">No hay desafíos visibles en esta actividad.</div>'}</div>
    ${editOn ? renderQuestionBankEditor(act) : ''}
  </div>`;
}

// ---------------- Editor docente completo del Banco de Preguntas ----------------
function renderQuestionBankEditor(act) {
  if (!isTeacherUI() || !editorState.activityEditMode || !act) return '';
  const bank = getActivityQuestionBank(act);
  const cfg = getActivityChallengeConfig(act);
  const editingQ = gameState.editingQbId ? bank.find(q => q.id === gameState.editingQbId) : null;
  const imgRecords = (typeof mediaUiState !== 'undefined' ? mediaUiState.records : []).filter(m => m.kind === 'image');
  const getOptTxt = idx => editingQ?.options?.[idx]?.text || '';
  const editCorrectIdx = editingQ ? Math.max(0, editingQ.options.findIndex(o => o.id === editingQ.correctOptionId)) : 0;

  return `<section class="subpanel" style="margin-top:16px;border-color:var(--cyan);">
    <div class="spread" style="flex-wrap:wrap;gap:8px;margin-bottom:10px;">
      <div>
        <div class="eyebrow">Banco de preguntas · ${esc(act.id)} (${bank.length} preguntas)</div>
        <small class="muted">Configura selección aleatoria (Fisher-Yates), cantidad de preguntas por ronda y cronómetro opcional.</small>
      </div>
      ${editingQ ? btn('+ Nueva pregunta', 'qbnew', 'secondary') : ''}
    </div>

    <form id="qBankConfigForm" data-actid="${esc(act.id)}" class="subpanel" style="padding:10px 12px;margin-bottom:12px;">
      <div class="grid g4" style="align-items:end;">
        <div class="field" style="margin:0;">
          <label for="qbCount">Preguntas por ronda (3–5 rec.)</label>
          <input id="qbCount" type="number" min="1" max="10" value="${cfg.quizCount}">
        </div>
        <div class="field" style="margin:0;">
          <label for="qbTimerMode">Cronómetro del cuestionario</label>
          <select id="qbTimerMode">
            <option value="elapsed" ${cfg.timerMode === 'elapsed' ? 'selected' : ''}>Tiempo transcurrido (sin presión)</option>
            <option value="countdown" ${cfg.timerMode === 'countdown' ? 'selected' : ''}>Cuenta regresiva opcional</option>
          </select>
        </div>
        <div class="field" style="margin:0;">
          <label for="qbTimerSec">Límite si es regresivo (seg.)</label>
          <input id="qbTimerSec" type="number" min="15" max="600" value="${cfg.timerSeconds}">
        </div>
        <div class="field" style="margin:0;display:flex;flex-direction:column;gap:6px;">
          <label class="checkrow" style="margin:0;"><input type="checkbox" id="qbRandomChk" ${cfg.quizRandom ? 'checked' : ''}> Orden aleatorio</label>
          <button type="submit" class="btn secondary" style="padding:6px 10px;font-size:12px;">Guardar ajustes</button>
        </div>
      </div>
    </form>

    <div class="stack" style="gap:6px;max-height:220px;overflow:auto;margin-bottom:12px;">
      ${bank.map((qItem, qi) => {
        const correctOpt = qItem.options.find(o => o.id === qItem.correctOptionId);
        return `<div class="spread" style="padding:8px 10px;border:1px solid var(--line);border-radius:8px;gap:8px;flex-wrap:wrap;">
          <div style="flex:1;min-width:200px;">
            <small><strong>#${qi + 1}:</strong> ${esc(qItem.text)}</small><br>
            <small class="muted">Correcta: <em>${esc(correctOpt?.text || '')}</em>${qItem.topic ? ' · Tema: ' + esc(qItem.topic) : ''}${qItem.difficulty ? ' · ' + esc(qItem.difficulty) : ''}${qItem.imageMediaId ? ' · 🖼 Imagen' : ''}</small>
          </div>
          <div style="display:flex;gap:6px;">
            ${btn('Editar', `qbedit:${esc(act.id)}:${esc(qItem.id)}`, 'secondary', 'style="padding:4px 8px;font-size:12px;"')}
            ${bank.length > 1 ? btn('Eliminar', `qbdel:${esc(act.id)}:${esc(qItem.id)}`, 'danger', 'style="padding:4px 8px;font-size:12px;"') : ''}
          </div>
        </div>`;
      }).join('')}
    </div>

    <form id="qBankAddForm" data-actid="${esc(act.id)}" data-editqid="${esc(editingQ?.id || '')}">
      <h4 style="margin:0 0 8px;">${editingQ ? 'Editar pregunta seleccionada' : 'Agregar nueva pregunta al banco'}</h4>
      <div class="field"><label for="qbQ">Enunciado de la pregunta *</label><input id="qbQ" required value="${esc(editingQ?.text || '')}" placeholder="Pregunta contextualizada de Electricidad Industrial"></div>
      <div class="grid g2">
        <div class="field"><label for="qbO1">Opción A *</label><input id="qbO1" required value="${esc(getOptTxt(0))}" placeholder="Primera opción"></div>
        <div class="field"><label for="qbO2">Opción B *</label><input id="qbO2" required value="${esc(getOptTxt(1))}" placeholder="Segunda opción"></div>
        <div class="field"><label for="qbO3">Opción C (opcional)</label><input id="qbO3" value="${esc(getOptTxt(2))}" placeholder="Tercera opción"></div>
        <div class="field"><label for="qbO4">Opción D (opcional)</label><input id="qbO4" value="${esc(getOptTxt(3))}" placeholder="Cuarta opción"></div>
      </div>
      <div class="grid g3">
        <div class="field"><label for="qbCorrect">Opción correcta</label><select id="qbCorrect">
          <option value="0" ${editCorrectIdx === 0 ? 'selected' : ''}>Opción A</option>
          <option value="1" ${editCorrectIdx === 1 ? 'selected' : ''}>Opción B</option>
          <option value="2" ${editCorrectIdx === 2 ? 'selected' : ''}>Opción C</option>
          <option value="3" ${editCorrectIdx === 3 ? 'selected' : ''}>Opción D</option>
        </select></div>
        <div class="field"><label for="qbTopic">Tema (opcional)</label><input id="qbTopic" value="${esc(editingQ?.topic || '')}" placeholder="Ej. Protecciones, Ley de Ohm"></div>
        <div class="field"><label for="qbDiff">Dificultad (opcional)</label><select id="qbDiff">
          <option value="Básico" ${editingQ?.difficulty === 'Básico' ? 'selected' : ''}>Básico</option>
          <option value="Intermedio" ${!editingQ?.difficulty || editingQ?.difficulty === 'Intermedio' ? 'selected' : ''}>Intermedio</option>
          <option value="Avanzado" ${editingQ?.difficulty === 'Avanzado' ? 'selected' : ''}>Avanzado</option>
        </select></div>
      </div>
      <div class="field"><label for="qbExplain">Retroalimentación inmediata *</label><input id="qbExplain" required value="${esc(editingQ?.feedback || '')}" placeholder="Explicación formativa breve"></div>
      <div class="grid g2">
        <div class="field">
          <label for="qbImgMedia">Imagen opcional existente (${imgRecords.length})</label>
          <select id="qbImgMedia">
            <option value="">— Sin imagen —</option>
            ${imgRecords.map(m => `<option value="${esc(m.id)}" ${editingQ?.imageMediaId === m.id ? 'selected' : ''}>${esc(m.title || m.name)}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label for="qbImgFile">O subir imagen de apoyo (opcional)</label>
          <input type="file" id="qbImgFile" accept="image/jpeg,image/png,image/webp,image/svg+xml">
        </div>
      </div>
      <div class="actions">
        <button type="submit" class="btn primary">${editingQ ? 'Guardar cambios de pregunta' : '+ Agregar pregunta al banco'}</button>
        ${editingQ ? btn('Cancelar edición', 'qbnew', 'secondary') : ''}
      </div>
    </form>
  </section>`;
}
