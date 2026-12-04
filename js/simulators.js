// ==============================================================================
// ELECTROMAX - SIMULADORES ELÉCTRICOS, ARDUINO BLINK Y MODELOS 3D INTERACTIVOS
// ==============================================================================

const fieldRange = (id, t, min, max, val, step = 1) =>
  `<div class="field"><label for="${id}">${t}: <output id="${id}out">${val}</output></label><input type="range" id="${id}" min="${min}" max="${max}" value="${val}" step="${step}" data-sim></div>`;
const check = (id, t, checked = false) =>
  `<label class="checkrow"><input type="checkbox" id="${id}" ${checked ? 'checked' : ''} data-sim> ${t}</label>`;
const selectField = (id, t, opts) =>
  `<div class="field"><label for="${id}">${t}</label><select id="${id}" data-sim>${opts.map(([v, txt]) => `<option value="${v}">${txt}</option>`).join('')}</select></div>`;

const ardState = {
  running: false,
  ledOn: false,
  delayMs: 1000,
  rotY: -8,
  rotX: 8,
  zoom: 1,
  flow: false,
  schematic: false,
  infoTab: 'resumen',
  tipPart: null,
  timer: null,
  logs: ['Listo. Presiona ▶ Ejecutar para iniciar el parpadeo en el Pin 13.']
};

const ARD_TIPS = {
  uno: ['Arduino Uno (ATmega328P)', 'Placa con microcontrolador de 5 V. Cuenta con 14 pines digitales (0–13) y LED integrado "L" conectado al Pin 13.'],
  pin13: ['Pin Digital 13 (Salida)', 'Configurado con pinMode(13, OUTPUT). Entrega 5 V en estado HIGH y 0 V en estado LOW.'],
  res: ['Resistencia de 220 Ω', 'Limita la corriente que atraviesa el LED (~14 mA) para evitar que se queme con los 5 V del pin.'],
  led: ['LED Rojo (5 mm)', 'Diodo emisor de luz. Su pata larga (ánodo +) recibe la señal desde la resistencia y su pata corta (cátodo −) va a GND.'],
  gnd: ['GND (Tierra / 0 V)', 'Referencia negativa del circuito. Cierra el lazo de corriente de regreso hacia la placa Arduino.'],
  proto: ['Protoboard (Placa de pruebas)', 'Permite interconectar el LED y la resistencia sin necesidad de soldar componentes.']
};

const ARD_INFO_TABS = {
  resumen: `<p><strong>2. Haz parpadear un LED</strong> — Tu primer circuito con microcontrolador: un LED y una resistencia limitadora de <strong>220 Ω</strong> en una protoboard, controlados por el <strong>Pin 13</strong>.</p>
    <ul>
      <li>Cuando el Pin 13 pasa a <code>HIGH</code> (5 V), la corriente fluye por la resistencia, enciende el LED y regresa por <code>GND</code>.</li>
      <li>El LED integrado marcado con <strong>“L”</strong> en la placa Arduino también parpadea en paralelo con el LED externo.</li>
    </ul>`,
  pines: `<ul>
      <li><strong>Pin 13 (Digital OUTPUT):</strong> Envía la señal de encendido (<code>HIGH = 5 V</code>) y apagado (<code>LOW = 0 V</code>).</li>
      <li><strong>GND (Tierra):</strong> Cierra el circuito conectando el cátodo (−) del LED con la referencia de 0 V.</li>
      <li><strong>LED integrado “L”:</strong> Conectado internamente al Pin 13 para diagnóstico rápido.</li>
    </ul>`,
  ejemplo: `<ul>
      <li><code>pinMode(13, OUTPUT);</code> — Se ejecuta una sola vez en <code>setup()</code> y configura el Pin 13 como salida.</li>
      <li><code>digitalWrite(13, HIGH);</code> — Activa 5 V en el Pin 13 (enciende el LED).</li>
      <li><code>delay(ms);</code> — Pausa la ejecución durante los milisegundos indicados antes de apagar con <code>LOW</code>.</li>
    </ul>`,
  espec: `<ul>
      <li><strong>Placa:</strong> Arduino Uno R3 (ATmega328P, 16 MHz).</li>
      <li><strong>Tensión lógica:</strong> 5 V CC en pines digitales.</li>
      <li><strong>Resistencia de protección:</strong> 220 Ω (Rojo-Rojo-Café-Dorado).</li>
      <li><strong>Corriente por el LED:</strong> ≈ (5 V − 2 V) / 220 Ω ≈ <strong>13.6 mA</strong> (seguro).</li>
    </ul>`
};

function ardStop() {
  if (ardState.timer) { clearInterval(ardState.timer); ardState.timer = null; }
  ardState.running = false;
  ardState.ledOn = false;
}

function ardLog(msg) {
  const now = new Date();
  const ts = String(now.getMinutes()).padStart(2, '0') + ':' + String(now.getSeconds()).padStart(2, '0');
  ardState.logs.push(`[${ts}] ${msg}`);
  if (ardState.logs.length > 30) ardState.logs.shift();
}

function ardCodeText() {
  const d = ardState.delayMs;
  return `// Lección: Haz parpadear un LED (Pin 13)\nvoid setup() {\n  pinMode(13, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(13, HIGH); // Enciende LED\n  delay(${d});\n  digitalWrite(13, LOW);  // Apaga LED\n  delay(${d});\n}`;
}

function ardCodeHighlighted() {
  const d = ardState.delayMs;
  return `<span class="ard-com">// Lección: Haz parpadear un LED (Pin 13)</span>\n<span class="ard-kw">void</span> <span class="ard-fn">setup</span>() {\n  <span class="ard-fn">pinMode</span>(<span class="ard-num">13</span>, <span class="ard-kw">OUTPUT</span>);\n}\n\n<span class="ard-kw">void</span> <span class="ard-fn">loop</span>() {\n  <span class="ard-fn">digitalWrite</span>(<span class="ard-num">13</span>, <span class="ard-kw">HIGH</span>); <span class="ard-com">// Enciende LED</span>\n  <span class="ard-fn">delay</span>(<span class="ard-num">${d}</span>);\n  <span class="ard-fn">digitalWrite</span>(<span class="ard-num">13</span>, <span class="ard-kw">LOW</span>);  <span class="ard-com">// Apaga LED</span>\n  <span class="ard-fn">delay</span>(<span class="ard-num">${d}</span>);\n}`;
}

function ardBoardSVG() {
  const on = ardState.ledOn;
  const flowOn = ardState.flow && on;
  const flowCls = flowOn ? 'ard-flow-line' : '';
  if (ardState.schematic) {
    return `<svg viewBox="0 0 560 280" role="img" aria-label="Esquema eléctrico Pin 13 con resistencia de 220 ohmios y LED">
      <rect width="560" height="280" rx="14" fill="#0b1526" stroke="#263d5c"/>
      <text x="280" y="34" text-anchor="middle" fill="#38e2f7" font-size="14" font-weight="700">ESQUEMA DEL CIRCUITO · PIN 13</text>
      <rect x="44" y="95" width="115" height="90" rx="10" fill="#0f3d56" stroke="#38e2f7" stroke-width="2"/>
      <text x="101" y="132" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">ARDUINO</text>
      <text x="101" y="152" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">Pin 13: ${on ? 'HIGH (5V)' : 'LOW (0V)'}</text>
      <path d="M159 125 H225" stroke="${on ? '#fbbf24' : '#5b7391'}" stroke-width="3.5" fill="none" class="${flowCls}"/>
      <g class="ard-part" data-ardtip="res">
        <path d="M225 125 l8-12 10 24 10-24 10 24 10-24 10 24 8-12" stroke="#f8c94c" stroke-width="3" fill="none"/>
        <text x="260" y="98" text-anchor="middle" fill="#f8c94c" font-size="12" font-weight="700">R1 · 220 Ω</text>
      </g>
      <path d="M295 125 H355" stroke="${on ? '#ff5c72' : '#5b7391'}" stroke-width="3.5" fill="none" class="${flowCls}"/>
      <g class="ard-part" data-ardtip="led">
        ${on ? '<circle cx="378" cy="125" r="28" fill="#ff3b5c" opacity="0.28"/>' : ''}
        <polygon points="355,107 355,143 392,125" fill="${on ? '#ff4764' : '#334155'}" stroke="${on ? '#ff8093' : '#94a3b8'}" stroke-width="2.5"/>
        <line x1="392" y1="106" x2="392" y2="144" stroke="${on ? '#ff8093' : '#94a3b8'}" stroke-width="3"/>
        <path d="M368 96 l10-12 m-2 10 l10-12" stroke="${on ? '#fbbf24' : '#64748b'}" stroke-width="2"/>
        <text x="374" y="166" text-anchor="middle" fill="#edf4ff" font-size="12" font-weight="700">LED (${on ? 'ON' : 'OFF'})</text>
      </g>
      <path d="M392 125 H465 V215 H101 V185" stroke="${on ? '#34d399' : '#5b7391'}" stroke-width="3.5" fill="none" class="${flowCls}"/>
      <g class="ard-part" data-ardtip="gnd">
        <line x1="445" y1="215" x2="485" y2="215" stroke="#34d399" stroke-width="3"/>
        <line x1="453" y1="224" x2="477" y2="224" stroke="#34d399" stroke-width="2.5"/>
        <line x1="461" y1="233" x2="469" y2="233" stroke="#34d399" stroke-width="2"/>
        <text x="465" y="252" text-anchor="middle" fill="#34d399" font-size="12" font-weight="700">GND (0 V)</text>
      </g>
    </svg>`;
  }

  return `<svg viewBox="0 0 580 300" role="img" aria-label="Placa Arduino Uno conectada a protoboard con LED y resistencia de 220 ohmios">
    <defs>
      <radialGradient id="ledGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ff4d6d" stop-opacity="0.95"/>
        <stop offset="55%" stop-color="#ff1e42" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="#ff1e42" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <g class="ard-part" data-ardtip="uno">
      <rect x="26" y="34" width="248" height="228" rx="12" fill="#0d698b" stroke="#38e2f7" stroke-width="2"/>
      <rect x="14" y="64" width="38" height="46" rx="4" fill="#94a3b8" stroke="#cbd5e1" stroke-width="1.5"/>
      <rect x="16" y="182" width="42" height="36" rx="4" fill="#1e293b" stroke="#475569" stroke-width="1.5"/>
      <circle cx="56" cy="48" r="8" fill="#cbd5e1" stroke="#475569"/>
      <circle cx="56" cy="48" r="4" fill="#ef4444"/>
      <rect x="112" y="138" width="128" height="40" rx="4" fill="#111827" stroke="#334155" stroke-width="1.5"/>
      <text x="176" y="162" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">ATMEGA328P</text>
      <text x="150" y="96" text-anchor="middle" fill="#e0f2fe" font-size="15" font-weight="800" letter-spacing="1">ARDUINO</text>
      <text x="150" y="112" text-anchor="middle" fill="#7dd3fc" font-size="10" font-weight="700">UNO · R3</text>
      <circle cx="238" cy="112" r="4.5" fill="#22c55e"/>
      <text x="238" y="126" text-anchor="middle" fill="#bbf7d0" font-size="8" font-weight="700">ON</text>
      <circle cx="152" cy="70" r="${on ? 9 : 4.5}" fill="${on ? '#fbbf24' : '#78350f'}" opacity="${on ? 1 : 0.6}"/>
      <text x="152" y="84" text-anchor="middle" fill="#fef08a" font-size="9" font-weight="800">L</text>
    </g>
    <g class="ard-part" data-ardtip="pin13">
      <rect x="92" y="40" width="166" height="18" rx="3" fill="#0f172a" stroke="#334155"/>
      <rect x="128" y="43" width="12" height="12" rx="2" fill="#fbbf24"/>
      <text x="134" y="68" text-anchor="middle" fill="#fbbf24" font-size="9" font-weight="800">13</text>
      <rect x="108" y="43" width="12" height="12" rx="2" fill="#34d399"/>
      <text x="114" y="68" text-anchor="middle" fill="#34d399" font-size="8" font-weight="800">GND</text>
    </g>
    <g class="ard-part" data-ardtip="proto">
      <rect x="322" y="34" width="234" height="228" rx="12" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>
      <line x1="322" y1="64" x2="556" y2="64" stroke="#ef4444" stroke-width="2" opacity="0.6"/>
      <line x1="322" y1="232" x2="556" y2="232" stroke="#2563eb" stroke-width="2" opacity="0.6"/>
      <text x="334" y="55" fill="#dc2626" font-size="11" font-weight="800">+</text>
      <text x="334" y="248" fill="#2563eb" font-size="12" font-weight="800">−</text>
      <rect x="322" y="142" width="234" height="12" fill="#cbd5e1"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(col => `<circle cx="${358 + col * 21}" cy="92" r="2.5" fill="#334155"/><circle cx="${358 + col * 21}" cy="114" r="2.5" fill="#334155"/><circle cx="${358 + col * 21}" cy="182" r="2.5" fill="#334155"/><circle cx="${358 + col * 21}" cy="204" r="2.5" fill="#334155"/>`).join('')}
    </g>
    <path d="M134 49 C134 10, 358 10, 358 92" fill="none" stroke="${on ? '#fbbf24' : '#eab308'}" stroke-width="4" stroke-linecap="round" class="${flowCls}"/>
    <g class="ard-part" data-ardtip="res">
      <line x1="358" y1="92" x2="442" y2="92" stroke="#64748b" stroke-width="3"/>
      <rect x="378" y="83" width="44" height="18" rx="6" fill="#e7c28e" stroke="#92632b" stroke-width="1.5"/>
      <rect x="386" y="83" width="5" height="18" fill="#dc2626"/>
      <rect x="395" y="83" width="5" height="18" fill="#dc2626"/>
      <rect x="404" y="83" width="5" height="18" fill="#78350f"/>
      <rect x="413" y="83" width="4" height="18" fill="#eab308"/>
      <text x="400" y="77" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">220 Ω</text>
    </g>
    <g class="ard-part" data-ardtip="led">
      ${on ? '<circle cx="484" cy="118" r="46" fill="url(#ledGlow)"/>' : ''}
      <line x1="442" y1="92" x2="472" y2="118" stroke="#94a3b8" stroke-width="2.5"/>
      <line x1="484" y1="138" x2="484" y2="182" stroke="#94a3b8" stroke-width="2.5"/>
      <path d="M466 132 v-18 a18 18 0 0 1 36 0 v18 z" fill="${on ? '#ff3b5c' : '#7f1d1d'}" stroke="${on ? '#fda4af' : '#450a0a'}" stroke-width="2"/>
      <rect x="463" y="132" width="42" height="6" rx="2" fill="${on ? '#ff5c77' : '#991b1b'}"/>
      <text x="484" y="158" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">${on ? 'LED ON' : 'LED OFF'}</text>
    </g>
    <path d="M484 182 V240 H280 C210 240, 114 275, 114 49" fill="none" stroke="${on ? '#34d399' : '#059669'}" stroke-width="4" stroke-linecap="round" opacity="0.9" class="${flowCls}"/>
  </svg>`;
}

function ardRenderAll() {
  const stage = $('ardViewport');
  if (!stage) return;
  const wrap = $('ard3dWrap');
  if (wrap) {
    wrap.style.transform = ardState.schematic
      ? `scale(${ardState.zoom})`
      : `rotateX(${ardState.rotX}deg) rotateY(${ardState.rotY}deg) scale(${ardState.zoom})`;
    wrap.innerHTML = ardBoardSVG();
  }
  const tip = $('ardTip');
  if (tip) {
    if (ardState.tipPart && ARD_TIPS[ardState.tipPart]) {
      const [t, d] = ARD_TIPS[ardState.tipPart];
      tip.innerHTML = `<b>${t}</b><span>${d}</span>`;
      tip.classList.remove('hidden');
    } else {
      tip.classList.add('hidden');
    }
  }
  const flowBtn = $('ardFlowBtn');
  if (flowBtn) flowBtn.classList.toggle('is-on', ardState.flow);
  const schBtn = $('ardSchBtn');
  if (schBtn) schBtn.classList.toggle('is-on', ardState.schematic);
  const runBtn = $('ardRunBtn');
  if (runBtn) {
    runBtn.classList.toggle('running', ardState.running);
    runBtn.innerHTML = ardState.running ? '■ Detener' : '▶ Ejecutar';
  }
  const cDot = $('ardConDot'), cStat = $('ardConStat'), cLines = $('ardConLines');
  if (cDot) cDot.classList.toggle('on', ardState.running);
  if (cStat) cStat.textContent = ardState.running ? 'Ejecutando' : 'Detenido';
  if (cLines) {
    cLines.innerHTML = ardState.logs.map(l => `<div>${esc(l)}</div>`).join('');
    cLines.scrollTop = cLines.scrollHeight;
  }
  const codeEl = $('ardCodeEl');
  if (codeEl) codeEl.innerHTML = ardCodeHighlighted();
  const dOut = $('ardDelayOut');
  if (dOut) dOut.textContent = ardState.delayMs + ' ms';
}

function ardToggleRun() {
  if (ardState.running) {
    ardStop();
    ardLog('Sketch detenido.');
    ardRenderAll();
    return;
  }
  ardState.running = true;
  ardState.ledOn = true;
  ardLog(`Pin 13 -> HIGH (5 V) · LED encendido (delay ${ardState.delayMs} ms)`);
  ardRenderAll();
  const tick = () => {
    if (!ardState.running || !$('ardViewport')) { ardStop(); return; }
    ardState.ledOn = !ardState.ledOn;
    ardLog(ardState.ledOn ? 'Pin 13 -> HIGH (5 V) · LED encendido' : 'Pin 13 -> LOW (0 V) · LED apagado');
    ardRenderAll();
  };
  ardState.timer = setInterval(tick, ardState.delayMs);
}

function arduinoBlinkHTML() {
  return `<div class="spread" style="margin-bottom:12px;">
    <div>
      <div class="eyebrow">Aprende Arduino · Lección Interactiva</div>
      <h2 style="margin-top:2px;">Haz parpadear un LED (Blink · Pin 13)</h2>
    </div>
    <span class="pill">Arduino Uno · 5 V</span>
  </div>
  <div class="ard-workspace" data-ard-sim="1">
    <div class="ard-left">
      <div class="ard-stage" id="ardStage">
        <div class="ard-tip hidden" id="ardTip"></div>
        <div class="ard-viewport" id="ardViewport">
          <div class="ard-3d-wrap" id="ard3dWrap"></div>
        </div>
        <div class="ard-viewbar" role="toolbar" aria-label="Controles de vista">
          <button type="button" data-act="ard:left" title="Girar a la izquierda">↶</button>
          <button type="button" data-act="ard:right" title="Girar a la derecha">↷</button>
          <span class="ard-viewbar-sep"></span>
          <button type="button" data-act="ard:out" title="Alejar">−</button>
          <button type="button" data-act="ard:in" title="Acercar">+</button>
          <button type="button" data-act="ard:reset" title="Restablecer vista">⌖ Vista</button>
          <span class="ard-viewbar-sep"></span>
          <button type="button" id="ardFlowBtn" data-act="ard:flow" title="Mostrar flujo de corriente">⚡ Flujo</button>
          <button type="button" id="ardSchBtn" data-act="ard:schematic" title="Alternar esquema eléctrico">∿ Esquema</button>
        </div>
      </div>
      <div class="ard-info-card">
        <div class="ard-tabs" role="tablist">
          ${[['resumen', 'Resumen'], ['pines', 'Pines'], ['ejemplo', 'Ejemplo'], ['espec', 'Especificaciones']].map(([k, t]) => `<button type="button" class="${ardState.infoTab === k ? 'is-active' : ''}" data-act="ardtab:${k}">${t}</button>`).join('')}
        </div>
        <div class="ard-info-body" id="ardInfoBody">${ARD_INFO_TABS[ardState.infoTab] || ARD_INFO_TABS.resumen}</div>
      </div>
    </div>
    <div class="ard-right">
      <div class="ard-code-card">
        <div class="ard-code-head">
          <h3>Pruébalo tú</h3>
          <div class="ard-code-actions">
            <button type="button" class="btn secondary" style="padding:6px 10px;font-size:12px;" data-act="ard:copy">Copiar</button>
            <button type="button" class="ard-run-btn" id="ardRunBtn" data-act="ard:run">▶ Ejecutar</button>
          </div>
        </div>
        <pre class="ard-pre"><code id="ardCodeEl">${ardCodeHighlighted()}</code></pre>
        <div class="ard-delay-bar">
          <label for="ardDelayRange"><strong>Tiempo de parpadeo (delay):</strong> <span id="ardDelayOut">${ardState.delayMs} ms</span></label>
          <input type="range" id="ardDelayRange" min="200" max="2000" step="100" value="${ardState.delayMs}">
        </div>
        <div class="ard-console">
          <div class="ard-console-head">
            <span class="ard-console-dot" id="ardConDot"></span>
            <span>Monitor serie</span>
            <span id="ardConStat" style="margin-left:auto;">Detenido</span>
          </div>
          <div class="ard-console-lines" id="ardConLines"></div>
        </div>
      </div>
      <div class="note" style="margin:0;">
        <strong>Consejo:</strong> Haz clic en la placa Arduino, la resistencia de 220 Ω o el LED para ver su explicación técnica.
      </div>
    </div>
  </div>`;
}

const LAB_THEMES = [
  { id: 'all', label: 'Todas las temáticas' },
  { id: 'fundamentos', label: 'Fundamentos y Joule' },
  { id: 'circuitos', label: 'Circuitos e IEC' },
  { id: 'instalaciones', label: 'Iluminación e instalaciones' },
  { id: 'industrial', label: 'Protecciones y motores' },
  { id: 'domotica', label: 'Domótica, Arduino y ESP32' }
];

const SIM_CATALOG = {
  ohm: { name: 'Circuito resistivo y ley de Ohm', theme: 'fundamentos', catLabel: 'Fundamentos eléctricos', color: '#38bdf8', desc: 'Varía tensión, resistencia e interruptor para observar corriente e intensidad.' },
  joule: { name: 'Efecto Joule: energía térmica', theme: 'fundamentos', catLabel: 'Efecto Joule', color: '#f97316', desc: 'Explora la transformación de energía eléctrica en calor (P = I²R).' },
  lighting: { name: 'Comparador de iluminación', theme: 'instalaciones', catLabel: 'Iluminación', color: '#fbbf24', desc: 'Compara consumo energético en kWh entre incandescente, fluorescente y LED.' },
  detectives: { name: 'Detectives eléctricos y seguridad', theme: 'industrial', catLabel: 'Medidas y seguridad', color: '#fb7185', desc: 'Analiza fallas comunes de puesta a tierra y contactos defectuosos.' },
  alarm: { name: 'Señalización acústica con pulsador', theme: 'circuitos', catLabel: 'Circuitos de mando', color: '#34d399', desc: 'Prueba un circuito de llamada con pulsador normalmente abierto (NA).' },
  domotica: { name: 'Iluminación inteligente ESP32', theme: 'domotica', catLabel: 'Domótica y sensores', color: '#a78bfa', desc: 'Simula lógica automática (PIR + LDR), control manual y horario.' },
  protections: { name: 'Protecciones termomagnéticas y diferenciales', theme: 'industrial', catLabel: 'Protecciones eléctricas', color: '#ef4444', desc: 'Comprende conceptualmente sobrecarga, cortocircuito y fuga a tierra.' },
  house: { name: 'Vivienda electrificada e integración', theme: 'instalaciones', catLabel: 'Instalaciones domiciliarias', color: '#22d3ee', desc: 'Coordina iluminación, tomas representados, señalización y automatización.' },
  arduino: { name: 'Microcontrolador Arduino Uno · Pin 13', theme: 'domotica', catLabel: 'Arduino y electrónica', color: '#14b8a6', desc: 'Controla salidas digitales, flujo de corriente, esquema y monitor serie.' },
  series_parallel: { name: 'Circuitos en serie y paralelo', theme: 'circuitos', catLabel: 'Circuitos eléctricos', color: '#38e2f7', desc: 'Compara continuidad de servicio, voltaje por carga e independencia de ramas.' },
  conductors: { name: 'Conductores, calibre AWG y caída de tensión', theme: 'instalaciones', catLabel: 'Instalaciones eléctricas', color: '#eab308', desc: 'Evalúa calibre, longitud y corriente para prevenir sobrecalentamiento.' },
  symbology: { name: 'Explorador de simbología IEC / NB', theme: 'circuitos', catLabel: 'Medidas y simbología', color: '#60a5fa', desc: 'Identifica símbolos normalizados de planos eléctricos básicos.' },
  conmutation: { name: 'Circuito conmutado (escalera)', theme: 'instalaciones', catLabel: 'Iluminación domiciliaria', color: '#f59e0b', desc: 'Acciona dos conmutadores de 3 bornes y observa los cables viajeros.' },
  motor: { name: 'Motor monofásico y sentido de giro', theme: 'industrial', catLabel: 'Fuerza y mando', color: '#818cf8', desc: 'Explora bobina de trabajo, arranque, capacitor e inversión de giro.' }
};

function simThumbSVG(simType) {
  const m = SIM_CATALOG[simType] || SIM_CATALOG.ohm;
  const col = m.color || '#51d8ed';
  return `<svg viewBox="0 0 180 76" width="180" height="76" role="img" aria-hidden="true" style="width:100%;height:76px;border-radius:10px;background:#091322;border:1px solid rgba(255,255,255,0.08);">
    <path d="M16 38H52M128 38H164" stroke="${col}" stroke-width="2.5" stroke-linecap="round"/>
    <rect x="52" y="18" width="76" height="40" rx="8" fill="#102033" stroke="${col}" stroke-width="2"/>
    <circle cx="90" cy="38" r="10" fill="none" stroke="${col}" stroke-width="2"/>
    <path d="M84 38h12M90 32v12" stroke="${col}" stroke-width="2" stroke-linecap="round"/>
  </svg>`;
}

const SYMBOLS_IEC = [
  { id: 'lamp', name: 'Lámpara / Punto de luz', norm: 'IEC 60617', desc: 'Representa una luminaria o carga de iluminación conectada entre fase controlada (retorno) y neutro.', svg: '<circle cx="60" cy="40" r="20"/><path d="M46 26 74 54M74 26 46 54M15 40h25M80 40h25"/>' },
  { id: 'switch', name: 'Interruptor unipolar', norm: 'IEC 60617', desc: 'Abre o cierra un circuito desde un único punto. Debe intercalarse siempre sobre el conductor de fase.', svg: '<path d="M15 45h30M75 45h30M45 45l26-18"/><circle cx="45" cy="45" r="3"/><circle cx="75" cy="45" r="3"/>' },
  { id: 'comm', name: 'Conmutador (3 bornes)', norm: 'IEC 60617', desc: 'Alterna la conexión entre un borne común y dos salidas viajeras para circuitos de escalera o pasillo.', svg: '<path d="M15 45h28M75 30h30M75 60h30M43 45l30-14"/><circle cx="43" cy="45" r="3"/><circle cx="75" cy="30" r="3"/><circle cx="75" cy="60" r="3"/>' },
  { id: 'fuse', name: 'Fusible de protección', norm: 'IEC 60617', desc: 'Elemento calibrado que funde su filamento ante sobrecorrientes severas para abrir el circuito.', svg: '<path d="M15 40h90"/><rect x="38" y="29" width="44" height="22" fill="none"/>' },
  { id: 'earth', name: 'Puesta a tierra de protección', norm: 'IEC / NB 777', desc: 'Conecta las masas metálicas al electrodo de tierra para derivar corrientes de fuga de manera segura.', svg: '<path d="M60 15v28M36 43h48M44 52h32M52 61h16"/>' },
  { id: 'dc', name: 'Fuente de corriente continua (Pila/Batería)', norm: 'IEC 60617', desc: 'Entrega tensión polarizada constante (+ línea larga y delgada, − línea corta y gruesa).', svg: '<path d="M15 40h37M68 40h37M52 20v40M68 30v20"/>' }
];

function simHTML(simType = 'ohm', actIdx = 0) {
  if (simType === 'arduino') return arduinoBlinkHTML();
  const info = SIM_CATALOG[simType] || SIM_CATALOG.ohm;
  let controls = '';
  switch (simType) {
    case 'ohm':
      controls = fieldRange('v', 'Tensión (V)', 1, 24, 12) + fieldRange('r', 'Resistencia (Ω)', 10, 200, 60, 5) + check('sw', 'Interruptor cerrado', true);
      break;
    case 'joule':
      controls = fieldRange('amp', 'Corriente (A)', 0, 3, 1, .1) + fieldRange('r', 'Resistencia (Ω)', 1, 20, 5) + fieldRange('seconds', 'Tiempo (s)', 1, 60, 10);
      break;
    case 'lighting':
      controls = fieldRange('hours', 'Horas de uso diario', 1, 24, 5) + fieldRange('days', 'Días de uso', 1, 31, 30) + fieldRange('price', 'Tarifa hipotética (Bs/kWh)', .1, 2, .8, .1);
      break;
    case 'detectives':
      controls = selectField('fault', 'Selecciona la falla del caso', [['earth', 'Falta de puesta a tierra'], ['loose', 'Conexión floja'], ['none', 'Sin falla representada']]) + btn('Comprobar diagnóstico', 'diagnose', 'primary') + '<div id="diagnosis" class="note" style="margin-top:10px">Identifica qué situación se representa en la ilustración antes de comprobar.</div>';
      break;
    case 'alarm':
      controls = check('sw', 'Accionar pulsador (NA)', false) + check('power', 'Alimentación disponible', true) + btn('Escuchar señal breve', 'sound', 'secondary');
      break;
    case 'domotica':
      controls = selectField('mode', 'Modo de control', [['auto', 'Automático · PIR + LDR'], ['manual', 'Manual'], ['clock', 'Horario digital o analógico']]) + fieldRange('lux', 'Luminosidad relativa (%)', 0, 100, 25) + check('motion', 'Movimiento detectado', true) + check('manual', 'Orden manual de encendido', false) + check('internet', 'Internet disponible', true) + fieldRange('hour', 'Hora simulada', 0, 23, 19) + fieldRange('start', 'Hora de encendido', 0, 23, 18) + fieldRange('end', 'Hora de apagado', 0, 23, 6);
      break;
    case 'protections':
      controls = selectField('fault', 'Situación simulada', [['normal', 'Funcionamiento normal'], ['over', 'Sobrecarga sostenida'], ['short', 'Cortocircuito'], ['leak', 'Fuga a tierra']]);
      break;
    case 'house':
      controls = check('light', 'Iluminación', true) + check('socket', 'Tomacorrientes (representación)', false) + check('alarm', 'Señalización acústica', false) + check('auto', 'Automatización por sensor', true) + check('power', 'Alimentación didáctica disponible', true);
      break;
    case 'series_parallel':
      controls = selectField('topo', 'Topología del circuito', [['parallel', 'Paralelo (ramas independientes)'], ['series', 'Serie (camino único)']]) + fieldRange('v', 'Tensión de fuente (V)', 6, 24, 12, 1) + check('lamp1', 'Lámpara 1 conectada', true) + check('lamp2', 'Lámpara 2 conectada', true);
      break;
    case 'conductors':
      controls = selectField('awg', 'Calibre del conductor', [['14', '14 AWG (2.08 mm² · iluminación)'], ['12', '12 AWG (3.31 mm² · tomas)'], ['10', '10 AWG (5.26 mm² · fuerza)']]) + fieldRange('amp', 'Corriente de carga (A)', 1, 30, 10, 1) + fieldRange('len', 'Longitud del tramo (m)', 5, 100, 25, 5);
      break;
    case 'symbology':
      controls = selectField('sym', 'Selecciona un símbolo normalizado', SYMBOLS_IEC.map(s => [s.id, s.name])) + '<div class="note" style="margin-top:10px">Compara cada símbolo normalizado con su función en planos eléctricos unifilares y multifilares.</div>';
      break;
    case 'conmutation':
      controls = check('swA', 'Conmutador A (posición superior)', true) + check('swB', 'Conmutador B (posición superior)', true) + check('power', 'Alimentación de fase disponible', true);
      break;
    case 'motor':
      controls = selectField('dir', 'Conexión de bobina auxiliar', [['cw', 'Giro horario (normal)'], ['ccw', 'Giro antihorario (bobina invertida)']]) + check('cap', 'Capacitor de arranque conectado', true) + check('power', 'Alimentación monofásica didáctica', true);
      break;
  }
  return `<h3>${esc(info.name)}</h3><p class="muted" style="margin:6px 0 16px">${esc(info.desc)}</p><div class="simgrid" data-simtype="${esc(simType)}" data-actidx="${actIdx}"><div class="stack"><div class="simart" id="simart"></div><div id="simresult" aria-live="polite"></div></div><div>${controls}</div></div><div class="note warn" style="margin-top:14px">Modelo educativo simplificado, no validado como simulador de ingeniería. No utilizar para dimensionar ni intervenir instalaciones reales. Las prácticas requieren supervisión docente.</div>`;
}

function diagram(on, label, sub = '', kind = 'lamp') {
  const c = on ? '#f8c94c' : '#52657c';
  const shape = kind === 'house'
    ? `<path d="m70 75 110-55 110 55M90 66v100h180V66M180 80v86m-90-45h180" stroke="#65d8ed"/><circle cx="135" cy="98" r="13" fill="${c}"/><rect x="208" y="89" width="23" height="20" rx="3" stroke="#65d8ed"/><rect x="126" y="137" width="19" height="16" stroke="#65d8ed"/><path d="M215 140h12l10-8v26l-10-8h-12z" fill="${c}"/>`
    : kind === 'alarm'
      ? `<path d="M150 104h60l-9-16V65a21 21 0 0 0-42 0v23z" fill="${c}" stroke="${c}"/><path d="M170 115h20M137 65q-17 22 0 44M223 65q17 22 0 44" stroke="${c}"/>`
      : kind === 'res'
        ? `<path d="M70 90h55l9-17 13 34 13-34 13 34 13-34 13 34 10-17h80" stroke="${c}"/><path d="M145 50q-8-10 0-20m35 20q-8-10 0-20m35 20q-8-10 0-20" stroke="${c}" opacity="${on ? 1 : .2}"/>`
        : kind === 'protect'
          ? `<rect x="136" y="40" width="88" height="110" rx="10" stroke="#65d8ed"/><rect x="151" y="57" width="58" height="39" rx="5" fill="${c}" opacity=".35"/><path d="M163 85l33-20M156 121h48" stroke="${c}"/>`
          : `<path d="M68 95V50h62m100 0h62v95H68V95" stroke="#65d8ed"/><path d="M130 50h18m64 0h18" stroke="${c}"/><circle cx="180" cy="50" r="30" fill="${on ? '#f8c94c35' : 'none'}" stroke="${c}"/><path d="m160 30 40 40m0-40-40 40" stroke="${c}"/><path d="M68 95h-13m0-12v24m-7-18v12" stroke="#65d8ed"/>`;
  return `<svg viewBox="0 0 360 210" role="img" aria-label="${esc(label)}"><g fill="none" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${shape}</g><text x="180" y="188" fill="${c}" font-size="14" font-weight="700" text-anchor="middle">${esc(label)}</text><text x="180" y="203" fill="#9aaec6" font-size="10" text-anchor="middle">${esc(sub)}</text></svg>`;
}

function updateSim() {
  if ($('ardViewport')) { ardRenderAll(); return; }
  if ($('model3dCanvas')) { drawModel3DCanvas(); return; }
  const root = document.querySelector('[data-simtype]');
  if (!root) return;
  const stype = root.dataset.simtype;
  const num = id => Number($(id)?.value || 0), is = id => Boolean($(id)?.checked), val = id => $(id)?.value || '';
  root.querySelectorAll('input[type=range]').forEach(el => { const out = $(el.id + 'out'); if (out) out.textContent = el.value; });
  let html = '', artSvg = '';
  const m = (t, v) => `<div class="metric"><small>${t}</small><br><strong>${v}</strong></div>`;
  const pair = (a, b) => `<div class="grid g2">${a + b}</div>`;

  switch (stype) {
    case 'ohm': {
      const v = num('v'), r = Math.max(1, num('r')), c = is('sw') ? v / r : 0;
      html = pair(m('Corriente', c.toFixed(3) + ' A'), m('Potencia resistiva', (c * c * r).toFixed(2) + ' W'));
      artSvg = diagram(is('sw'), is('sw') ? 'Circuito cerrado' : 'Circuito abierto', 'Representación conceptual · V = I × R');
      break;
    }
    case 'joule': {
      const p = num('amp') ** 2 * num('r');
      html = pair(m('Potencia térmica', p.toFixed(2) + ' W'), m('Energía disipada', (p * num('seconds')).toFixed(2) + ' J'));
      artSvg = diagram(p > 0, 'Q = I²Rt', 'Disipación térmica conceptual', 'res');
      break;
    }
    case 'lighting': {
      const vals = [['Incandescente', 60, '#f8c94c'], ['Fluorescente compacta', 15, '#65d8ed'], ['LED', 9, '#52dfb1']];
      const h = num('hours') * num('days'), p = num('price');
      html = '<div class="tablewrap"><table><thead><tr><th>Tecnología</th><th>kWh</th><th>Bs</th></tr></thead><tbody>' + vals.map(([t, w]) => `<tr><td>${t}</td><td>${(w * h / 1000).toFixed(2)}</td><td>${(w * h * p / 1000).toFixed(2)}</td></tr>`).join('') + '</tbody></table></div><small>Ejemplo hipotético de lámparas de flujo luminoso comparable.</small>';
      artSvg = `<svg viewBox="0 0 360 210" role="img" aria-label="Comparación de potencias ilustrativas">${vals.map(([t, w, c], j) => `<text x="20" y="${35 + j * 58}" fill="#dbeafe" font-size="12">${t} · ${w} W</text><rect x="20" y="${43 + j * 58}" width="${w * 4.7}" height="13" rx="4" fill="${c}"/>`).join('')}</svg>`;
      break;
    }
    case 'detectives': {
      const f = val('fault');
      artSvg = diagram(f === 'none', f === 'none' ? 'Caso sin falla' : f === 'earth' ? 'Conductor de protección ausente' : 'Contacto defectuoso', 'Modelo visual; sin tensión real', 'protect');
      html = '<div class="note">Observa el caso, selecciona el diagnóstico y explica qué medida preventiva aplicarías.</div>';
      break;
    }
    case 'alarm': {
      const on = is('sw') && is('power');
      artSvg = diagram(on, on ? 'Señal activa' : 'Señal inactiva', 'Pulsador normalmente abierto', 'alarm');
      html = m('Salida acústica', on ? 'Activa' : 'Inactiva');
      break;
    }
    case 'domotica': {
      const mode = val('mode'), h = num('hour'), s = num('start'), e = num('end');
      const on = mode === 'auto' ? num('lux') < 40 && is('motion') : mode === 'manual' ? is('manual') : s !== e && (s < e ? h >= s && h < e : h >= s || h < e);
      artSvg = diagram(on, on ? 'Iluminación encendida' : 'Iluminación apagada', 'ESP32 · modelo de lógica local', 'house');
      html = pair(m('Luz', on ? 'Encendida' : 'Apagada'), m('Servicio remoto', is('internet') ? 'Disponible' : 'Sin Internet')) + '<div class="note" style="margin-top:9px">' + (mode === 'auto' ? 'Regla ilustrativa: luminosidad menor a 40 % y presencia detectada.' : mode === 'manual' ? 'Control manual local.' : 'Control horario por franja; inicio igual a fin desactiva.') + ' La automatización local opera sin Internet.</div>';
      break;
    }
    case 'protections': {
      const f = val('fault'), n = f === 'normal';
      artSvg = diagram(n, n ? 'Circuito en servicio' : 'Protección representada', 'Modelo conceptual, sin curva real', 'protect');
      html = '<div class="note">' + ({ normal: 'Circuito operando dentro de parámetros nominales.', over: 'Sobrecarga sostenida: actúa el disparo térmico (bimetal) para proteger al conductor.', short: 'Cortocircuito: la bobina magnética interrumpe instantáneamente la corriente de falla.', leak: 'Fuga a tierra: el interruptor diferencial (30 mA) detecta desequilibrio y protege a las personas.' }[f] || '') + '</div>';
      break;
    }
    case 'house': {
      const n = ['light', 'socket', 'alarm', 'auto'].filter(is).length;
      artSvg = diagram(is('power') && is('light'), is('power') ? 'Vivienda didáctica' : 'Sin alimentación', 'Tomacorrientes solo representados', 'house');
      html = pair(m('Sistemas seleccionados', n + '/4'), m('Sistemas activos', is('power') ? n + '/4' : '0/4'));
      break;
    }
    case 'series_parallel': {
      const topo = val('topo'), v = num('v'), l1 = is('lamp1'), l2 = is('lamp2');
      let v1 = 0, v2 = 0, statusMsg = '';
      if (topo === 'parallel') {
        v1 = l1 ? v : 0; v2 = l2 ? v : 0;
        statusMsg = 'En paralelo cada rama recibe la tensión total y es independiente.';
      } else {
        if (l1 && l2) { v1 = v / 2; v2 = v / 2; statusMsg = 'En serie la tensión se reparte y ambas lámparas comparten la misma corriente.'; }
        else { v1 = 0; v2 = 0; statusMsg = 'Al desconectar o fallar una lámpara en serie, todo el circuito queda abierto.'; }
      }
      const c1 = v1 > 0 ? (v1 >= v * 0.8 ? '#f8c94c' : '#d97706') : '#52657c';
      const c2 = v2 > 0 ? (v2 >= v * 0.8 ? '#f8c94c' : '#d97706') : '#52657c';
      artSvg = `<svg viewBox="0 0 360 210" role="img" aria-label="Circuito ${topo}">
        <text x="180" y="24" text-anchor="middle" fill="#38e2f7" font-size="13" font-weight="700">${topo === 'parallel' ? 'CONEXIÓN EN PARALELO' : 'CONEXIÓN EN SERIE'} · ${v} V</text>
        ${topo === 'parallel'
          ? `<path d="M55 60H305M55 155H305M55 60V155M145 60V155M245 60V155" stroke="#65d8ed" stroke-width="2.5" fill="none"/>
             <circle cx="145" cy="107" r="20" fill="${c1}" opacity="${l1 ? 0.9 : 0.25}" stroke="#e2e8f0" stroke-width="2"/>
             <circle cx="245" cy="107" r="20" fill="${c2}" opacity="${l2 ? 0.9 : 0.25}" stroke="#e2e8f0" stroke-width="2"/>
             <text x="145" y="142" text-anchor="middle" fill="#cbd5e1" font-size="11">L1 (${v1.toFixed(1)} V)</text>
             <text x="245" y="142" text-anchor="middle" fill="#cbd5e1" font-size="11">L2 (${v2.toFixed(1)} V)</text>`
          : `<path d="M55 95H120M160 95H210M250 95H305V155H55V95" stroke="#65d8ed" stroke-width="2.5" fill="none"/>
             <circle cx="140" cy="95" r="20" fill="${c1}" opacity="${l1 ? 0.9 : 0.25}" stroke="#e2e8f0" stroke-width="2"/>
             <circle cx="230" cy="95" r="20" fill="${c2}" opacity="${l2 ? 0.9 : 0.25}" stroke="#e2e8f0" stroke-width="2"/>
             <text x="140" y="132" text-anchor="middle" fill="#cbd5e1" font-size="11">L1 (${v1.toFixed(1)} V)</text>
             <text x="230" y="132" text-anchor="middle" fill="#cbd5e1" font-size="11">L2 (${v2.toFixed(1)} V)</text>`}
        <text x="180" y="190" text-anchor="middle" fill="#94a3b8" font-size="11">${l1 && l2 ? 'Ambas cargas cerradas' : 'Circuito con rama abierta'}</text>
      </svg>`;
      html = pair(m('Tensión L1', v1.toFixed(1) + ' V'), m('Tensión L2', v2.toFixed(1) + ' V')) + `<div class="note" style="margin-top:9px">${statusMsg}</div>`;
      break;
    }
    case 'conductors': {
      const awg = val('awg'), amp = num('amp'), len = num('len');
      const specs = { '14': { area: 2.08, maxA: 15 }, '12': { area: 3.31, maxA: 20 }, '10': { area: 5.26, maxA: 30 } }[awg] || { area: 3.31, maxA: 20 };
      const rho = 0.0175;
      const dropV = (2 * rho * len * amp) / specs.area;
      const dropPct = (dropV / 220) * 100;
      const overload = amp > specs.maxA;
      artSvg = `<svg viewBox="0 0 360 210" role="img" aria-label="Conductor ${awg} AWG">
        <rect x="45" y="75" width="270" height="44" rx="10" fill="${overload ? '#7f1d1d' : '#16364a'}" stroke="${overload ? '#fb7185' : '#38e2f7'}" stroke-width="2.5"/>
        <line x1="65" y1="97" x2="295" y2="97" stroke="${overload ? '#fbbf24' : '#f59e0b'}" stroke-width="${awg === '10' ? 10 : awg === '12' ? 7 : 5}" stroke-linecap="round"/>
        <text x="180" y="52" text-anchor="middle" fill="#38e2f7" font-size="13" font-weight="700">Cobre ${awg} AWG (${specs.area} mm²) · Tramo ${len} m</text>
        <text x="180" y="150" text-anchor="middle" fill="${overload ? '#fb7185' : '#34d399'}" font-size="12" font-weight="700">${overload ? '⚠ Corriente supera capacidad orientativa (' + specs.maxA + ' A)' : '✓ Dentro de rango orientativo (hasta ' + specs.maxA + ' A)'}</text>
        <text x="180" y="178" text-anchor="middle" fill="#94a3b8" font-size="11">Referencia monofásica ilustrativa 220 V · ΔV ≈ ${dropV.toFixed(2)} V</text>
      </svg>`;
      html = pair(m('Caída de tensión', dropV.toFixed(2) + ' V'), m('Porcentaje (220 V)', dropPct.toFixed(2) + ' %')) + `<div class="note ${overload ? 'warn' : ''}" style="margin-top:9px">${overload ? 'La corriente solicitada excede la capacidad térmica orientativa de ' + awg + ' AWG. Elige una sección mayor.' : 'Para un dimensionamiento real considera temperatura ambiente, agrupamiento y norma NB 777.'}</div>`;
      break;
    }
    case 'symbology': {
      const sid = val('sym');
      const sym = SYMBOLS_IEC.find(s => s.id === sid) || SYMBOLS_IEC[0];
      artSvg = `<svg viewBox="0 0 360 210" role="img" aria-label="${esc(sym.name)}">
        <rect x="30" y="25" width="300" height="125" rx="14" fill="#0b1526" stroke="#263d5c"/>
        <g transform="translate(120,47)" stroke="#f8c94c" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round">${sym.svg}</g>
        <text x="180" y="176" text-anchor="middle" fill="#38e2f7" font-size="13" font-weight="700">${esc(sym.name)}</text>
        <text x="180" y="196" text-anchor="middle" fill="#94a3b8" font-size="11">Normativa: ${esc(sym.norm)}</text>
      </svg>`;
      html = `<div class="note"><strong>${esc(sym.name)} (${esc(sym.norm)}):</strong><br>${esc(sym.desc)}</div>`;
      break;
    }
    case 'conmutation': {
      const aUp = is('swA'), bUp = is('swB'), pwr = is('power');
      const on = pwr && (aUp === bUp);
      artSvg = `<svg viewBox="0 0 360 210" role="img" aria-label="Circuito conmutado">
        <text x="180" y="24" text-anchor="middle" fill="#38e2f7" font-size="13" font-weight="700">CIRCUITO CONMUTADO · ESCALERA</text>
        <path d="M35 105H80" stroke="${pwr ? '#fbbf24' : '#52657c'}" stroke-width="3"/>
        <line x1="120" y1="78" x2="205" y2="78" stroke="${pwr && aUp ? '#fbbf24' : '#475569'}" stroke-width="3"/>
        <line x1="120" y1="132" x2="205" y2="132" stroke="${pwr && !aUp ? '#fbbf24' : '#475569'}" stroke-width="3"/>
        <path d="M80 105 L120 ${aUp ? 78 : 132}" stroke="${pwr ? '#fbbf24' : '#94a3b8'}" stroke-width="3.5"/>
        <path d="M245 105 L205 ${bUp ? 78 : 132}" stroke="${on ? '#fbbf24' : '#94a3b8'}" stroke-width="3.5"/>
        <path d="M245 105H285" stroke="${on ? '#fbbf24' : '#52657c'}" stroke-width="3"/>
        <circle cx="305" cy="105" r="20" fill="${on ? '#f8c94c' : '#334155'}" stroke="#e2e8f0" stroke-width="2"/>
        <text x="100" y="165" text-anchor="middle" fill="#cbd5e1" font-size="11">Conm. A (${aUp ? 'Sup' : 'Inf'})</text>
        <text x="225" y="165" text-anchor="middle" fill="#cbd5e1" font-size="11">Conm. B (${bUp ? 'Sup' : 'Inf'})</text>
        <text x="305" y="142" text-anchor="middle" fill="${on ? '#34d399' : '#94a3b8'}" font-size="11" font-weight="700">${on ? 'LUZ ON' : 'LUZ OFF'}</text>
      </svg>`;
      html = pair(m('Estado luminaria', on ? 'Encendida' : 'Apagada'), m('Viajero energizado', !pwr ? 'Ninguno' : aUp ? 'Superior' : 'Inferior'));
      break;
    }
    case 'motor': {
      const dir = val('dir'), cap = is('cap'), pwr = is('power');
      const spins = pwr && cap;
      const arrow = dir === 'cw' ? '↻ Sentido horario' : '↺ Sentido antihorario';
      artSvg = `<svg viewBox="0 0 360 210" role="img" aria-label="Motor monofásico">
        <circle cx="155" cy="102" r="54" fill="#16364a" stroke="${spins ? '#34d399' : '#52657c'}" stroke-width="3"/>
        <circle cx="155" cy="102" r="24" fill="${spins ? '#38e2f7' : '#334155'}" opacity="0.8"/>
        <text x="155" y="108" text-anchor="middle" fill="#0b1526" font-size="16" font-weight="800">${spins ? (dir === 'cw' ? '↻' : '↺') : '■'}</text>
        <rect x="238" y="68" width="76" height="58" rx="8" fill="#0f172a" stroke="${cap ? '#fbbf24' : '#52657c'}" stroke-width="2"/>
        <text x="276" y="94" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">CAPACITOR</text>
        <text x="276" y="112" text-anchor="middle" fill="#cbd5e1" font-size="10">${cap ? 'Conectado' : 'Desconectado'}</text>
        <text x="180" y="186" text-anchor="middle" fill="${spins ? '#34d399' : '#fb7185'}" font-size="12" font-weight="700">${!pwr ? 'Sin alimentación' : !cap ? 'Zumbido sin par de arranque' : arrow}</text>
      </svg>`;
      html = pair(m('Estado del eje', spins ? 'Girando' : 'Detenido'), m('Sentido', spins ? (dir === 'cw' ? 'Horario' : 'Antihorario') : '—'));
      break;
    }
  }
  if ($('simart')) $('simart').innerHTML = artSvg;
  if ($('simresult')) $('simresult').innerHTML = html;
}

// ==============================================================================
// MODELOS 3D INTERACTIVOS EN CANVAS (proyección vectorial 3D real rotatoria)
// ==============================================================================
const MODELS_3D_CATALOG = {
  breaker: {
    name: 'Interruptor Termomagnético Bipolar',
    desc: 'Inspecciona los bornes de entrada/salida, cámara apaga-chispas, palanca de maniobra y riel DIN.',
    parts: ['Carcasa aislante (poliamida ignífuga)', 'Bornes de fase superior/inferior con tornillo', 'Palanca frontal de corte manual ON/OFF', 'Anclaje trasero para riel DIN 35 mm'],
    boxes: [
      { cx: 0, cy: 0, cz: 0, w: 72, h: 110, d: 68, color: '#38bdf8' },
      { cx: 0, cy: -14, cz: 42, w: 38, h: 16, d: 24, color: '#f8c94c' },
      { cx: -18, cy: -58, cz: 0, w: 20, h: 14, d: 20, color: '#fb7185' },
      { cx: 18, cy: -58, cz: 0, w: 20, h: 14, d: 20, color: '#60a5fa' },
      { cx: -18, cy: 58, cz: 0, w: 20, h: 14, d: 20, color: '#fb7185' },
      { cx: 18, cy: 58, cz: 0, w: 20, h: 14, d: 20, color: '#60a5fa' }
    ]
  },
  motor: {
    name: 'Motor Eléctrico Industrial con Carcasa Aletada',
    desc: 'Visualiza el cuerpo del estator, caja de conexiones superior, eje motriz frontal y ventilador trasero.',
    parts: ['Estator cilíndrico con aletas de disipación', 'Eje metálico delantero acoplable a polea/carga', 'Caja de bornes superior (U1-V1-W1 / puesta a tierra)', 'Cubierta trasera protectora del ventilador'],
    boxes: [
      { cx: 0, cy: 0, cz: 0, w: 124, h: 78, d: 78, color: '#34d399' },
      { cx: 82, cy: 0, cz: 0, w: 46, h: 18, d: 18, color: '#f8c94c' },
      { cx: 0, cy: -50, cz: 0, w: 40, h: 22, d: 40, color: '#38e2f7' },
      { cx: -72, cy: 0, cz: 0, w: 24, h: 70, d: 70, color: '#94a3b8' },
      { cx: 0, cy: 48, cz: 0, w: 80, h: 16, d: 86, color: '#64748b' }
    ]
  },
  contactor: {
    name: 'Contactor Electromagnético Trifásico',
    desc: 'Explora los polos de potencia L1-L2-L3 / T1-T2-T3, contacto auxiliar NO y bobina de mando A1-A2.',
    parts: ['Bornes principales L1, L2, L3 y salidas T1, T2, T3', 'Terminales de bobina de mando A1 / A2', 'Cámara móvil central con visor de estado mecánico', 'Contacto auxiliar integrado 13-14 NO'],
    boxes: [
      { cx: 0, cy: 0, cz: 0, w: 90, h: 98, d: 78, color: '#a78bfa' },
      { cx: 0, cy: 0, cz: 42, w: 32, h: 24, d: 12, color: '#f8c94c' },
      { cx: -28, cy: -52, cz: 10, w: 16, h: 12, d: 18, color: '#38e2f7' },
      { cx: 0, cy: -52, cz: 10, w: 16, h: 12, d: 18, color: '#38e2f7' },
      { cx: 28, cy: -52, cz: 10, w: 16, h: 12, d: 18, color: '#38e2f7' },
      { cx: 0, cy: -52, cz: -24, w: 50, h: 14, d: 16, color: '#fbbf24' }
    ]
  },
  esp32: {
    name: 'Módulo Domótico ESP32 + Sensor PIR',
    desc: 'Inspecciona la placa controladora Wi-Fi/BLE de 3.3 V, antena PCB, puerto micro-USB y domo Fresnel del sensor PIR.',
    parts: ['Módulo blindado ESP-WROOM-32 con antena integrada', 'Hileras laterales de pines GPIO (ADC, PWM, I2C)', 'Conector USB de alimentación y programación', 'Sensor infrarrojo pasivo (PIR) acoplado'],
    boxes: [
      { cx: -24, cy: 0, cz: 0, w: 96, h: 18, d: 54, color: '#22d3ee' },
      { cx: -48, cy: -12, cz: 0, w: 36, h: 10, d: 34, color: '#cbd5e1' },
      { cx: 26, cy: -10, cz: 0, w: 18, h: 10, d: 22, color: '#f8c94c' },
      { cx: 56, cy: 0, cz: 0, w: 48, h: 42, d: 48, color: '#34d399' }
    ]
  }
};

let model3dState = { id: 'breaker', yaw: -0.55, pitch: 0.38, zoom: 1.05 };

function renderModel3DHTML(modelId = model3dState.id) {
  const m = MODELS_3D_CATALOG[modelId] || MODELS_3D_CATALOG.breaker;
  model3dState.id = MODELS_3D_CATALOG[modelId] ? modelId : 'breaker';
  return `<div class="model3d-wrap">
    <div class="spread" style="gap:8px;flex-wrap:wrap;margin-bottom:10px;">
      <div>
        <span class="tag now">Modelo 3D interactivo</span>
        <h3 style="margin-top:4px;">${esc(m.name)}</h3>
        <small class="muted">${esc(m.desc)}</small>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button type="button" class="btn secondary" data-act="m3drot:-0.3:0">↶ Girar</button>
        <button type="button" class="btn secondary" data-act="m3drot:0.3:0">↷ Girar</button>
        <button type="button" class="btn secondary" data-act="m3drot:0:-0.2">↑ Inclinar</button>
        <button type="button" class="btn secondary" data-act="m3drot:0:0.2">↓ Inclinar</button>
        <button type="button" class="btn secondary" data-act="m3dreset">⌖ Centrar</button>
      </div>
    </div>
    <div class="grid g2" style="align-items:center;">
      <div class="simart" style="min-height:240px;flex-direction:column;">
        <canvas id="model3dCanvas" width="380" height="230" data-model3d="${esc(model3dState.id)}" style="max-width:100%;height:auto;cursor:grab;"></canvas>
        <small class="muted">Arrastra sobre el visor o usa los botones para rotar en 3D</small>
      </div>
      <div class="subpanel">
        <h4>Componentes identificables</h4>
        <ul class="list">${m.parts.map(pt => `<li>${esc(pt)}</li>`).join('')}</ul>
      </div>
    </div>
  </div>`;
}

function drawModel3DCanvas() {
  const cvs = $('model3dCanvas');
  if (!cvs || typeof cvs.getContext !== 'function') return;
  const ctx = cvs.getContext('2d');
  if (!ctx) return;
  const m = MODELS_3D_CATALOG[model3dState.id] || MODELS_3D_CATALOG.breaker;
  const W = cvs.width, H = cvs.height;
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#091322';
  ctx.fillRect(0, 0, W, H);

  const cosY = Math.cos(model3dState.yaw), sinY = Math.sin(model3dState.yaw);
  const cosX = Math.cos(model3dState.pitch), sinX = Math.sin(model3dState.pitch);
  const proj = (x, y, z) => {
    const x1 = x * cosY - z * sinY;
    const z1 = x * sinY + z * cosY;
    const y2 = y * cosX - z1 * sinX;
    const z2 = y * sinX + z1 * cosX;
    const f = (340 / (340 + z2)) * model3dState.zoom;
    return [W / 2 + x1 * f, H / 2 + y2 * f, z2];
  };

  const edges = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
  const sorted = [...m.boxes].sort((a, b) => {
    const za = proj(a.cx, a.cy, a.cz)[2];
    const zb = proj(b.cx, b.cy, b.cz)[2];
    return zb - za;
  });

  sorted.forEach(b => {
    const hx = b.w / 2, hy = b.h / 2, hz = b.d / 2;
    const verts = [
      [b.cx - hx, b.cy - hy, b.cz - hz], [b.cx + hx, b.cy - hy, b.cz - hz],
      [b.cx + hx, b.cy + hy, b.cz - hz], [b.cx - hx, b.cy + hy, b.cz - hz],
      [b.cx - hx, b.cy - hy, b.cz + hz], [b.cx + hx, b.cy - hy, b.cz + hz],
      [b.cx + hx, b.cy + hy, b.cz + hz], [b.cx - hx, b.cy + hy, b.cz + hz]
    ].map(([x, y, z]) => proj(x, y, z));

    ctx.strokeStyle = b.color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    edges.forEach(([i, j]) => {
      ctx.moveTo(verts[i][0], verts[i][1]);
      ctx.lineTo(verts[j][0], verts[j][1]);
    });
    ctx.stroke();

    // Cara frontal sutil
    ctx.fillStyle = b.color + '24';
    ctx.beginPath();
    ctx.moveTo(verts[4][0], verts[4][1]);
    ctx.lineTo(verts[5][0], verts[5][1]);
    ctx.lineTo(verts[6][0], verts[6][1]);
    ctx.lineTo(verts[7][0], verts[7][1]);
    ctx.closePath();
    ctx.fill();
  });
}

let labSubTab = 'sims';
let labThemeFilter = 'all';
let labSearch = '';
let labUiState = {
  editMode: false,
  showAddCustomMod: false,
  editingCustomModId: null,
  editingNativeSimId: null,
  showAddExtLab: false,
  editingExtLabId: null,
  activeExtEmbedId: null,
  draftHtmlMod: null,
  draftThumbMediaId: ''
};

function getDefaultExternalLabs() {
  return [
    { id: 'ext_tinkercad', name: 'Tinkercad Circuits', theme: 'Circuitos y Arduino', desc: 'Montaje visual de protoboard, sensores y simulación de Arduino.', url: links.Tinkercad, canEmbed: false, color: '#38bdf8' },
    { id: 'ext_wokwi', name: 'Wokwi Simulator', theme: 'Arduino y ESP32', desc: 'Simulación avanzada de ESP32, sensores domóticos y códigos en C++/MicroPython.', url: links.Wokwi, canEmbed: true, color: '#22c55e' },
    { id: 'ext_esp32', name: 'ESP32 Labs', theme: 'Domótica / MIT', desc: 'Exploración de pines y hardware ESP32 (Licencia MIT · enlace oficial).', url: links.ESP32Labs, canEmbed: false, color: '#a78bfa' },
    { id: 'ext_robotics', name: 'Robotics Lab', theme: 'Visualizador 3D', desc: 'Visualizador interactivo 3D de circuitos Arduino en línea.', url: links.RoboticsLab, canEmbed: false, color: '#f59e0b' }
  ];
}

function getExternalLabsList() {
  if (!Array.isArray(db?.externalLabs) || !db.externalLabs.length) {
    return getDefaultExternalLabs();
  }
  return db.externalLabs;
}

function getCustomModulesList(kindFilter = 'all') {
  const list = Array.isArray(db?.customModules) ? db.customModules : [];
  if (kindFilter === 'all') return list;
  return list.filter(m => (m.kind || 'sim') === kindFilter);
}

function lab() {
  const curCourse = getActiveCourse();
  const isTeacher = isTeacherUI();
  const actList = getCourseActivities(curCourse);
  const courseSimSet = new Set(actList.map(a => a.simType || 'ohm'));

  // Simuladores nativos + módulos HTML personalizados de tipo simulador
  const nativeOverrides = db?.nativeLabOverrides || {};
  const nativeItems = Object.entries(SIM_CATALOG).map(([simType, meta], i) => {
    const ov = nativeOverrides[simType] || {};
    return {
      i,
      isCustom: false,
      simType,
      t: ov.title || meta.name,
      desc: ov.desc || meta.desc,
      thumbMediaId: ov.thumbMediaId || '',
      theme: meta.theme || 'fundamentos',
      catLabel: meta.catLabel || 'Simulador',
      inCourse: courseSimSet.has(simType)
    };
  });
  const customSims = getCustomModulesList('sim').map((m, idx) => ({
    i: 100 + idx,
    isCustom: true,
    simType: m.id,
    modObj: m,
    t: m.title,
    desc: m.desc || 'Módulo HTML interactivo autónomo.',
    thumbMediaId: m.thumbMediaId || '',
    theme: m.theme || 'fundamentos',
    catLabel: m.catLabel || 'Módulo HTML',
    inCourse: false
  }));
  const allLabItems = [...nativeItems, ...customSims];

  const hasSelected = allLabItems.some(x => x.simType === selectedSim);
  if (!hasSelected) {
    selectedSim = actList[0]?.simType || 'ohm';
  }
  const curItem = allLabItems.find(x => x.simType === selectedSim) || allLabItems[0];
  const labEditActive = Boolean(isTeacher && labUiState.editMode);
  const mediaImgs = (typeof mediaUiState !== 'undefined' && Array.isArray(mediaUiState.records))
    ? mediaUiState.records.filter(m => m.kind === 'image')
    : [];

  let bodyHtml = '';
  if (labSubTab === 'calcs') {
    const customCalcs = typeof getCustomModulesList === 'function' ? getCustomModulesList('calc') : [];
    const calcAddToolbar = labEditActive ? `<div class="subpanel spread" style="margin-bottom:12px;border-color:var(--cyan);flex-wrap:wrap;gap:8px;">
      <div><strong>Modo edición · Calculadoras</strong><br><small class="muted">Agrega calculadoras HTML interactivas personalizadas sin alterar las 43 calculadoras nativas.</small></div>
      ${btn(labUiState.showAddCustomMod ? 'Cerrar formulario' : '+ Agregar calculadora HTML', 'togglecalchtml', labUiState.showAddCustomMod ? 'secondary' : 'primary')}
    </div>
    ${labUiState.showAddCustomMod ? `<form id="customHtmlModForm" data-modid="" style="margin-bottom:14px;" class="card">
      <div class="grid g2">
        <div class="field"><label for="cmTitle">Título de la calculadora HTML *</label><input id="cmTitle" required maxlength="100" value="${esc(labUiState.draftHtmlMod?.name?.replace(/\.html?$/i, '') || '')}"></div>
        <div class="field"><label for="cmHtmlFile">Archivo HTML autónomo (.html)</label><input type="file" id="cmHtmlFile" accept=".html,.htm,text/html"></div>
      </div>
      <input type="hidden" id="cmKind" value="calc">
      <input type="hidden" id="cmTheme" value="industrial">
      <div class="grid g2">
        <div class="field"><label for="cmUrl">O URL externa (https://)</label><input id="cmUrl" placeholder="https://..."></div>
        <div class="field"><label for="cmDesc">Descripción breve</label><input id="cmDesc" maxlength="240" placeholder="Fórmulas o aplicación técnica"></div>
      </div>
      <div class="actions"><button type="submit" class="btn primary">Guardar calculadora HTML</button></div>
    </form>` : ''}` : '';
    const customCalcSection = customCalcs.length
      ? `<section class="card" style="margin-top:16px;">
          <div class="spread" style="margin-bottom:10px;flex-wrap:wrap;gap:8px;">
            <div>
              <div class="eyebrow">Calculadoras personalizadas docentes</div>
              <h2 style="margin:0;">Calculadoras HTML interactivas (${customCalcs.length})</h2>
            </div>
          </div>
          <div class="stack" style="gap:14px;">
            ${customCalcs.map(cc => `<article class="subpanel" style="padding:14px;">
              <div class="spread" style="margin-bottom:8px;flex-wrap:wrap;gap:6px;">
                <div><strong>${esc(cc.title)}</strong>${cc.desc ? `<br><small class="muted">${esc(cc.desc)}</small>` : ''}</div>
                ${labEditActive ? `<div style="display:flex;gap:6px;">${btn('Editar', 'cmodedit:' + cc.id, 'secondary')} ${btn('Eliminar', 'cmoddel:' + cc.id, 'danger')}</div>` : ''}
              </div>
              ${typeof renderSandboxedModuleFrame === 'function' ? renderSandboxedModuleFrame(cc, 'calcmod_' + cc.id) : ''}
            </article>`).join('')}
          </div>
        </section>`
      : '';
    bodyHtml = calcAddToolbar + (typeof calculadorasInnerHTML === 'function' ? calculadorasInnerHTML() : '') + customCalcSection;
  } else if (labSubTab === 'externals') {
    const extList = getExternalLabsList();
    const editingExt = labUiState.editingExtLabId ? extList.find(x => x.id === labUiState.editingExtLabId) : null;
    const embeddedExt = labUiState.activeExtEmbedId ? extList.find(x => x.id === labUiState.activeExtEmbedId) : null;

    const extAdminPanel = labEditActive ? `<section class="card" style="margin-bottom:16px;border-color:var(--cyan);">
      <div class="spread" style="flex-wrap:wrap;gap:8px;">
        <div>
          <h2 style="margin:0;">Administrar laboratorios externos</h2>
          <small class="muted">Agrega, edita o elimina enlaces verificados de laboratorios externos directamente.</small>
        </div>
        ${btn(labUiState.showAddExtLab ? 'Cerrar formulario' : '+ Agregar laboratorio externo', 'toggleextadd', labUiState.showAddExtLab ? 'secondary' : 'primary')}
      </div>
      ${(labUiState.showAddExtLab || editingExt) ? `<form id="extLabForm" data-extid="${esc(editingExt?.id || '')}" style="margin-top:12px;">
        <div class="grid g3">
          <div class="field"><label for="extName">Nombre *</label><input id="extName" required maxlength="80" value="${esc(editingExt?.name || '')}" placeholder="Ej. Falstad Circuit"></div>
          <div class="field"><label for="extTheme">Temática</label><input id="extTheme" maxlength="60" value="${esc(editingExt?.theme || '')}" placeholder="Ej. Electrónica analógica"></div>
          <div class="field"><label for="extUrl">Dirección segura (https://) *</label><input id="extUrl" required value="${esc(editingExt?.url || '')}" placeholder="https://..."></div>
        </div>
        <div class="grid g2">
          <div class="field"><label for="extDesc">Descripción breve</label><input id="extDesc" maxlength="200" value="${esc(editingExt?.desc || '')}" placeholder="Finalidad pedagógica del recurso externo"></div>
          <div class="field" style="display:flex;align-items:center;padding-top:16px;">
            <label class="checkrow" style="margin:0;"><input type="checkbox" id="extCanEmbed" ${editingExt?.canEmbed ? 'checked' : ''}> Permitir vista integrada (iframe) cuando el sitio lo autorice</label>
          </div>
        </div>
        <div class="actions">
          <button type="submit" class="btn primary">${editingExt ? 'Guardar cambios' : 'Agregar laboratorio'}</button>
          ${editingExt ? btn('Cancelar', 'extcancel', 'secondary') : ''}
        </div>
      </form>` : ''}
    </section>` : '';

    const embedStage = embeddedExt ? `<section class="card" style="margin-bottom:16px;">
      <div class="spread" style="margin-bottom:10px;flex-wrap:wrap;gap:8px;">
        <div><strong>${esc(embeddedExt.name)}</strong> <small class="muted">· Integrado en contenedor seguro</small></div>
        <div style="display:flex;gap:6px;">
          <a class="btn secondary" href="${esc(embeddedExt.url)}" target="_blank" rel="noopener noreferrer">Abrir en nueva pestaña ↗</a>
          ${btn('Cerrar visor', 'extcloseembed', 'secondary')}
        </div>
      </div>
      ${typeof renderSandboxedModuleFrame === 'function' ? renderSandboxedModuleFrame({ id: embeddedExt.id, title: embeddedExt.name, url: embeddedExt.url, height: 480, responsive: true }, 'extframe_' + embeddedExt.id) : ''}
      <div class="note warn" style="margin-top:8px;">Si el sitio externo bloquea la inserción mediante cabecera <code>X-Frame-Options</code>/CSP, utiliza el botón «Abrir en nueva pestaña ↗».</div>
    </section>` : '';

    bodyHtml = extAdminPanel + embedStage + `<div class="grid g2">
      ${extList.map(ex => `<article class="card resource" style="flex-direction:column;align-items:stretch;gap:10px;">
        <div class="spread">
          <span class="tag now">${esc(ex.theme || 'Externo')}</span>
          ${ex.canEmbed ? '<span class="tag ok">Compatible iframe</span>' : ''}
        </div>
        <div>
          <h3 style="margin:0 0 4px;">${esc(ex.name)}</h3>
          <p style="margin:0;">${esc(ex.desc || 'Laboratorio interactivo externo.')}</p>
        </div>
        <div class="actions" style="margin-top:auto;">
          <a class="btn primary" href="${esc(ex.url)}" target="_blank" rel="noopener noreferrer">Abrir ↗</a>
          ${ex.canEmbed ? btn('Integrar aquí', 'extembed:' + ex.id, 'secondary') : ''}
          ${labEditActive ? `${btn('Editar', 'extedit:' + ex.id, 'secondary')} ${btn('Eliminar', 'extdel:' + ex.id, 'danger')}` : ''}
        </div>
      </article>`).join('')}
    </div>`;
  } else {
    const q = (labSearch || '').trim().toLowerCase();
    const filtered = allLabItems.filter(x => {
      const tOk = labThemeFilter === 'all' || x.theme === labThemeFilter;
      const qOk = !q || `${x.t} ${x.desc} ${x.catLabel}`.toLowerCase().includes(q);
      return tOk && qOk;
    });

    const themePills = LAB_THEMES.map(t =>
      `<button type="button" class="${labThemeFilter === t.id ? 'active' : ''}" data-act="labtheme:${t.id}">${esc(t.label)}</button>`
    ).join('');

    const editingCustom = labUiState.editingCustomModId ? getCustomModulesList('all').find(m => m.id === labUiState.editingCustomModId) : null;
    const editingNative = labUiState.editingNativeSimId ? nativeItems.find(n => n.simType === labUiState.editingNativeSimId) : null;
    const customModAdmin = labEditActive ? `<section class="card" style="margin-bottom:16px;border-color:var(--cyan);">
      <div class="spread" style="flex-wrap:wrap;gap:8px;">
        <div>
          <h2 style="margin:0;">Modo edición directa · Simuladores e imágenes</h2>
          <small class="muted">Agrega archivos HTML autónomos, personaliza títulos o imágenes de tarjetas sin modificar el código base.</small>
        </div>
        ${btn(labUiState.showAddCustomMod ? 'Cerrar formulario' : '+ Agregar módulo HTML', 'togglecmodadd', labUiState.showAddCustomMod ? 'secondary' : 'primary')}
      </div>
      ${editingNative ? `<form id="nativeSimEditForm" data-simid="${esc(editingNative.simType)}" class="subpanel" style="margin-top:12px;padding:12px;">
        <div class="eyebrow" style="margin-bottom:8px;">Editar simulador nativo · ${esc(editingNative.simType)}</div>
        <div class="grid g2">
          <div class="field"><label for="nsTitle">Título visible *</label><input id="nsTitle" required maxlength="100" value="${esc(editingNative.t)}"></div>
          <div class="field"><label for="nsThumbMedia">Imagen de tarjeta (opcional)</label><select id="nsThumbMedia">
            <option value="">— Ilustración vectorial predeterminada —</option>
            ${mediaImgs.map(im => `<option value="${esc(im.id)}" ${editingNative.thumbMediaId === im.id ? 'selected' : ''}>${esc(im.title || im.name)}</option>`).join('')}
          </select></div>
        </div>
        <div class="grid g2">
          <div class="field"><label for="nsDesc">Descripción breve</label><input id="nsDesc" maxlength="220" value="${esc(editingNative.desc)}"></div>
          <div class="field"><label for="nsThumbUpload">O subir nueva imagen desde dispositivo</label><input type="file" id="nsThumbUpload" accept="image/*" data-labimg="native:${esc(editingNative.simType)}"></div>
        </div>
        <div class="actions">
          <button type="submit" class="btn primary">Guardar cambios</button>
          ${btn('Cancelar', 'nsimcancel', 'secondary')}
        </div>
      </form>` : ''}
      ${(labUiState.showAddCustomMod || editingCustom) ? `<form id="customHtmlModForm" data-modid="${esc(editingCustom?.id || '')}" style="margin-top:12px;">
        <div class="grid g3">
          <div class="field"><label for="cmTitle">Título del módulo *</label><input id="cmTitle" required maxlength="100" value="${esc(editingCustom?.title || labUiState.draftHtmlMod?.name?.replace(/\.html?$/i, '') || '')}" placeholder="Ej. Simulador Puente Rectificador"></div>
          <div class="field"><label for="cmKind">Uso principal</label><select id="cmKind">
            <option value="sim" ${(editingCustom?.kind || 'sim') === 'sim' ? 'selected' : ''}>Simulador (Laboratorio y Experimenta)</option>
            <option value="calc" ${editingCustom?.kind === 'calc' ? 'selected' : ''}>Calculadora HTML (Calculadoras)</option>
            <option value="game" ${editingCustom?.kind === 'game' ? 'selected' : ''}>Juego HTML (Desafíate y Arcade)</option>
          </select></div>
          <div class="field"><label for="cmTheme">Temática</label><select id="cmTheme">
            ${LAB_THEMES.filter(t => t.id !== 'all').map(t => `<option value="${t.id}" ${(editingCustom?.theme || 'fundamentos') === t.id ? 'selected' : ''}>${esc(t.label)}</option>`).join('')}
          </select></div>
        </div>
        <div class="grid g3">
          <div class="field"><label for="cmHeight">Altura (px)</label><input id="cmHeight" type="number" min="220" max="900" value="${Number(editingCustom?.height || 460)}"></div>
          <div class="field"><label for="cmSize">Tamaño de visualización</label><select id="cmSize">
            <option value="full" ${(editingCustom?.size || 'full') === 'full' ? 'selected' : ''}>Ancho completo</option>
            <option value="lg" ${editingCustom?.size === 'lg' ? 'selected' : ''}>Grande (85%)</option>
            <option value="md" ${editingCustom?.size === 'md' ? 'selected' : ''}>Mediano (66%)</option>
          </select></div>
          <div class="field" style="display:flex;align-items:center;padding-top:16px;">
            <label class="checkrow" style="margin:0;"><input type="checkbox" id="cmResp" ${editingCustom?.responsive !== false ? 'checked' : ''}> Modo adaptable (responsive)</label>
          </div>
        </div>
        <div class="grid g2">
          <div class="field"><label for="cmDesc">Descripción breve</label><input id="cmDesc" maxlength="240" value="${esc(editingCustom?.desc || '')}" placeholder="¿Qué experimenta el estudiante con este recurso?"></div>
          <div class="field"><label for="cmThumbUpload">Imagen ilustrativa opcional</label>
            <input type="file" id="cmThumbUpload" accept="image/*" data-labimg="custom:${esc(editingCustom?.id || 'draft')}">
          </div>
        </div>
        <div class="grid g2">
          <div class="field">
            <label for="cmHtmlFile">Cargar archivo HTML autónomo (.html / .htm)</label>
            <input type="file" id="cmHtmlFile" accept=".html,.htm,text/html">
            ${labUiState.draftHtmlMod ? `<small class="muted">Cargado: <strong>${esc(labUiState.draftHtmlMod.name)}</strong> (${Math.round(labUiState.draftHtmlMod.html.length / 1024)} KB)${labUiState.draftHtmlMod.analysis.relativeRefs.length ? ' · ⚠ Dependencias relativas detectadas' : ''}</small>` : (editingCustom?.htmlContent ? '<small class="muted">Ya tiene HTML autónomo cargado.</small>' : '')}
          </div>
          <div class="field"><label for="cmUrl">O dirección externa segura (https://)</label><input id="cmUrl" value="${esc(editingCustom?.url || '')}" placeholder="https://..."></div>
        </div>
        <div class="actions">
          <button type="submit" class="btn primary">${editingCustom ? 'Guardar módulo' : 'Registrar módulo aislado'}</button>
          ${editingCustom ? btn('Cancelar', 'cmodcancel', 'secondary') : ''}
        </div>
      </form>` : ''}
    </section>` : '';

    const activeStageBody = curItem.isCustom
      ? (typeof renderSandboxedModuleFrame === 'function' ? renderSandboxedModuleFrame(curItem.modObj, 'labcmod_' + curItem.simType) : '')
      : simHTML(selectedSim, curItem?.i || 0);

    const galleryCards = filtered.map(x => {
      const isCur = selectedSim === x.simType;
      const thumbRec = x.thumbMediaId && typeof mediaUiState !== 'undefined' ? mediaUiState.records.find(r => r.id === x.thumbMediaId) : null;
      const thumbUrl = thumbRec ? ElectroMediaDB.getCachedUrl(thumbRec) : '';
      return `<article class="card ${isCur ? 'lab-card-active' : ''}" style="display:flex;flex-direction:column;gap:8px;${isCur ? 'border-color:var(--cyan);' : ''}">
        ${thumbUrl ? `<img src="${esc(thumbUrl)}" alt="${esc(x.t)}" style="width:100%;height:110px;object-fit:cover;border-radius:10px;border:1px solid var(--line);">` : simThumbSVG(x.isCustom ? 'ohm' : x.simType)}
        <div class="spread" style="gap:6px;flex-wrap:wrap;">
          <span class="tag">${esc(x.catLabel)}</span>
          ${x.inCourse ? '<span class="tag ok">En tu curso</span>' : ''}
          ${x.isCustom ? '<span class="tag now">HTML aislado</span>' : ''}
        </div>
        <h3 style="margin:0;">${esc(x.t)}</h3>
        <p style="margin:0;flex:1;">${esc(x.desc)}</p>
        <div class="actions" style="margin-top:4px;">
          ${btn(isCur ? '✓ En uso arriba' : 'Abrir laboratorio', 'lab:' + x.simType, isCur ? 'secondary' : 'primary')}
          ${(labEditActive && x.isCustom) ? `${btn('Editar', 'cmodedit:' + x.simType, 'secondary')} ${btn('Eliminar', 'cmoddel:' + x.simType, 'danger')}` : ''}
          ${(labEditActive && !x.isCustom) ? btn('Editar título / imagen', 'nsimedit:' + x.simType, 'secondary') : ''}
        </div>
      </article>`;
    }).join('');

    bodyHtml = customModAdmin +
      `<div class="card" id="activeLabStage">
        <div class="spread" style="margin-bottom:10px;flex-wrap:wrap;gap:8px;">
          <div>
            <span class="tag now">${esc(curItem.catLabel)}</span>
            <strong style="margin-left:8px;">${esc(curItem.t)}</strong>
          </div>
          ${btn(projectorMode ? 'Salir de pantalla completa' : '⛶ Pantalla completa', 'toggleprojector', 'secondary')}
        </div>
        ${activeStageBody}
      </div>

      <section style="margin-top:18px;">
        <div class="spread" style="gap:10px;flex-wrap:wrap;margin-bottom:10px;">
          <div>
            <h2 style="margin:0;">Galería de simuladores interactivos (${filtered.length})</h2>
            <small class="muted">Filtra por temática y abre cualquier simulador o módulo HTML en el visor superior.</small>
          </div>
          <input class="searchbar" id="labSearch" type="search" style="margin:0;max-width:290px;" placeholder="Buscar simulador o tema..." value="${esc(labSearch)}" aria-label="Buscar simuladores">
        </div>
        <div class="tabs" style="margin-bottom:14px;">${themePills}</div>
        ${filtered.length ? `<div class="grid g3">${galleryCards}</div>` : '<div class="empty">No hay simuladores que coincidan con el filtro seleccionado.</div>'}
      </section>`;
  }

  return head(
    'Experimenta · ' + (COURSES[curCourse]?.short || curCourse),
    'Laboratorio',
    'Simuladores interactivos, calculadoras eléctricas y laboratorios externos para ' + (COURSES[curCourse]?.label || '') + ', siempre libres.',
    `<div style="display:flex;gap:8px;flex-wrap:wrap;">
      ${btn('← Volver a actividades', 'nav:class', 'secondary')}
      ${isTeacher ? btn(labEditActive ? '✓ Finalizar edición' : 'Activar modo de edición', 'togglelabedit', labEditActive ? 'primary' : 'secondary') : ''}
      ${btn(projectorMode ? 'Salir de pantalla completa' : '⛶ Pantalla completa', 'toggleprojector', 'secondary')}
    </div>`
  ) +
  `<div class="tabs" role="tablist" aria-label="Categorías del laboratorio">
    <button type="button" class="${labSubTab === 'sims' ? 'active' : ''}" data-act="labsub:sims">⚡ Simuladores (${allLabItems.length})</button>
    <button type="button" class="${labSubTab === 'calcs' ? 'active' : ''}" data-act="labsub:calcs">🧮 Calculadoras (${typeof CALCULATORS !== 'undefined' ? CALCULATORS.length : 43})</button>
    <button type="button" class="${labSubTab === 'externals' ? 'active' : ''}" data-act="labsub:externals">🔗 Laboratorios externos</button>
  </div>` + bodyHtml;
}
