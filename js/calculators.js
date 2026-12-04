// ==============================================================================
// ELECTROMAX - MÓDULO DE CALCULADORAS ELÉCTRICAS (11 CATEGORÍAS)
// Incluye validación física, conversión de unidades, procedimiento paso a paso,
// diagramas SVG, supuestos/limitaciones y vinculación con actividades.
// ==============================================================================

const CALC_CATEGORIES = [
  { id: 'all', name: 'Todas' },
  { id: 'fundamentos', name: 'Fundamentos eléctricos' },
  { id: 'circuitos', name: 'Circuitos eléctricos' },
  { id: 'medidas', name: 'Medidas eléctricas' },
  { id: 'electronica', name: 'Electrónica' },
  { id: 'joule', name: 'Efecto Joule' },
  { id: 'iluminacion', name: 'Iluminación' },
  { id: 'instalaciones', name: 'Instalaciones eléctricas' },
  { id: 'industrial', name: 'Electricidad industrial' },
  { id: 'transformadores', name: 'Transformadores' },
  { id: 'alternativas', name: 'Energías alternativas' },
  { id: 'domotica', name: 'Domótica y automatización' }
];

const CALC_UNITS = {
  voltage: { V: 1, mV: 1e-3, kV: 1e3 },
  current: { A: 1, mA: 1e-3, uA: 1e-6, kA: 1e3 },
  resistance: { 'Ω': 1, 'kΩ': 1e3, 'MΩ': 1e6, 'mΩ': 1e-3 },
  power: { W: 1, mW: 1e-3, kW: 1e3, HP: 745.7 },
  capacitance: { 'µF': 1e-6, nF: 1e-9, pF: 1e-12, mF: 1e-3, F: 1 },
  inductance: { mH: 1e-3, uH: 1e-6, H: 1 },
  frequency: { Hz: 1, kHz: 1e3, MHz: 1e6 },
  time: { s: 1, ms: 1e-3, us: 1e-6, min: 60, h: 3600 },
  energy: { J: 1, kJ: 1e3, Wh: 3600, kWh: 3.6e6, cal: 4.184, kcal: 4184 }
};

function calcFmt(val, dec = 4) {
  if (!Number.isFinite(val)) return '—';
  const abs = Math.abs(val);
  if (abs === 0) return '0';
  if (abs >= 1e6 || (abs > 0 && abs < 1e-4)) return val.toExponential(3);
  return Number(val.toFixed(dec)).toString();
}

function calcEng(val, baseUnit) {
  if (!Number.isFinite(val)) return '—';
  const a = Math.abs(val);
  if (a === 0) return `0 ${baseUnit}`;
  if (a >= 1e6) return `${calcFmt(val / 1e6, 3)} M${baseUnit}`;
  if (a >= 1e3) return `${calcFmt(val / 1e3, 3)} k${baseUnit}`;
  if (a < 1e-6) return `${calcFmt(val * 1e9, 3)} n${baseUnit}`;
  if (a < 1e-3) return `${calcFmt(val * 1e6, 3)} µ${baseUnit}`;
  if (a < 1) return `${calcFmt(val * 1e3, 3)} m${baseUnit}`;
  return `${calcFmt(val, 3)} ${baseUnit}`;
}

function unitVal(raw, unit, group) {
  const num = Number(raw);
  if (!Number.isFinite(num)) return NaN;
  const mul = CALC_UNITS[group]?.[unit] ?? 1;
  return num * mul;
}

const COLOR_BAND_DIGITS = [
  { name: 'Negro', hex: '#111827', d: 0, mult: 1 },
  { name: 'Café (Marrón)', hex: '#78350f', d: 1, mult: 10 },
  { name: 'Rojo', hex: '#dc2626', d: 2, mult: 100 },
  { name: 'Naranja', hex: '#f97316', d: 3, mult: 1000 },
  { name: 'Amarillo', hex: '#eab308', d: 4, mult: 10000 },
  { name: 'Verde', hex: '#16a34a', d: 5, mult: 100000 },
  { name: 'Azul', hex: '#2563eb', d: 6, mult: 1000000 },
  { name: 'Violeta', hex: '#7c3aed', d: 7, mult: 10000000 },
  { name: 'Gris', hex: '#64748b', d: 8, mult: null },
  { name: 'Blanco', hex: '#f8fafc', d: 9, mult: null }
];
const COLOR_BAND_TOL = [
  { name: 'Dorado (±5%)', hex: '#d4af37', tol: '±5%' },
  { name: 'Plateado (±10%)', hex: '#94a3b8', tol: '±10%' },
  { name: 'Café (±1%)', hex: '#78350f', tol: '±1%' },
  { name: 'Rojo (±2%)', hex: '#dc2626', tol: '±2%' }
];

// Definición completa de calculadoras por categoría
const CALCULATORS = [
  // ---------- 1. FUNDAMENTOS ELÉCTRICOS ----------
  {
    id: 'ohm_any',
    cat: 'fundamentos',
    title: 'Ley de Ohm (CC / Carga resistiva)',
    badge: 'CC / Resistivo',
    summary: 'Calcula tensión (V), corriente (I) o resistencia (R) con conversión de unidades.',
    variables: ['V: Tensión o diferencia de potencial (V)', 'I: Intensidad de corriente eléctrica (A)', 'R: Resistencia eléctrica (Ω)'],
    fields: [
      { id: 'solve', label: 'Magnitud a calcular', type: 'select', def: 'I', options: [['I', 'Corriente (I = V / R)'], ['V', 'Tensión (V = I × R)'], ['R', 'Resistencia (R = V / I)']] },
      { id: 'v', label: 'Tensión (V)', type: 'number', def: '12', unitGroup: 'voltage', defUnit: 'V', step: 'any' },
      { id: 'i', label: 'Corriente (I)', type: 'number', def: '0.5', unitGroup: 'current', defUnit: 'A', step: 'any' },
      { id: 'r', label: 'Resistencia (R)', type: 'number', def: '24', unitGroup: 'resistance', defUnit: 'Ω', step: 'any' }
    ],
    example: 'Una fuente de 12 V alimenta una resistencia de 220 Ω en un LED de señalización: I = 12 / 220 ≈ 54.5 mA.',
    explanation: 'En materiales óhmicos la corriente es directamente proporcional a la tensión aplicada e inversamente proporcional a la resistencia.',
    compute(d) {
      const solve = d.solve;
      const V = unitVal(d.v, d.v_u, 'voltage');
      const I = unitVal(d.i, d.i_u, 'current');
      const R = unitVal(d.r, d.r_u, 'resistance');
      if (solve === 'I') {
        if (!Number.isFinite(V) || !Number.isFinite(R)) return { err: 'Ingresa valores numéricos para V y R.' };
        if (R <= 0) return { err: 'La resistencia R debe ser estrictamente mayor que cero (evita división entre cero).' };
        const res = V / R;
        return {
          formula: 'I = V / R',
          sub: `I = ${calcFmt(V)} V / ${calcFmt(R)} Ω`,
          steps: [`1. Convertir unidades al SI: V = ${calcFmt(V)} V, R = ${calcFmt(R)} Ω`, `2. Dividir tensión entre resistencia: ${calcFmt(V)} / ${calcFmt(R)} = ${calcFmt(res)} A`],
          result: `${calcEng(res, 'A')} (${calcFmt(res, 4)} A)`,
          extra: `Potencia disipada equivalente: P = V × I = ${calcEng(V * res, 'W')}`
        };
      }
      if (solve === 'V') {
        if (!Number.isFinite(I) || !Number.isFinite(R) || R < 0) return { err: 'Ingresa valores válidos de I y R (R ≥ 0).' };
        const res = I * R;
        return {
          formula: 'V = I × R',
          sub: `V = ${calcFmt(I)} A × ${calcFmt(R)} Ω`,
          steps: [`1. Unidades en SI: I = ${calcFmt(I)} A, R = ${calcFmt(R)} Ω`, `2. Multiplicar I × R = ${calcFmt(res)} V`],
          result: `${calcEng(res, 'V')} (${calcFmt(res, 4)} V)`,
          extra: `Potencia en la carga: ${calcEng(res * I, 'W')}`
        };
      }
      if (!Number.isFinite(V) || !Number.isFinite(I)) return { err: 'Ingresa valores válidos para V e I.' };
      if (I <= 0) return { err: 'La corriente I debe ser mayor que cero para despejar R = V / I.' };
      if (V < 0) return { err: 'La tensión de prueba debe ser positiva para obtener una resistencia física positiva.' };
      const res = V / I;
      return {
        formula: 'R = V / I',
        sub: `R = ${calcFmt(V)} V / ${calcFmt(I)} A`,
        steps: [`1. Unidades en SI: V = ${calcFmt(V)} V, I = ${calcFmt(I)} A`, `2. Calcular cociente V / I = ${calcFmt(res)} Ω`],
        result: `${calcEng(res, 'Ω')} (${calcFmt(res, 4)} Ω)`
      };
    }
  },
  {
    id: 'power_elec',
    cat: 'fundamentos',
    title: 'Potencia eléctrica (CC y CA resistiva)',
    badge: 'CC / CA fp=1',
    summary: 'Calcula potencia eléctrica a partir de (V, I), (I, R) o (V, R).',
    variables: ['P: Potencia eléctrica (W)', 'V: Tensión (V)', 'I: Corriente (A)', 'R: Resistencia (Ω)'],
    fields: [
      { id: 'mode', label: 'Datos conocidos', type: 'select', def: 'vi', options: [['vi', 'Tensión y Corriente (P = V × I)'], ['ir', 'Corriente y Resistencia (P = I² × R)'], ['vr', 'Tensión y Resistencia (P = V² / R)']] },
      { id: 'v', label: 'Tensión (V)', type: 'number', def: '220', unitGroup: 'voltage', defUnit: 'V', step: 'any' },
      { id: 'i', label: 'Corriente (I)', type: 'number', def: '4.5', unitGroup: 'current', defUnit: 'A', step: 'any' },
      { id: 'r', label: 'Resistencia (R)', type: 'number', def: '48', unitGroup: 'resistance', defUnit: 'Ω', step: 'any' }
    ],
    example: 'Una resistencia calefactora conectada a 220 V que demanda 4.5 A desarrolla P = 220 × 4.5 = 990 W.',
    explanation: 'Para corriente alterna con cargas inductivas (motores, bobinas) debe multiplicarse por el factor de potencia cos φ (ver Electricidad industrial).',
    compute(d) {
      const V = unitVal(d.v, d.v_u, 'voltage');
      const I = unitVal(d.i, d.i_u, 'current');
      const R = unitVal(d.r, d.r_u, 'resistance');
      if (d.mode === 'vi') {
        if (!Number.isFinite(V) || !Number.isFinite(I) || V < 0 || I < 0) return { err: 'Ingresa V e I no negativos.' };
        const P = V * I;
        return {
          formula: 'P = V × I',
          sub: `P = ${calcFmt(V)} V × ${calcFmt(I)} A`,
          steps: [`1. Multiplicar tensión por intensidad: ${calcFmt(V)} × ${calcFmt(I)} = ${calcFmt(P)} W`],
          result: `${calcEng(P, 'W')} (${calcFmt(P / 1000, 4)} kW)`
        };
      }
      if (d.mode === 'ir') {
        if (!Number.isFinite(I) || !Number.isFinite(R) || R < 0) return { err: 'Ingresa I y R válido (R ≥ 0).' };
        const P = I * I * R;
        return {
          formula: 'P = I² × R',
          sub: `P = (${calcFmt(I)} A)² × ${calcFmt(R)} Ω`,
          steps: [`1. Elevar corriente al cuadrado: ${calcFmt(I * I)} A²`, `2. Multiplicar por R: ${calcFmt(P)} W`],
          result: `${calcEng(P, 'W')}`
        };
      }
      if (!Number.isFinite(V) || !Number.isFinite(R) || R <= 0) return { err: 'Ingresa V válido y R > 0.' };
      const P = (V * V) / R;
      return {
        formula: 'P = V² / R',
        sub: `P = (${calcFmt(V)} V)² / ${calcFmt(R)} Ω`,
        steps: [`1. Elevar tensión al cuadrado: ${calcFmt(V * V)} V²`, `2. Dividir entre R: ${calcFmt(P)} W`],
        result: `${calcEng(P, 'W')}`
      };
    }
  },
  {
    id: 'unit_conv',
    cat: 'fundamentos',
    title: 'Conversión de unidades eléctricas',
    badge: 'Prefijos SI',
    summary: 'Convierte magnitudes entre prefijos (mili, micro, unidad base, kilo, mega).',
    variables: ['Valor de entrada en unidad origen', 'Factor decimal del Sistema Internacional'],
    fields: [
      { id: 'kind', label: 'Magnitud', type: 'select', def: 'voltage', options: [['voltage', 'Tensión (V)'], ['current', 'Corriente (A)'], ['resistance', 'Resistencia (Ω)'], ['power', 'Potencia (W / HP)'], ['capacitance', 'Capacitancia (F)']] },
      { id: 'val', label: 'Valor a convertir', type: 'number', def: '2.5', step: 'any' },
      { id: 'from', label: 'Unidad origen', type: 'select', def: 'k', options: [['u', 'Micro (μ / 10⁻⁶)'], ['m', 'Mili (m / 10⁻³)'], ['base', 'Unidad base (×1)'], ['k', 'Kilo (k / 10³)'], ['M', 'Mega (M / 10⁶)']] }
    ],
    example: '2.5 kΩ equivalen a 2500 Ω o 0.0025 MΩ; útil al leer multímetros en distintas escalas.',
    explanation: 'Los múltiplos y submúltiplos permiten expresar desde microamperios en sensores hasta kilovoltios en distribución.',
    compute(d) {
      const val = Number(d.val);
      if (!Number.isFinite(val)) return { err: 'Ingresa un número válido.' };
      const multMap = { u: 1e-6, m: 1e-3, base: 1, k: 1e3, M: 1e6 };
      const symMap = { voltage: 'V', current: 'A', resistance: 'Ω', power: 'W', capacitance: 'F' };
      const sym = symMap[d.kind] || 'u';
      const base = val * (multMap[d.from] || 1);
      const rows = [
        `• Micro (μ${sym}): ${calcFmt(base / 1e-6, 4)}`,
        `• Mili (m${sym}): ${calcFmt(base / 1e-3, 4)}`,
        `• Base (${sym}): ${calcFmt(base, 5)}`,
        `• Kilo (k${sym}): ${calcFmt(base / 1e3, 6)}`,
        `• Mega (M${sym}): ${calcFmt(base / 1e6, 6)}`
      ];
      if (d.kind === 'power') rows.push(`• Caballos de fuerza (HP): ${calcFmt(base / 745.7, 4)} HP`);
      return {
        formula: 'Valor_base = Valor_origen × Factor_SI',
        sub: `Base = ${calcFmt(val)} × ${multMap[d.from]} = ${calcFmt(base, 6)} ${sym}`,
        steps: rows,
        result: `${calcFmt(base, 5)} ${sym}`
      };
    }
  },
  {
    id: 'energy_conv',
    cat: 'fundamentos',
    title: 'Conversión de energía eléctrica y térmica',
    badge: 'J · Wh · kWh · kcal',
    summary: 'Convierte entre Joules, Vatios-hora, Kilovatios-hora y Calorías.',
    variables: ['1 Wh = 3600 J', '1 kWh = 3 600 000 J ≈ 860 kcal'],
    fields: [
      { id: 'val', label: 'Cantidad de energía', type: 'number', def: '2.4', step: 'any' },
      { id: 'unit', label: 'Unidad de entrada', type: 'select', def: 'kWh', options: [['J', 'Joules (J)'], ['kJ', 'Kilojoules (kJ)'], ['Wh', 'Vatios-hora (Wh)'], ['kWh', 'Kilovatios-hora (kWh)'], ['cal', 'Calorías (cal)'], ['kcal', 'Kilocalorías (kcal)']] }
    ],
    example: 'Un calentador de 1.2 kW trabajando 2 horas consume 2.4 kWh = 8 640 kJ = 2065 kcal.',
    explanation: 'La factura eléctrica mide la energía en kWh, mientras la física del efecto Joule emplea Joules (J) o calorías.',
    compute(d) {
      const val = Number(d.val);
      if (!Number.isFinite(val) || val < 0) return { err: 'Ingresa una energía numérica no negativa.' };
      const j = val * (CALC_UNITS.energy[d.unit] || 1);
      return {
        formula: 'E(J) = E(origen) × factor_SI',
        sub: `${calcFmt(val)} ${d.unit} = ${calcFmt(j)} J`,
        steps: [
          `• Joules (J): ${calcFmt(j, 2)} J`,
          `• Kilojoules (kJ): ${calcFmt(j / 1e3, 4)} kJ`,
          `• Vatios-hora (Wh): ${calcFmt(j / 3600, 4)} Wh`,
          `• Kilovatios-hora (kWh): ${calcFmt(j / 3.6e6, 5)} kWh`,
          `• Kilocalorías (kcal): ${calcFmt(j / 4184, 4)} kcal`
        ],
        result: `${calcFmt(j / 3.6e6, 4)} kWh (${calcEng(j, 'J')})`
      };
    }
  },

  // ---------- 2. CIRCUITOS ELÉCTRICOS ----------
  {
    id: 'res_series',
    cat: 'circuitos',
    title: 'Resistencias en serie',
    badge: 'CC / Lineal',
    summary: 'Calcula resistencia equivalente, corriente total y caída de tensión en cada resistencia.',
    variables: ['Req = R1 + R2 + R3 + R4', 'I = V / Req', 'Vn = I × Rn'],
    fields: [
      { id: 'v', label: 'Tensión de fuente (V)', type: 'number', def: '12', unitGroup: 'voltage', defUnit: 'V', step: 'any' },
      { id: 'r1', label: 'R1 (Ω)', type: 'number', def: '100', step: 'any' },
      { id: 'r2', label: 'R2 (Ω)', type: 'number', def: '220', step: 'any' },
      { id: 'r3', label: 'R3 (Ω, 0 si no aplica)', type: 'number', def: '330', step: 'any' },
      { id: 'r4', label: 'R4 (Ω, 0 si no aplica)', type: 'number', def: '0', step: 'any' }
    ],
    example: 'En serie circula exactamente la misma corriente por todos los componentes y las tensiones parciales suman V.',
    explanation: 'Si una resistencia en serie se abre, se interrumpe la corriente en toda la malla.',
    compute(d) {
      const V = unitVal(d.v, d.v_u, 'voltage');
      const rs = [Number(d.r1), Number(d.r2), Number(d.r3), Number(d.r4)].filter((x, idx) => idx < 2 || x > 0);
      if (!Number.isFinite(V) || rs.some(r => !Number.isFinite(r) || r < 0)) return { err: 'Ingresa resistencias válidas (≥ 0) y tensión numérica.' };
      const req = rs.reduce((a, b) => a + b, 0);
      if (req <= 0) return { err: 'La suma de resistencias debe ser mayor que cero.' };
      const i = V / req;
      const drops = rs.map((r, idx) => `V${idx + 1} (${calcFmt(r)} Ω) = ${calcFmt(i * r, 3)} V`);
      return {
        formula: 'Req = Σ Rn ; I = V / Req',
        sub: `Req = ${rs.map(r => calcFmt(r)).join(' + ')} = ${calcFmt(req)} Ω`,
        steps: [`1. Resistencia equivalente: ${calcFmt(req)} Ω`, `2. Corriente única de la malla: I = ${calcFmt(V)} / ${calcFmt(req)} = ${calcEng(i, 'A')}`, `3. Caídas de tensión: ${drops.join(' · ')}`],
        result: `Req = ${calcEng(req, 'Ω')} · I = ${calcEng(i, 'A')}`,
        svg: `<svg viewBox="0 0 320 90" role="img" aria-label="Circuito serie"><line x1="20" y1="45" x2="300" y2="45" stroke="#38e2f7" stroke-width="2.5"/><rect x="55" y="33" width="44" height="24" rx="4" fill="#0f253d" stroke="#f8c94c" stroke-width="2"/><text x="77" y="49" text-anchor="middle" fill="#f8c94c" font-size="11">R1</text><rect x="135" y="33" width="44" height="24" rx="4" fill="#0f253d" stroke="#f8c94c" stroke-width="2"/><text x="157" y="49" text-anchor="middle" fill="#f8c94c" font-size="11">R2</text><rect x="215" y="33" width="44" height="24" rx="4" fill="#0f253d" stroke="#f8c94c" stroke-width="2"/><text x="237" y="49" text-anchor="middle" fill="#f8c94c" font-size="11">R3..</text><text x="160" y="78" text-anchor="middle" fill="#94a3b8" font-size="11">Req = ${calcFmt(req, 2)} Ω · I = ${calcEng(i, 'A')}</text></svg>`
      };
    }
  },
  {
    id: 'res_parallel',
    cat: 'circuitos',
    title: 'Resistencias en paralelo',
    badge: 'CC / Ramas',
    summary: 'Calcula resistencia equivalente (1/Req = Σ 1/Rn) y corriente por cada rama.',
    variables: ['1/Req = 1/R1 + 1/R2 + ...', 'In = V / Rn', 'It = Σ In'],
    fields: [
      { id: 'v', label: 'Tensión común (V)', type: 'number', def: '12', unitGroup: 'voltage', defUnit: 'V', step: 'any' },
      { id: 'r1', label: 'R1 (Ω)', type: 'number', def: '100', step: 'any' },
      { id: 'r2', label: 'R2 (Ω)', type: 'number', def: '100', step: 'any' },
      { id: 'r3', label: 'R3 (Ω, vacío o 0 si no usa)', type: 'number', def: '200', step: 'any' }
    ],
    example: 'Dos resistencias de 100 Ω en paralelo equivalen a 50 Ω y consumen el doble de corriente que una sola.',
    explanation: 'La resistencia equivalente en paralelo siempre es menor que la menor de las resistencias conectadas.',
    compute(d) {
      const V = unitVal(d.v, d.v_u, 'voltage');
      const rs = [Number(d.r1), Number(d.r2), Number(d.r3)].filter((x, idx) => idx < 2 || x > 0);
      if (!Number.isFinite(V) || rs.some(r => !Number.isFinite(r) || r <= 0)) return { err: 'Todas las resistencias activas en paralelo deben ser mayores que cero.' };
      const invSum = rs.reduce((s, r) => s + 1 / r, 0);
      const req = 1 / invSum;
      const it = V / req;
      const branch = rs.map((r, idx) => `I${idx + 1} = ${calcEng(V / r, 'A')}`).join(' · ');
      return {
        formula: '1 / Req = Σ (1 / Rn)',
        sub: `1 / Req = ${rs.map(r => `1/${calcFmt(r)}`).join(' + ')} = ${calcFmt(invSum, 6)} S`,
        steps: [`1. Sumar conductancias (1/R): ${calcFmt(invSum, 6)} S`, `2. Invertir para obtener Req = ${calcFmt(req, 4)} Ω`, `3. Corrientes por rama (${calcFmt(V)} V): ${branch}`],
        result: `Req = ${calcEng(req, 'Ω')} · It = ${calcEng(it, 'A')}`
      };
    }
  },
  {
    id: 'res_mixed',
    cat: 'circuitos',
    title: 'Circuito mixto simple: R1 + (R2 || R3)',
    badge: 'Serie + Paralelo',
    summary: 'Resuelve un circuito mixto reduciendo primero el paralelo R2 || R3 y luego sumando R1 en serie.',
    variables: ['R23 = (R2 × R3)/(R2 + R3)', 'Req = R1 + R23', 'It = V / Req'],
    fields: [
      { id: 'v', label: 'Tensión de fuente (V)', type: 'number', def: '24', step: 'any' },
      { id: 'r1', label: 'R1 en serie (Ω)', type: 'number', def: '40', step: 'any' },
      { id: 'r2', label: 'R2 en paralelo (Ω)', type: 'number', def: '60', step: 'any' },
      { id: 'r3', label: 'R3 en paralelo (Ω)', type: 'number', def: '120', step: 'any' }
    ],
    example: 'Con R1 = 40 Ω, R2 = 60 Ω y R3 = 120 Ω a 24 V: R2||R3 = 40 Ω, Req = 80 Ω, It = 0.3 A.',
    explanation: 'La metodología paso a paso en circuitos mixtos consiste en reducir bloques paralelo o serie simples hacia una única resistencia equivalente.',
    compute(d) {
      const V = Number(d.v), r1 = Number(d.r1), r2 = Number(d.r2), r3 = Number(d.r3);
      if ([V, r1, r2, r3].some(x => !Number.isFinite(x)) || r1 < 0 || r2 <= 0 || r3 <= 0) return { err: 'Ingresa valores numéricos válidos (R1 ≥ 0, R2 > 0, R3 > 0).' };
      const r23 = (r2 * r3) / (r2 + r3);
      const req = r1 + r23;
      const it = V / req;
      const v1 = it * r1;
      const v23 = it * r23;
      const i2 = v23 / r2;
      const i3 = v23 / r3;
      return {
        formula: 'Req = R1 + (R2 × R3)/(R2 + R3)',
        sub: `R23 = (${r2}×${r3})/(${r2}+${r3}) = ${calcFmt(r23, 3)} Ω ; Req = ${r1} + ${calcFmt(r23, 3)}`,
        steps: [
          `1. Reducir paralelo R2 || R3: R23 = ${calcFmt(r23, 4)} Ω`,
          `2. Sumar en serie con R1: Req = ${calcFmt(req, 4)} Ω`,
          `3. Corriente total: It = ${calcFmt(V)} / ${calcFmt(req, 4)} = ${calcEng(it, 'A')}`,
          `4. Tensiones: V1 = ${calcFmt(v1, 3)} V · V_paralelo = ${calcFmt(v23, 3)} V`,
          `5. Ramas paralelas: I2 = ${calcEng(i2, 'A')} · I3 = ${calcEng(i3, 'A')}`
        ],
        result: `Req = ${calcFmt(req, 3)} Ω · It = ${calcEng(it, 'A')}`,
        svg: `<svg viewBox="0 0 340 120" role="img" aria-label="Circuito mixto"><path d="M20 60 H65 M115 60 H155 V35 H185 M155 60 V85 H185 M235 35 H270 V60 M235 85 H270 V60 H320" stroke="#38e2f7" stroke-width="2" fill="none"/><rect x="65" y="48" width="50" height="24" rx="4" fill="#0f253d" stroke="#f8c94c" stroke-width="2"/><text x="90" y="64" text-anchor="middle" fill="#f8c94c" font-size="11">R1=${r1}</text><rect x="185" y="23" width="50" height="24" rx="4" fill="#0f253d" stroke="#52dfb1" stroke-width="2"/><text x="210" y="39" text-anchor="middle" fill="#52dfb1" font-size="11">R2=${r2}</text><rect x="185" y="73" width="50" height="24" rx="4" fill="#0f253d" stroke="#52dfb1" stroke-width="2"/><text x="210" y="89" text-anchor="middle" fill="#52dfb1" font-size="11">R3=${r3}</text></svg>`
      };
    }
  },
  {
    id: 'volt_divider',
    cat: 'circuitos',
    title: 'Divisor de tensión resistivo',
    badge: 'Señal / Referencia',
    summary: 'Calcula la tensión de salida Vout entre dos resistencias en serie.',
    variables: ['Vin: Tensión de entrada (V)', 'R1: Resistencia superior (Ω)', 'R2: Resistencia hacia masa (Ω)'],
    fields: [
      { id: 'vin', label: 'Tensión de entrada (Vin)', type: 'number', def: '12', unitGroup: 'voltage', defUnit: 'V', step: 'any' },
      { id: 'r1', label: 'Resistencia superior R1', type: 'number', def: '10', unitGroup: 'resistance', defUnit: 'kΩ', step: 'any' },
      { id: 'r2', label: 'Resistencia inferior R2', type: 'number', def: '4.7', unitGroup: 'resistance', defUnit: 'kΩ', step: 'any' }
    ],
    example: 'Para adaptar una señal de 12 V a menos de 5 V para una entrada analógica, con R1 = 10 kΩ y R2 = 4.7 kΩ se obtiene ~3.84 V.',
    explanation: 'El divisor de tensión es válido para señales de alta impedancia de carga; no debe usarse para alimentar cargas de potencia.',
    compute(d) {
      const vin = unitVal(d.vin, d.vin_u, 'voltage');
      const r1 = unitVal(d.r1, d.r1_u, 'resistance');
      const r2 = unitVal(d.r2, d.r2_u, 'resistance');
      if (!Number.isFinite(vin) || !Number.isFinite(r1) || !Number.isFinite(r2) || r1 < 0 || r2 < 0 || (r1 + r2) <= 0) {
        return { err: 'Ingresa valores válidos y asegúrate que R1 + R2 > 0.' };
      }
      const vout = vin * (r2 / (r1 + r2));
      const i = vin / (r1 + r2);
      return {
        formula: 'Vout = Vin × [R2 / (R1 + R2)]',
        sub: `Vout = ${calcFmt(vin)} × (${calcFmt(r2)} / ${calcFmt(r1 + r2)})`,
        steps: [`1. Sumar R1 + R2 = ${calcEng(r1 + r2, 'Ω')}`, `2. Relación de división: ${calcFmt(r2 / (r1 + r2), 4)}`, `3. Vout en vacío = ${calcFmt(vout, 4)} V (corriente en vacío ${calcEng(i, 'A')})`],
        result: `${calcFmt(vout, 4)} V`,
        disclaimer: 'Asume carga conectada de muy alta impedancia. Si conectas una carga baja en paralelo con R2, la tensión caerá.'
      };
    }
  },
  {
    id: 'curr_divider',
    cat: 'circuitos',
    title: 'Divisor de corriente (2 ramas)',
    badge: 'Paralelo',
    summary: 'Determina qué fracción de la corriente total circula por R1 y por R2.',
    variables: ['I1 = It × [R2 / (R1 + R2)]', 'I2 = It × [R1 / (R1 + R2)]'],
    fields: [
      { id: 'it', label: 'Corriente total (It)', type: 'number', def: '6', unitGroup: 'current', defUnit: 'A', step: 'any' },
      { id: 'r1', label: 'Rama R1', type: 'number', def: '20', unitGroup: 'resistance', defUnit: 'Ω', step: 'any' },
      { id: 'r2', label: 'Rama R2', type: 'number', def: '40', unitGroup: 'resistance', defUnit: 'Ω', step: 'any' }
    ],
    example: 'La rama de menor resistencia (R1 = 20 Ω) conduce el doble de corriente (4 A) que R2 = 40 Ω (2 A).',
    explanation: 'En un nodo en paralelo la corriente se reparte en proporción inversa a la resistencia de cada rama.',
    compute(d) {
      const it = unitVal(d.it, d.it_u, 'current');
      const r1 = unitVal(d.r1, d.r1_u, 'resistance');
      const r2 = unitVal(d.r2, d.r2_u, 'resistance');
      if (!Number.isFinite(it) || !Number.isFinite(r1) || !Number.isFinite(r2) || r1 <= 0 || r2 <= 0) {
        return { err: 'Ingresa It válido y R1, R2 > 0.' };
      }
      const i1 = it * (r2 / (r1 + r2));
      const i2 = it * (r1 / (r1 + r2));
      return {
        formula: 'I1 = It × R2/(R1+R2) ; I2 = It × R1/(R1+R2)',
        sub: `I1 = ${calcFmt(it)} × ${calcFmt(r2)} / ${calcFmt(r1 + r2)}`,
        steps: [`1. Por R1 circula I1 = ${calcEng(i1, 'A')}`, `2. Por R2 circula I2 = ${calcEng(i2, 'A')}`, `3. Comprobación Kirchhoff: I1 + I2 = ${calcEng(i1 + i2, 'A')}`],
        result: `I1 = ${calcEng(i1, 'A')} · I2 = ${calcEng(i2, 'A')}`
      };
    }
  },

  // ---------- 3. MEDIDAS ELÉCTRICAS ----------
  {
    id: 'meas_error',
    cat: 'medidas',
    title: 'Error absoluto, relativo y porcentual',
    badge: 'Metrología',
    summary: 'Evalúa la exactitud de tus mediciones con multímetro comparando valor medido y real.',
    variables: ['Ea = |Vm − Vr| (Error absoluto)', 'Er = Ea / |Vr| (Error relativo)', 'E% = Er × 100% (Error porcentual)'],
    fields: [
      { id: 'vm', label: 'Valor medido (Vm)', type: 'number', def: '218.5', step: 'any' },
      { id: 'vr', label: 'Valor verdadero / referencia (Vr)', type: 'number', def: '220', step: 'any' },
      { id: 'unit', label: 'Unidad medida (ej. V, A, Ω)', type: 'text', def: 'V' }
    ],
    example: 'Al medir 218.5 V en una red nominal de 220 V: Ea = 1.5 V, Er = 0.00682 y E% = 0.68%.',
    explanation: 'Permite verificar si una lectura con instrumento está dentro de la tolerancia especificada por el fabricante o componente.',
    compute(d) {
      const vm = Number(d.vm), vr = Number(d.vr);
      const u = String(d.unit || '').trim() || 'u';
      if (!Number.isFinite(vm) || !Number.isFinite(vr)) return { err: 'Ingresa valores numéricos para Vm y Vr.' };
      if (vr === 0) return { err: 'El valor de referencia (Vr) no puede ser cero para calcular error relativo y porcentual.' };
      const ea = Math.abs(vm - vr);
      const er = ea / Math.abs(vr);
      const ep = er * 100;
      return {
        formula: 'Ea = |Vm − Vr| ; Er = Ea / |Vr| ; E% = Er × 100%',
        sub: `Ea = |${vm} − ${vr}| = ${calcFmt(ea, 4)} ${u}`,
        steps: [
          `1. Error absoluto (Ea): ${calcFmt(ea, 4)} ${u} (${vm >= vr ? 'por exceso' : 'por defecto'})`,
          `2. Error relativo (Er): ${calcFmt(ea, 4)} / ${calcFmt(Math.abs(vr), 4)} = ${calcFmt(er, 6)}`,
          `3. Error porcentual (E%): ${calcFmt(ep, 3)} %`
        ],
        result: `Ea = ${calcFmt(ea, 3)} ${u} · Er = ${calcFmt(er, 5)} · E% = ${calcFmt(ep, 2)} %`
      };
    }
  },

  // ---------- 4. ELECTRÓNICA ----------
  {
    id: 'res_color',
    cat: 'electronica',
    title: 'Código de colores de resistencias (4 bandas)',
    badge: '4 Bandas',
    summary: 'Decodifica el valor óhmico y tolerancia seleccionando los colores de cada banda.',
    variables: ['Banda 1: 1er dígito', 'Banda 2: 2do dígito', 'Banda 3: Multiplicador ×10ⁿ', 'Banda 4: Tolerancia (%)'],
    fields: [
      { id: 'b1', label: 'Banda 1 (1er dígito)', type: 'select', def: '2', options: COLOR_BAND_DIGITS.slice(1).map(c => [String(c.d), `${c.d} · ${c.name}`]) },
      { id: 'b2', label: 'Banda 2 (2do dígito)', type: 'select', def: '2', options: COLOR_BAND_DIGITS.map(c => [String(c.d), `${c.d} · ${c.name}`]) },
      { id: 'b3', label: 'Banda 3 (Multiplicador)', type: 'select', def: '1', options: COLOR_BAND_DIGITS.filter(c => c.mult !== null).map(c => [String(c.d), `×${c.mult} · ${c.name}`]) },
      { id: 'b4', label: 'Banda 4 (Tolerancia)', type: 'select', def: '0', options: COLOR_BAND_TOL.map((c, idx) => [String(idx), c.name]) }
    ],
    example: 'Rojo – Rojo – Café – Dorado corresponde a 22 × 10 = 220 Ω ±5%, usada para proteger LEDs a 5 V.',
    explanation: 'Identifica el valor nominal sin necesidad de medir con óhmetro y define el rango mínimo y máximo esperado.',
    compute(d) {
      const b1 = COLOR_BAND_DIGITS.find(x => String(x.d) === String(d.b1)) || COLOR_BAND_DIGITS[2];
      const b2 = COLOR_BAND_DIGITS.find(x => String(x.d) === String(d.b2)) || COLOR_BAND_DIGITS[2];
      const b3 = COLOR_BAND_DIGITS.find(x => String(x.d) === String(d.b3)) || COLOR_BAND_DIGITS[1];
      const b4 = COLOR_BAND_TOL[Number(d.b4)] || COLOR_BAND_TOL[0];
      const ohms = (b1.d * 10 + b2.d) * b3.mult;
      return {
        formula: 'R = (D1·10 + D2) × Multiplicador',
        sub: `R = (${b1.d}${b2.d}) × ${b3.mult} = ${calcEng(ohms, 'Ω')} (${b4.tol})`,
        steps: [
          `1. Dígitos iniciales: ${b1.name} (${b1.d}) y ${b2.name} (${b2.d}) → ${b1.d}${b2.d}`,
          `2. Multiplicador ${b3.name}: ×${b3.mult}`,
          `3. Tolerancia ${b4.name}: ${b4.tol}`
        ],
        result: `${calcEng(ohms, 'Ω')} ${b4.tol}`,
        svg: `<svg viewBox="0 0 320 90" role="img" aria-label="Resistencia 4 bandas">
          <line x1="20" y1="45" x2="300" y2="45" stroke="#94a3b8" stroke-width="4"/>
          <rect x="75" y="23" width="170" height="44" rx="14" fill="#e7c28e" stroke="#92632b" stroke-width="2"/>
          <rect x="98" y="23" width="14" height="44" fill="${b1.hex}"/>
          <rect x="128" y="23" width="14" height="44" fill="${b2.hex}"/>
          <rect x="158" y="23" width="14" height="44" fill="${b3.hex}"/>
          <rect x="206" y="23" width="14" height="44" fill="${b4.hex}"/>
          <text x="160" y="83" text-anchor="middle" fill="#f8c94c" font-size="12" font-weight="700">${calcEng(ohms, 'Ω')} ${b4.tol}</text>
        </svg>`
      };
    }
  },
  {
    id: 'led_res',
    cat: 'electronica',
    title: 'Resistencia limitadora para LED',
    badge: 'CC / Electrónica',
    summary: 'Calcula la resistencia en serie necesaria para proteger un diodo LED y su disipación.',
    variables: ['Vcc: Tensión de fuente (V)', 'Vf: Caída directa del LED (≈1.8–3.3 V)', 'If: Corriente deseada del LED (mA)'],
    fields: [
      { id: 'vcc', label: 'Tensión de alimentación (Vcc)', type: 'number', def: '5', unitGroup: 'voltage', defUnit: 'V', step: 'any' },
      { id: 'vf', label: 'Tensión directa del LED (Vf en V)', type: 'number', def: '2.0', step: '0.1' },
      { id: 'ifma', label: 'Corriente del LED (mA)', type: 'number', def: '15', step: '1' }
    ],
    example: 'En Arduino (Vcc = 5 V) con un LED rojo (Vf = 2 V) a 15 mA: R = (5 − 2)/0.015 = 200 Ω → comercial 220 Ω.',
    explanation: 'Limita la corriente para evitar que el LED supere su máximo nominal (típicamente 20 mA en LEDs estándar de 5 mm).',
    compute(d) {
      const vcc = unitVal(d.vcc, d.vcc_u, 'voltage');
      const vf = Number(d.vf), ifma = Number(d.ifma);
      if (!Number.isFinite(vcc) || !Number.isFinite(vf) || !Number.isFinite(ifma)) return { err: 'Ingresa valores numéricos válidos.' };
      if (vf <= 0 || ifma <= 0) return { err: 'Vf e If deben ser mayores que cero.' };
      if (vcc <= vf) return { err: 'La tensión de fuente (Vcc) debe ser mayor que la caída del LED (Vf) para que conduzca.' };
      const ifA = ifma / 1000;
      const R = (vcc - vf) / ifA;
      const P = (vcc - vf) * ifA;
      return {
        formula: 'R = (Vcc − Vf) / If ; P = (Vcc − Vf) × If',
        sub: `R = (${calcFmt(vcc)} − ${vf}) / ${calcFmt(ifA, 4)} = ${calcFmt(R, 2)} Ω`,
        steps: [`1. Tensión sobre la resistencia: ${calcFmt(vcc - vf, 2)} V`, `2. Corriente en amperios: ${calcFmt(ifA, 4)} A`, `3. Valor calculado: ${calcFmt(R, 1)} Ω · Potencia en R: ${calcEng(P, 'W')} (usar resistor ≥ 1/4 W si P < 0.15 W)`],
        result: `R = ${calcFmt(R, 1)} Ω (P = ${calcEng(P, 'W')})`
      };
    }
  },
  {
    id: 'cap_series_parallel',
    cat: 'electronica',
    title: 'Capacitores en serie y paralelo',
    badge: 'Almacenamiento',
    summary: 'Calcula la capacitancia equivalente (a la inversa de las resistencias).',
    variables: ['Paralelo: Ceq = C1 + C2 + C3', 'Serie: 1/Ceq = 1/C1 + 1/C2 + 1/C3'],
    fields: [
      { id: 'conn', label: 'Conexión', type: 'select', def: 'parallel', options: [['parallel', 'En Paralelo (se suman)'], ['series', 'En Serie (inversa de suma de inversos)']] },
      { id: 'c1', label: 'Capacitor C1', type: 'number', def: '100', unitGroup: 'capacitance', defUnit: 'µF', step: 'any' },
      { id: 'c2', label: 'Capacitor C2', type: 'number', def: '220', unitGroup: 'capacitance', defUnit: 'µF', step: 'any' },
      { id: 'c3', label: 'Capacitor C3 (0 si no aplica)', type: 'number', def: '0', unitGroup: 'capacitance', defUnit: 'µF', step: 'any' }
    ],
    example: 'Dos capacitores de 100 µF en paralelo dan 200 µF; en serie dan 50 µF.',
    explanation: 'Aumentar capacitancia en paralelo incrementa el almacenamiento de carga; en serie reduce capacitancia pero reparte tensión.',
    compute(d) {
      const cs = [
        unitVal(d.c1, d.c1_u, 'capacitance'),
        unitVal(d.c2, d.c2_u, 'capacitance'),
        unitVal(d.c3, d.c3_u, 'capacitance')
      ].filter((x, idx) => idx < 2 || x > 0);
      if (cs.some(c => !Number.isFinite(c) || c <= 0)) return { err: 'Ingresa capacitancias válidas mayores que cero.' };
      const ceq = d.conn === 'parallel'
        ? cs.reduce((a, b) => a + b, 0)
        : 1 / cs.reduce((a, b) => a + 1 / b, 0);
      return {
        formula: d.conn === 'parallel' ? 'Ceq = C1 + C2 + ...' : '1 / Ceq = Σ (1 / Cn)',
        sub: `Ceq = ${calcEng(ceq, 'F')}`,
        steps: [`1. Capacitores en Faradios: ${cs.map(c => calcEng(c, 'F')).join(', ')}`, `2. Resultado equivalente: ${calcEng(ceq, 'F')}`],
        result: `${calcEng(ceq, 'F')}`
      };
    }
  },
  {
    id: 'freq_period',
    cat: 'electronica',
    title: 'Frecuencia y periodo de onda CA / PWM',
    badge: 'CA / Señales',
    summary: 'Relaciona frecuencia (Hz) y periodo (s) en redes de 50/60 Hz o señales electrónicas.',
    variables: ['f = 1 / T (Hz)', 'T = 1 / f (s)'],
    fields: [
      { id: 'solve', label: 'Calcular', type: 'select', def: 'T', options: [['T', 'Periodo a partir de frecuencia (T = 1 / f)'], ['f', 'Frecuencia a partir de periodo (f = 1 / T)']] },
      { id: 'freq', label: 'Frecuencia (f)', type: 'number', def: '50', unitGroup: 'frequency', defUnit: 'Hz', step: 'any' },
      { id: 'per', label: 'Periodo (T)', type: 'number', def: '20', unitGroup: 'time', defUnit: 'ms', step: 'any' }
    ],
    example: 'La red eléctrica de 50 Hz completa un ciclo cada T = 1 / 50 = 20 ms.',
    explanation: 'El periodo es el tiempo que tarda un ciclo completo; la frecuencia indica cuántos ciclos ocurren en un segundo.',
    compute(d) {
      if (d.solve === 'T') {
        const f = unitVal(d.freq, d.freq_u, 'frequency');
        if (!Number.isFinite(f) || f <= 0) return { err: 'La frecuencia f debe ser mayor que cero.' };
        const T = 1 / f;
        return {
          formula: 'T = 1 / f',
          sub: `T = 1 / ${calcFmt(f)} Hz = ${calcEng(T, 's')}`,
          steps: [`1. f = ${calcEng(f, 'Hz')}`, `2. T = 1 / ${calcFmt(f)} = ${calcEng(T, 's')}`],
          result: `${calcEng(T, 's')}`
        };
      }
      const T = unitVal(d.per, d.per_u, 'time');
      if (!Number.isFinite(T) || T <= 0) return { err: 'El periodo T debe ser mayor que cero.' };
      const f = 1 / T;
      return {
        formula: 'f = 1 / T',
        sub: `f = 1 / ${calcFmt(T)} s = ${calcEng(f, 'Hz')}`,
        steps: [`1. T = ${calcEng(T, 's')}`, `2. f = 1 / ${calcFmt(T)} = ${calcEng(f, 'Hz')}`],
        result: `${calcEng(f, 'Hz')}`
      };
    }
  },
  {
    id: 'reactance',
    cat: 'electronica',
    title: 'Reactancia inductiva y capacitiva',
    badge: 'CA Reactiva',
    summary: 'Calcula XL, XC y frecuencia de resonancia en corriente alterna.',
    variables: ['XL = 2 × π × f × L', 'XC = 1 / (2 × π × f × C)', 'f0 = 1 / (2π√LC)'],
    fields: [
      { id: 'f', label: 'Frecuencia (f)', type: 'number', def: '50', unitGroup: 'frequency', defUnit: 'Hz', step: 'any' },
      { id: 'L', label: 'Inductancia (L)', type: 'number', def: '100', unitGroup: 'inductance', defUnit: 'mH', step: 'any' },
      { id: 'C', label: 'Capacitancia (C)', type: 'number', def: '47', unitGroup: 'capacitance', defUnit: 'µF', step: 'any' }
    ],
    example: 'A 50 Hz, un capacitor de 47 µF presenta XC ≈ 67.7 Ω.',
    explanation: 'La reactancia inductiva crece con la frecuencia, mientras la capacitiva disminuye al aumentar la frecuencia.',
    compute(d) {
      const f = unitVal(d.f, d.f_u, 'frequency');
      const L = unitVal(d.L, d.L_u, 'inductance');
      const C = unitVal(d.C, d.C_u, 'capacitance');
      if (!Number.isFinite(f) || !Number.isFinite(L) || !Number.isFinite(C) || f <= 0 || L <= 0 || C <= 0) {
        return { err: 'f, L y C deben ser positivos y mayores que cero.' };
      }
      const XL = 2 * Math.PI * f * L;
      const XC = 1 / (2 * Math.PI * f * C);
      const f0 = 1 / (2 * Math.PI * Math.sqrt(L * C));
      return {
        formula: 'XL = 2πfL ; XC = 1 / (2πfC)',
        sub: `XL = 2π(${f})(${L}) ; XC = 1 / (2π(${f})(${C}))`,
        steps: [
          `1. XL = ${calcEng(XL, 'Ω')}`,
          `2. XC = ${calcEng(XC, 'Ω')}`,
          `3. Frecuencia de resonancia LC: f0 = ${calcEng(f0, 'Hz')}`
        ],
        result: `XL = ${calcEng(XL, 'Ω')} · XC = ${calcEng(XC, 'Ω')}`
      };
    }
  },

  // ---------- 5. EFECTO JOULE ----------
  {
    id: 'joule_thermal',
    cat: 'joule',
    title: 'Energía y potencia térmica (Efecto Joule)',
    badge: 'Térmico / Q = I²Rt',
    summary: 'Calcula la potencia térmica y la energía calorífica disipada por una resistencia.',
    variables: ['P = I² × R (W)', 'Q = I² × R × t (J)', '1 cal = 4.184 J'],
    fields: [
      { id: 'i', label: 'Corriente (I)', type: 'number', def: '2.5', unitGroup: 'current', defUnit: 'A', step: 'any' },
      { id: 'r', label: 'Resistencia (R)', type: 'number', def: '20', unitGroup: 'resistance', defUnit: 'Ω', step: 'any' },
      { id: 't', label: 'Tiempo de funcionamiento (t)', type: 'number', def: '60', unitGroup: 'time', defUnit: 's', step: 'any' }
    ],
    example: 'Una corriente de 2.5 A en 20 Ω durante 60 s disipa P = 125 W y Q = 7500 J (1.79 kcal).',
    explanation: 'Al duplicarse la corriente, el calor generado se cuadruplica; explica tanto estufas útiles como incendios por cables sobrecargados.',
    compute(d) {
      const I = unitVal(d.i, d.i_u, 'current');
      const R = unitVal(d.r, d.r_u, 'resistance');
      const t = unitVal(d.t, d.t_u, 'time');
      if (!Number.isFinite(I) || !Number.isFinite(R) || !Number.isFinite(t) || R < 0 || t < 0) {
        return { err: 'Ingresa I numérico, R ≥ 0 y tiempo t ≥ 0.' };
      }
      const P = I * I * R;
      const Q = P * t;
      return {
        formula: 'P = I² × R ; Q = I² × R × t',
        sub: `P = (${calcFmt(I)})² × ${calcFmt(R)} = ${calcFmt(P, 3)} W ; Q = ${calcFmt(P, 3)} × ${calcFmt(t)} s`,
        steps: [`1. Potencia térmica: P = ${calcEng(P, 'W')}`, `2. Energía disipada: Q = ${calcEng(Q, 'J')} (${calcFmt(Q / 4184, 3)} kcal · ${calcFmt(Q / 3600, 4)} Wh)`],
        result: `Q = ${calcEng(Q, 'J')} · P = ${calcEng(P, 'W')}`
      };
    }
  },
  {
    id: 'joule_time',
    cat: 'joule',
    title: 'Tiempo de funcionamiento térmico',
    badge: 'Térmico / t',
    summary: 'Determina cuánto tiempo tarda un calefactor en disipar o entregar una energía térmica Q.',
    variables: ['t = Q / P = Q / (I² × R)'],
    fields: [
      { id: 'q', label: 'Energía térmica requerida (Q)', type: 'number', def: '150', unitGroup: 'energy', defUnit: 'kJ', step: 'any' },
      { id: 'p', label: 'Potencia térmica (P)', type: 'number', def: '1000', unitGroup: 'power', defUnit: 'W', step: 'any' }
    ],
    example: 'Para entregar 150 kJ con una resistencia de 1000 W se requieren t = 150 000 / 1000 = 150 s (2.5 min).',
    explanation: 'Permite estimar tiempos de calentamiento o ciclos de operación de resistencias calefactoras.',
    compute(d) {
      const Q = unitVal(d.q, d.q_u, 'energy');
      const P = unitVal(d.p, d.p_u, 'power');
      if (!Number.isFinite(Q) || !Number.isFinite(P) || Q < 0 || P <= 0) return { err: 'La energía Q debe ser ≥ 0 y la potencia P > 0.' };
      const t = Q / P;
      return {
        formula: 't = Q / P',
        sub: `t = ${calcFmt(Q)} J / ${calcFmt(P)} W = ${calcFmt(t, 2)} s`,
        steps: [`1. Energía en Joules: ${calcFmt(Q)} J`, `2. Tiempo en segundos: ${calcFmt(t, 2)} s (${calcFmt(t / 60, 2)} min · ${calcFmt(t / 3600, 3)} h)`],
        result: `${calcFmt(t, 2)} s (${calcFmt(t / 60, 2)} min)`
      };
    }
  },

  // ---------- 6. ILUMINACIÓN ----------
  {
    id: 'illum_flux',
    cat: 'iluminacion',
    title: 'Flujo luminoso e iluminancia',
    badge: 'Lumen / Lux',
    summary: 'Calcula el nivel de iluminación en lux (lm/m²) o el flujo requerido para un ambiente.',
    variables: ['E: Iluminancia en lux (lm/m²)', 'Φ: Flujo luminoso en lúmenes (lm)', 'A: Superficie del ambiente (m²)'],
    fields: [
      { id: 'solve', label: 'Incógnita', type: 'select', def: 'E', options: [['E', 'Calcular Iluminancia E = Φ / A (lux)'], ['F', 'Calcular Flujo necesario Φ = E × A (lm)']] },
      { id: 'flux', label: 'Flujo luminoso Φ (lm)', type: 'number', def: '3600', step: 'any' },
      { id: 'lux', label: 'Iluminancia E (lux)', type: 'number', def: '300', step: 'any' },
      { id: 'area', label: 'Área del ambiente A (m²)', type: 'number', def: '12', step: 'any' }
    ],
    example: 'Un aula o taller de 12 m² con 3600 lm totales alcanza un nivel teórico medio de 300 lux.',
    explanation: 'El lumen mide la luz total emitida; el lux mide la densidad de luz que llega por metro cuadrado.',
    compute(d) {
      const A = Number(d.area), F = Number(d.flux), E = Number(d.lux);
      if (!Number.isFinite(A) || A <= 0) return { err: 'El área A debe ser mayor que cero.' };
      if (d.solve === 'E') {
        if (!Number.isFinite(F) || F < 0) return { err: 'Ingresa un flujo luminoso válido (≥ 0).' };
        const res = F / A;
        return {
          formula: 'E = Φ / A',
          sub: `E = ${F} lm / ${A} m² = ${calcFmt(res, 1)} lux`,
          steps: [`1. Dividir flujo total entre superficie: ${calcFmt(res, 2)} lm/m² (lux)`],
          result: `${calcFmt(res, 1)} lux`
        };
      }
      if (!Number.isFinite(E) || E < 0) return { err: 'Ingresa una iluminancia válida.' };
      const res = E * A;
      return {
        formula: 'Φ = E × A',
        sub: `Φ = ${E} lux × ${A} m² = ${calcFmt(res, 0)} lm`,
        steps: [`1. Flujo útil mínimo requerido sobre el plano: ${calcFmt(res, 0)} lm`],
        result: `${calcFmt(res, 0)} lm`
      };
    }
  },
  {
    id: 'illum_qty',
    cat: 'iluminacion',
    title: 'Estimación de cantidad de luminarias (método lúmenes)',
    badge: 'Orientativo',
    summary: 'Estima cuántas luminarias requiere un ambiente considerando utilización y mantenimiento.',
    variables: ['N = (E × A) / (Φ_lum × CU × FM)', 'CU: Factor de utilización (0.4–0.8)', 'FM: Factor de mantenimiento (0.7–0.9)'],
    fields: [
      { id: 'lux', label: 'Iluminancia objetivo (lux)', type: 'number', def: '300', step: '10' },
      { id: 'area', label: 'Área del ambiente (m²)', type: 'number', def: '24', step: 'any' },
      { id: 'lum', label: 'Flujo por luminaria (lm)', type: 'number', def: '1600', step: '50' },
      { id: 'cu', label: 'Factor de utilización (CU)', type: 'number', def: '0.65', step: '0.05' },
      { id: 'fm', label: 'Factor de mantenimiento (FM)', type: 'number', def: '0.8', step: '0.05' }
    ],
    example: 'Un ambiente de 24 m² a 300 lux con luminarias LED de 1600 lm (CU=0.65, FM=0.8) requiere ≈ 9 luminarias.',
    explanation: 'Permite aproximar la cantidad de puntos de luz antes de distribuirlos simétricamente.',
    compute(d) {
      const lux = Number(d.lux), area = Number(d.area), lum = Number(d.lum), cu = Number(d.cu), fm = Number(d.fm);
      if ([lux, area, lum, cu, fm].some(x => !Number.isFinite(x) || x <= 0)) return { err: 'Todos los parámetros deben ser mayores que cero.' };
      if (cu > 1 || fm > 1) return { err: 'Los factores CU y FM deben encontrarse entre 0 y 1.' };
      const exact = (lux * area) / (lum * cu * fm);
      const rounded = Math.ceil(exact);
      return {
        formula: 'N = (E × A) / (Φ_lum × CU × FM)',
        sub: `N = (${lux} × ${area}) / (${lum} × ${cu} × ${fm}) = ${calcFmt(exact, 2)}`,
        steps: [`1. Flujo bruto necesario: ${calcFmt((lux * area) / (cu * fm), 0)} lm`, `2. Número exacto: ${calcFmt(exact, 2)} → redondeo práctico: ${rounded} luminarias`],
        result: `${rounded} luminarias (${calcFmt(exact, 2)})`,
        disclaimer: 'Estimación didáctica por método de lúmenes; un proyecto luminotécnico certificado requiere índice de local (K), curvas fotométricas y altura de montaje.'
      };
    }
  },
  {
    id: 'illum_efficacy',
    cat: 'iluminacion',
    title: 'Eficacia luminosa de lámparas',
    badge: 'lm/W',
    summary: 'Determina cuántos lúmenes produce una luminaria por cada Watt eléctrico consumido.',
    variables: ['η_lum = Φ / P (lm/W)'],
    fields: [
      { id: 'flux', label: 'Flujo luminoso (lm)', type: 'number', def: '1050', step: '10' },
      { id: 'pwr', label: 'Potencia eléctrica (W)', type: 'number', def: '10', step: '0.5' }
    ],
    example: 'Un foco LED de 10 W y 1050 lm logra 105 lm/W, frente a ~14 lm/W de uno incandescente.',
    explanation: 'Cuanto mayor sea la eficacia luminosa (lm/W), menor potencia eléctrica se requiere para la misma luz.',
    compute(d) {
      const f = Number(d.flux), p = Number(d.pwr);
      if (!Number.isFinite(f) || !Number.isFinite(p) || f < 0 || p <= 0) return { err: 'El flujo debe ser ≥ 0 y la potencia > 0.' };
      const eff = f / p;
      return {
        formula: 'η = Φ / P',
        sub: `η = ${f} lm / ${p} W = ${calcFmt(eff, 1)} lm/W`,
        steps: [`1. Rendimiento luminoso: ${calcFmt(eff, 2)} lúmenes por Watt`],
        result: `${calcFmt(eff, 1)} lm/W`
      };
    }
  },
  {
    id: 'illum_compare',
    cat: 'iluminacion',
    title: 'Comparación entre tecnologías de iluminación',
    badge: 'LED vs CFL vs Inc.',
    summary: 'Compara consumo mensual y anual en kWh de tecnologías con flujo luminoso equivalente (~800 lm).',
    variables: ['E = (N × P × h × días) / 1000 (kWh)'],
    fields: [
      { id: 'qty', label: 'Cantidad de lámparas', type: 'number', def: '8', step: '1' },
      { id: 'hours', label: 'Horas de encendido diario', type: 'number', def: '5', step: '0.5' },
      { id: 'days', label: 'Días por mes', type: 'number', def: '30', step: '1' },
      { id: 'p_led', label: 'Potencia LED (W)', type: 'number', def: '9', step: '1' },
      { id: 'p_cfl', label: 'Potencia Fluorescente/CFL (W)', type: 'number', def: '18', step: '1' },
      { id: 'p_inc', label: 'Potencia Incandescente (W)', type: 'number', def: '60', step: '1' }
    ],
    example: '8 puntos de luz 5 h/día consumen en 30 días: LED 10.8 kWh, CFL 21.6 kWh, Incandescente 72 kWh.',
    explanation: 'Permite sustentar técnicamente el recambio a tecnología LED manteniendo el flujo luminoso.',
    compute(d) {
      const q = Number(d.qty), h = Number(d.hours), days = Number(d.days);
      const pL = Number(d.p_led), pC = Number(d.p_cfl), pI = Number(d.p_inc);
      if ([q, h, days, pL, pC, pI].some(x => !Number.isFinite(x) || x <= 0) || h > 24 || days > 31) {
        return { err: 'Ingresa cantidades positivas coherentes (horas ≤ 24, días ≤ 31).' };
      }
      const kwh = (w) => (q * w * h * days) / 1000;
      const eL = kwh(pL), eC = kwh(pC), eI = kwh(pI);
      const maxE = Math.max(eL, eC, eI, 1);
      return {
        formula: 'Energía (kWh/mes) = (N × P(W) × h × días) / 1000',
        sub: `LED: ${calcFmt(eL, 2)} kWh · CFL: ${calcFmt(eC, 2)} kWh · Incandescente: ${calcFmt(eI, 2)} kWh`,
        steps: [
          `1. Consumo mensual LED: ${calcFmt(eL, 2)} kWh/mes (${calcFmt(eL * 12, 1)} kWh/año)`,
          `2. Ahorro LED frente a Incandescente: ${calcFmt(eI - eL, 2)} kWh/mes (${calcFmt(((eI - eL) / eI) * 100, 1)}% menos)`,
          `3. Ahorro LED frente a CFL: ${calcFmt(eC - eL, 2)} kWh/mes`
        ],
        result: `LED ${calcFmt(eL, 2)} kWh/mes (ahorra ${calcFmt(eI - eL, 2)} kWh vs Inc.)`,
        svg: `<svg viewBox="0 0 320 100" role="img" aria-label="Comparación kWh mensual">
          <text x="8" y="24" fill="#52dfb1" font-size="11" font-weight="700">LED (${calcFmt(eL, 1)} kWh)</text>
          <rect x="130" y="13" width="${Math.max(6, (eL / maxE) * 175)}" height="14" rx="4" fill="#52dfb1"/>
          <text x="8" y="54" fill="#f8c94c" font-size="11" font-weight="700">CFL (${calcFmt(eC, 1)} kWh)</text>
          <rect x="130" y="43" width="${Math.max(6, (eC / maxE) * 175)}" height="14" rx="4" fill="#f8c94c"/>
          <text x="8" y="84" fill="#ff7d8d" font-size="11" font-weight="700">Inc. (${calcFmt(eI, 1)} kWh)</text>
          <rect x="130" y="73" width="${Math.max(6, (eI / maxE) * 175)}" height="14" rx="4" fill="#ff7d8d"/>
        </svg>`
      };
    }
  },

  // ---------- 7. INSTALACIONES ELÉCTRICAS ----------
  {
    id: 'inst_load_curr',
    cat: 'instalaciones',
    title: 'Corriente de carga (CC, 1φ y 3φ)',
    badge: 'CC / 1φ / 3φ',
    summary: 'Calcula la intensidad nominal de una carga diferenciando CC, CA monofásica y trifásica.',
    variables: ['CC: I = P / V', 'CA 1φ: I = P / (V × cos φ)', 'CA 3φ: I = P / (√3 × VL × cos φ)'],
    fields: [
      { id: 'sys', label: 'Tipo de sistema eléctrico', type: 'select', def: 'ac1', options: [['dc', 'Corriente Continua (CC)'], ['ac1', 'Corriente Alterna Monofásica (1φ)'], ['ac3', 'Corriente Alterna Trifásica (3φ)']] },
      { id: 'p', label: 'Potencia activa de la carga (P)', type: 'number', def: '2200', unitGroup: 'power', defUnit: 'W', step: 'any' },
      { id: 'v', label: 'Tensión nominal (V / VL)', type: 'number', def: '220', unitGroup: 'voltage', defUnit: 'V', step: 'any' },
      { id: 'fp', label: 'Factor de potencia (cos φ, solo CA)', type: 'number', def: '0.9', step: '0.05' }
    ],
    example: 'Una ducha de 4400 W en 220 V monofásico resistivo (fp=1) demanda 20 A.',
    explanation: 'Conocer la corriente real de carga es el primer paso para estimar secciones y protecciones.',
    compute(d) {
      const P = unitVal(d.p, d.p_u, 'power');
      const V = unitVal(d.v, d.v_u, 'voltage');
      const fp = d.sys === 'dc' ? 1 : Number(d.fp);
      if (!Number.isFinite(P) || !Number.isFinite(V) || P < 0 || V <= 0) return { err: 'Potencia debe ser ≥ 0 y Tensión > 0.' };
      if (d.sys !== 'dc' && (!Number.isFinite(fp) || fp <= 0 || fp > 1)) return { err: 'El factor de potencia cos φ debe estar entre 0.01 y 1.00.' };
      const k = d.sys === 'ac3' ? Math.sqrt(3) : 1;
      const I = P / (k * V * fp);
      const formula = d.sys === 'dc' ? 'I = P / V (CC)' : d.sys === 'ac1' ? 'I = P / (V × cos φ) (1φ)' : 'I = P / (√3 × VL × cos φ) (3φ)';
      return {
        formula,
        sub: `I = ${calcFmt(P)} / (${d.sys === 'ac3' ? '1.732 × ' : ''}${calcFmt(V)}${d.sys === 'dc' ? '' : ` × ${fp}`})`,
        steps: [`1. Sistema: ${d.sys.toUpperCase()}`, `2. Corriente de línea estimada: ${calcFmt(I, 3)} A`],
        result: `${calcFmt(I, 2)} A`
      };
    }
  },
  {
    id: 'inst_vdrop',
    cat: 'instalaciones',
    title: 'Caída de tensión en conductores (ΔV)',
    badge: 'CC / 1φ / 3φ',
    summary: 'Calcula la caída de tensión en voltios y porcentaje según material, longitud y sección.',
    variables: ['ρ_Cu ≈ 0.0175 Ω·mm²/m · ρ_Al ≈ 0.0282 Ω·mm²/m', 'CC/1φ ida y vuelta: K=2 · CA 3φ: K=√3'],
    fields: [
      { id: 'sys', label: 'Sistema', type: 'select', def: 'ac1', options: [['dc', 'CC (Ida y retorno, K=2)'], ['ac1', 'CA Monofásica (K=2, cos φ)'], ['ac3', 'CA Trifásica (K=√3, cos φ)']] },
      { id: 'mat', label: 'Material conductor', type: 'select', def: 'cu', options: [['cu', 'Cobre (ρ ≈ 0.0175 Ω·mm²/m)'], ['al', 'Aluminio (ρ ≈ 0.0282 Ω·mm²/m)']] },
      { id: 'v', label: 'Tensión nominal (V)', type: 'number', def: '220', step: '1' },
      { id: 'i', label: 'Corriente de carga (A)', type: 'number', def: '16', step: 'any' },
      { id: 'len', label: 'Longitud del tramo (m)', type: 'number', def: '30', step: 'any' },
      { id: 'sec', label: 'Sección del conductor (mm²)', type: 'number', def: '2.5', step: 'any' },
      { id: 'fp', label: 'Factor de potencia (cos φ)', type: 'number', def: '0.9', step: '0.05' }
    ],
    example: 'Un circuito 1φ de cobre de 2.5 mm² con 16 A a 30 m sufre ΔV ≈ 6.05 V (2.75% de 220 V).',
    explanation: 'Una caída excesiva provoca bajo rendimiento en motores, parpadeo en luminarias y pérdida de energía.',
    compute(d) {
      const V = Number(d.v), I = Number(d.i), L = Number(d.len), S = Number(d.sec), fp = d.sys === 'dc' ? 1 : Number(d.fp);
      if ([V, I, L, S].some(x => !Number.isFinite(x) || x <= 0) || fp <= 0 || fp > 1) return { err: 'Verifica V, I, longitud, sección > 0 y cos φ ∈ (0, 1].' };
      const rho = d.mat === 'cu' ? 0.0175 : 0.0282;
      const k = d.sys === 'ac3' ? Math.sqrt(3) : 2;
      const dv = (k * rho * L * I * fp) / S;
      const pct = (dv / V) * 100;
      return {
        formula: d.sys === 'ac3' ? 'ΔV = (√3 × ρ × L × I × cos φ) / S' : 'ΔV = (2 × ρ × L × I × cos φ) / S',
        sub: `ΔV = (${calcFmt(k, 3)} × ${rho} × ${L} × ${I} × ${fp}) / ${S}`,
        steps: [`1. Resistividad considerada: ${rho} Ω·mm²/m`, `2. Caída de tensión: ${calcFmt(dv, 2)} V (${calcFmt(pct, 2)} % de ${V} V)`, `3. Tensión estimada al final de línea: ${calcFmt(V - dv, 2)} V`],
        result: `ΔV = ${calcFmt(dv, 2)} V (${calcFmt(pct, 2)} %)`,
        disclaimer: 'Fórmula orientativa resistiva sin reactancia inductiva de cable. Verificar siempre límites normativos NB 777 (p. ej. 3% iluminación / 5% fuerza).'
      };
    }
  },
  {
    id: 'inst_conductor',
    cat: 'instalaciones',
    title: 'Estimación orientativa de sección de conductores',
    badge: 'Solo didáctico',
    summary: 'Orienta sobre la sección mínima por caída de tensión y capacidad térmica referencial.',
    variables: ['S_caída = (K × ρ × L × I × cos φ) / ΔV_adm', 'Comparación con secciones comerciales mm²'],
    fields: [
      { id: 'sys', label: 'Sistema', type: 'select', def: 'ac1', options: [['ac1', 'Monofásico 220 V'], ['ac3', 'Trifásico 380 V']] },
      { id: 'i', label: 'Corriente calculada (A)', type: 'number', def: '18', step: 'any' },
      { id: 'len', label: 'Longitud del tramo (m)', type: 'number', def: '35', step: 'any' },
      { id: 'maxPct', label: 'Caída máxima admisible (%)', type: 'number', def: '3', step: '0.5' }
    ],
    example: 'Para 18 A en 35 m (1φ 220 V, ≤3%): por caída se requiere ≥ 3.35 mm² → referencia didáctica 4 mm².',
    explanation: 'Ilustra cómo interactúan el criterio térmico (corriente) y el criterio de caída de tensión.',
    compute(d) {
      const I = Number(d.i), L = Number(d.len), pct = Number(d.maxPct);
      if (!Number.isFinite(I) || !Number.isFinite(L) || !Number.isFinite(pct) || I <= 0 || L <= 0 || pct <= 0 || pct > 15) {
        return { err: 'Ingresa corriente, longitud > 0 y caída admisible entre 0.5% y 15%.' };
      }
      const V = d.sys === 'ac3' ? 380 : 220;
      const k = d.sys === 'ac3' ? Math.sqrt(3) : 2;
      const dvAdm = V * (pct / 100);
      const sDrop = (k * 0.0175 * L * I * 0.9) / dvAdm;
      const table = [[1.5, 13], [2.5, 18], [4, 25], [6, 32], [10, 44], [16, 60], [25, 80]];
      const picked = table.find(([s, maxA]) => s >= sDrop && maxA >= I) || table[table.length - 1];
      return {
        formula: 'S_min = (K × ρ × L × I × cos φ) / ΔV_adm',
        sub: `ΔV_adm = ${calcFmt(dvAdm, 2)} V → S_caída = ${calcFmt(sDrop, 2)} mm²`,
        steps: [
          `1. Por caída de tensión (≤${pct}%): mínimo ${calcFmt(sDrop, 2)} mm²`,
          `2. Referencia térmica orientativa en aire/ducto estándar para ${I} A`,
          `3. Sección comercial orientativa sugerida (Cu): ${picked[0]} mm²`
        ],
        result: `Referencia orientativa: ${picked[0]} mm² Cu`,
        disclaimer: 'ESTIMACIÓN DIDÁCTICA NO CERTIFICADA. El diseño real de conductores exige aplicar factores de corrección por temperatura, agrupamiento, método de canalización, cortocircuito y norma NB 777.'
      };
    }
  },
  {
    id: 'inst_power',
    cat: 'instalaciones',
    title: 'Estimación de potencia instalada y demandada',
    badge: 'Tablero / NB 777',
    summary: 'Suma potencias de iluminación, tomas y cargas especiales aplicando simultaneidad orientativa.',
    variables: ['P_inst = P_ilum + P_tomas + P_esp', 'P_dem ≈ P_inst × Fs'],
    fields: [
      { id: 'pilum', label: 'Circuito Iluminación (W)', type: 'number', def: '1200', step: '50' },
      { id: 'ptomas', label: 'Circuito Tomacorrientes (W)', type: 'number', def: '3500', step: '100' },
      { id: 'pesp', label: 'Cargas especiales / Ducha / Cocina (W)', type: 'number', def: '4400', step: '100' },
      { id: 'fs', label: 'Factor de simultaneidad orientativo (0.4–1)', type: 'number', def: '0.75', step: '0.05' }
    ],
    example: 'Una vivienda con 9.1 kW instalados y simultaneidad 0.75 presenta una demanda aproximada de 6.83 kW.',
    explanation: 'No todos los artefactos de una vivienda operan al mismo tiempo al 100%, por lo que se distingue potencia instalada de demandada.',
    compute(d) {
      const a = Number(d.pilum), b = Number(d.ptomas), c = Number(d.pesp), fs = Number(d.fs);
      if ([a, b, c].some(x => !Number.isFinite(x) || x < 0) || !Number.isFinite(fs) || fs <= 0 || fs > 1) {
        return { err: 'Ingresa potencias ≥ 0 y factor de simultaneidad entre 0.1 y 1.0.' };
      }
      const pInst = a + b + c;
      const pDem = pInst * fs;
      return {
        formula: 'P_inst = Σ P_circuitos ; P_dem = P_inst × Fs',
        sub: `P_inst = ${pInst} W ; P_dem = ${pInst} × ${fs} = ${calcFmt(pDem, 0)} W`,
        steps: [`1. Potencia instalada total: ${calcFmt(pInst / 1000, 2)} kW`, `2. Demanda estimada (Fs = ${fs}): ${calcFmt(pDem / 1000, 2)} kW (≈ ${calcFmt(pDem / (220 * 0.9), 1)} A en 220 V 1φ)`],
        result: `P_inst = ${calcFmt(pInst / 1000, 2)} kW · P_dem = ${calcFmt(pDem / 1000, 2)} kW`,
        disclaimer: 'Estimación pedagógica simplificada; el cálculo definitivo de acometida debe seguir las tablas de demanda máxima de la NB 777.'
      };
    }
  },

  // ---------- 8. ELECTRICIDAD INDUSTRIAL ----------
  {
    id: 'ind_power_1f',
    cat: 'industrial',
    title: 'Potencia en sistemas monofásicos (1φ)',
    badge: 'CA 1φ',
    summary: 'Calcula potencia activa (W), aparente (VA) y reactiva (VAr) en corriente alterna monofásica.',
    variables: ['S = V × I (VA)', 'P = V × I × cos φ (W)', 'Q = V × I × sen φ (VAr)'],
    fields: [
      { id: 'v', label: 'Tensión eficaz V (V)', type: 'number', def: '220', step: '1' },
      { id: 'i', label: 'Corriente eficaz I (A)', type: 'number', def: '8', step: 'any' },
      { id: 'fp', label: 'Factor de potencia (cos φ)', type: 'number', def: '0.85', step: '0.01' }
    ],
    example: 'Un equipo 1φ a 220 V, 8 A y fp = 0.85 toma S = 1760 VA, P = 1496 W y Q ≈ 927 VAr.',
    explanation: 'En CA solo la potencia activa P realiza trabajo útil; la reactiva Q sostiene campos magnéticos en bobinas.',
    compute(d) {
      const V = Number(d.v), I = Number(d.i), fp = Number(d.fp);
      if (!Number.isFinite(V) || !Number.isFinite(I) || V <= 0 || I < 0 || !Number.isFinite(fp) || fp <= 0 || fp > 1) {
        return { err: 'Verifica V > 0, I ≥ 0 y cos φ ∈ (0, 1].' };
      }
      const S = V * I;
      const P = S * fp;
      const sinPhi = Math.sqrt(Math.max(0, 1 - fp * fp));
      const Q = S * sinPhi;
      return {
        formula: 'P = V·I·cos φ ; Q = V·I·sen φ ; S = V·I',
        sub: `S = ${V}×${I} = ${calcFmt(S, 1)} VA ; P = ${calcFmt(S, 1)}×${fp}`,
        steps: [`1. Potencia aparente: S = ${calcFmt(S, 2)} VA`, `2. Potencia activa: P = ${calcFmt(P, 2)} W`, `3. Potencia reactiva: Q = ${calcFmt(Q, 2)} VAr`],
        result: `P = ${calcFmt(P, 1)} W · S = ${calcFmt(S, 1)} VA · Q = ${calcFmt(Q, 1)} VAr`
      };
    }
  },
  {
    id: 'ind_power_3f',
    cat: 'industrial',
    title: 'Potencia en sistemas trifásicos (3φ)',
    badge: 'CA 3φ',
    summary: 'Calcula P, Q y S en redes trifásicas equilibradas a partir de tensión e intensidad de línea.',
    variables: ['S = √3 × VL × IL (VA)', 'P = √3 × VL × IL × cos φ (W)', 'Q = √3 × VL × IL × sen φ (VAr)'],
    fields: [
      { id: 'vl', label: 'Tensión de línea VL (V)', type: 'number', def: '380', step: '1' },
      { id: 'il', label: 'Corriente de línea IL (A)', type: 'number', def: '12', step: 'any' },
      { id: 'fp', label: 'Factor de potencia (cos φ)', type: 'number', def: '0.85', step: '0.01' }
    ],
    example: 'Una máquina trifásica de 380 V, 12 A y fp = 0.85 demanda S ≈ 7.90 kVA y P ≈ 6.71 kW.',
    explanation: 'El factor √3 (≈1.732) relaciona las magnitudes de línea de un sistema trifásico equilibrado.',
    compute(d) {
      const V = Number(d.vl), I = Number(d.il), fp = Number(d.fp);
      if (!Number.isFinite(V) || !Number.isFinite(I) || V <= 0 || I < 0 || !Number.isFinite(fp) || fp <= 0 || fp > 1) {
        return { err: 'Verifica VL > 0, IL ≥ 0 y cos φ ∈ (0, 1].' };
      }
      const S = Math.sqrt(3) * V * I;
      const P = S * fp;
      const Q = S * Math.sqrt(Math.max(0, 1 - fp * fp));
      return {
        formula: 'P = √3 × VL × IL × cos φ',
        sub: `P = 1.732 × ${V} × ${I} × ${fp} = ${calcFmt(P, 1)} W`,
        steps: [`1. S = ${calcFmt(S / 1000, 3)} kVA`, `2. P = ${calcFmt(P / 1000, 3)} kW`, `3. Q = ${calcFmt(Q / 1000, 3)} kVAr`],
        result: `P = ${calcFmt(P / 1000, 2)} kW · S = ${calcFmt(S / 1000, 2)} kVA`
      };
    }
  },
  {
    id: 'ind_power_tri',
    cat: 'industrial',
    title: 'Triángulo de potencias (P, Q y S)',
    badge: 'CA / Vectorial',
    summary: 'Relaciona potencia activa (kW), reactiva (kVAr) y aparente (kVA) con diagrama vectorial.',
    variables: ['S = √(P² + Q²)', 'cos φ = P / S', 'φ = arccos(P / S)'],
    fields: [
      { id: 'p', label: 'Potencia activa P (kW)', type: 'number', def: '8', step: 'any' },
      { id: 'q', label: 'Potencia reactiva Q (kVAr)', type: 'number', def: '6', step: 'any' }
    ],
    example: 'Con P = 8 kW y Q = 6 kVAr se forma un triángulo 3-4-5 con S = 10 kVA y cos φ = 0.80.',
    explanation: 'Visualiza cómo al reducir la potencia reactiva Q mediante compensación, disminuye S y la corriente total de línea.',
    compute(d) {
      const P = Number(d.p), Q = Number(d.q);
      if (!Number.isFinite(P) || !Number.isFinite(Q) || P < 0 || Q < 0 || (P === 0 && Q === 0)) {
        return { err: 'Ingresa P ≥ 0 y Q ≥ 0 (al menos uno positivo).' };
      }
      const S = Math.hypot(P, Q);
      const fp = P / S;
      const deg = (Math.acos(fp) * 180) / Math.PI;
      return {
        formula: 'S = √(P² + Q²) ; cos φ = P / S',
        sub: `S = √(${P}² + ${Q}²) = ${calcFmt(S, 3)} kVA`,
        steps: [`1. Hipotenusa S = ${calcFmt(S, 3)} kVA`, `2. Factor de potencia cos φ = ${calcFmt(fp, 3)} (ángulo φ = ${calcFmt(deg, 1)}°)`],
        result: `S = ${calcFmt(S, 3)} kVA · cos φ = ${calcFmt(fp, 3)}`,
        svg: `<svg viewBox="0 0 320 110" role="img" aria-label="Triángulo de potencias">
          <polygon points="40,85 230,85 230,22" fill="#38e2f715" stroke="#38e2f7" stroke-width="2"/>
          <text x="135" y="102" text-anchor="middle" fill="#52dfb1" font-size="11" font-weight="700">P = ${calcFmt(P, 2)} kW</text>
          <text x="242" y="57" fill="#fbbf24" font-size="11" font-weight="700">Q = ${calcFmt(Q, 2)} kVAr</text>
          <text x="122" y="45" fill="#38e2f7" font-size="11" font-weight="700">S = ${calcFmt(S, 2)} kVA</text>
        </svg>`
      };
    }
  },
  {
    id: 'ind_pf',
    cat: 'industrial',
    title: 'Factor de potencia y compensación orientativa',
    badge: 'cos φ',
    summary: 'Determina el factor de potencia actual y estima los kVAr necesarios para mejorarlo.',
    variables: ['cos φ = P / S', 'Qc = P × (tan φ1 − tan φ2)'],
    fields: [
      { id: 'p', label: 'Potencia activa P (kW)', type: 'number', def: '20', step: 'any' },
      { id: 'fp1', label: 'cos φ actual (0.2 a 0.99)', type: 'number', def: '0.72', step: '0.01' },
      { id: 'fp2', label: 'cos φ objetivo (p. ej. 0.95)', type: 'number', def: '0.95', step: '0.01' }
    ],
    example: 'Mejorar 20 kW desde cos φ = 0.72 a 0.95 requiere un banco capacitivo orientativo de Qc ≈ 12.7 kVAr.',
    explanation: 'Corregir el factor de potencia reduce pérdidas térmicas en cables, libera capacidad de transformadores y evita penalizaciones tarifarias.',
    compute(d) {
      const P = Number(d.p), fp1 = Number(d.fp1), fp2 = Number(d.fp2);
      if (!Number.isFinite(P) || P <= 0 || fp1 <= 0.1 || fp1 > 1 || fp2 <= 0.1 || fp2 > 1) {
        return { err: 'Verifica P > 0 y factores de potencia entre 0.1 y 1.0.' };
      }
      if (fp2 < fp1) return { err: 'El factor de potencia objetivo debe ser mayor o igual al actual.' };
      const t1 = Math.tan(Math.acos(fp1));
      const t2 = Math.tan(Math.acos(fp2));
      const qc = P * (t1 - t2);
      return {
        formula: 'Qc = P × (tan φ1 − tan φ2)',
        sub: `Qc = ${P} × (${calcFmt(t1, 3)} − ${calcFmt(t2, 3)}) = ${calcFmt(qc, 2)} kVAr`,
        steps: [`1. tan φ1 = ${calcFmt(t1, 3)}, tan φ2 = ${calcFmt(t2, 3)}`, `2. Potencia reactiva capacitiva orientativa: ${calcFmt(qc, 2)} kVAr`],
        result: `Qc ≈ ${calcFmt(qc, 2)} kVAr`,
        disclaimer: 'En instalaciones industriales con armónicos deben evaluarse bancos con reactores de rechazo bajo estudio técnico.'
      };
    }
  },
  {
    id: 'ind_motor',
    cat: 'industrial',
    title: 'Corriente estimada de motores eléctricos',
    badge: 'Motores 1φ / 3φ',
    summary: 'Estima la corriente nominal a plena carga de un motor a partir de su potencia mecánica (kW o HP), rendimiento y fp.',
    variables: ['1 HP ≈ 745.7 W', 'I_3φ = P_mec / (√3 × VL × cos φ × η)', 'I_1φ = P_mec / (V × cos φ × η)'],
    fields: [
      { id: 'sys', label: 'Alimentación del motor', type: 'select', def: '3f', options: [['3f', 'Trifásico (3φ)'], ['1f', 'Monofásico (1φ)']] },
      { id: 'p', label: 'Potencia útil en eje', type: 'number', def: '5', unitGroup: 'power', defUnit: 'HP', step: 'any' },
      { id: 'v', label: 'Tensión nominal (V)', type: 'number', def: '380', step: '1' },
      { id: 'eta', label: 'Rendimiento η (0.5 a 0.99)', type: 'number', def: '0.86', step: '0.01' },
      { id: 'fp', label: 'Factor de potencia cos φ', type: 'number', def: '0.84', step: '0.01' }
    ],
    example: 'Un motor trifásico de 5 HP (3.73 kW) en 380 V con η=0.86 y fp=0.84 toma aproximadamente 7.8 A por fase.',
    explanation: 'La potencia de placa de un motor suele expresarse como potencia mecánica útil en el eje; la eléctrica absorbida es P_mec / η.',
    compute(d) {
      const pmec = unitVal(d.p, d.p_u, 'power');
      const V = Number(d.v), eta = Number(d.eta), fp = Number(d.fp);
      if (!Number.isFinite(pmec) || pmec <= 0 || !Number.isFinite(V) || V <= 0 || eta <= 0.1 || eta > 1 || fp <= 0.1 || fp > 1) {
        return { err: 'Verifica potencia > 0, tensión > 0, y η, cos φ entre 0.1 y 1.' };
      }
      const pabs = pmec / eta;
      const k = d.sys === '3f' ? Math.sqrt(3) : 1;
      const I = pabs / (k * V * fp);
      return {
        formula: d.sys === '3f' ? 'I = P_mec / (√3 × VL × cos φ × η)' : 'I = P_mec / (V × cos φ × η)',
        sub: `P_abs = ${calcFmt(pmec, 1)} / ${eta} = ${calcFmt(pabs, 1)} W → I = ${calcFmt(I, 2)} A`,
        steps: [`1. Potencia mecánica en Watts: ${calcFmt(pmec, 1)} W`, `2. Potencia eléctrica absorbida de la red: ${calcFmt(pabs, 1)} W`, `3. Corriente nominal estimada: ${calcFmt(I, 2)} A (arranque directo suele ser 5× a 7× In)`],
        result: `I ≈ ${calcFmt(I, 2)} A`,
        disclaimer: 'Referencia didáctica para interpretar placas de motor. Para ajustar relés térmicos y contactores usa siempre la corriente nominal exacta de placa.'
      };
    }
  },
  {
    id: 'ind_eff',
    cat: 'industrial',
    title: 'Rendimiento eléctrico de máquinas',
    badge: 'Eficiencia η',
    summary: 'Calcula el rendimiento porcentual y las pérdidas internas entre potencia absorbida y útil.',
    variables: ['η (%) = (P_útil / P_absorbida) × 100%', 'P_pérdidas = P_absorbida − P_útil'],
    fields: [
      { id: 'putil', label: 'Potencia útil entregada', type: 'number', def: '2200', unitGroup: 'power', defUnit: 'W', step: 'any' },
      { id: 'pabs', label: 'Potencia eléctrica absorbida', type: 'number', def: '2600', unitGroup: 'power', defUnit: 'W', step: 'any' }
    ],
    example: 'Un motor que absorbe 2.6 kW y entrega 2.2 kW útiles tiene η = 84.6% y pierde 400 W en calor y fricción.',
    explanation: 'Ninguna máquina real alcanza el 100% de eficiencia por pérdidas en cobre, núcleo magnético y rozamiento.',
    compute(d) {
      const pu = unitVal(d.putil, d.putil_u, 'power');
      const pa = unitVal(d.pabs, d.pabs_u, 'power');
      if (!Number.isFinite(pu) || !Number.isFinite(pa) || pu < 0 || pa <= 0) return { err: 'P_útil debe ser ≥ 0 y P_absorbida > 0.' };
      if (pu > pa) return { err: 'Físicamente imposible: la potencia útil no puede superar a la potencia absorbida (η > 100%).' };
      const eta = (pu / pa) * 100;
      const loss = pa - pu;
      return {
        formula: 'η = (P_útil / P_abs) × 100%',
        sub: `η = (${calcFmt(pu, 1)} / ${calcFmt(pa, 1)}) × 100 = ${calcFmt(eta, 2)} %`,
        steps: [`1. Eficiencia: ${calcFmt(eta, 2)} %`, `2. Pérdidas energéticas: ${calcEng(loss, 'W')}`],
        result: `η = ${calcFmt(eta, 2)} % (Pérdidas: ${calcEng(loss, 'W')})`
      };
    }
  },

  // ---------- 9. TRANSFORMADORES ----------
  {
    id: 'trafo_ratio',
    cat: 'transformadores',
    title: 'Relación de transformación (a)',
    badge: 'CA Monofásico',
    summary: 'Determina la relación de transformación a = V1/V2 = N1/N2 e identifica si eleva o reduce.',
    variables: ['a = V1 / V2 = N1 / N2', 'Si a > 1: Reductor · Si a < 1: Elevador'],
    fields: [
      { id: 'v1', label: 'Tensión primaria V1 (V)', type: 'number', def: '220', step: 'any' },
      { id: 'v2', label: 'Tensión secundaria V2 (V)', type: 'number', def: '12', step: 'any' }
    ],
    example: 'Un transformador para timbre de 220 V a 12 V posee relación a ≈ 18.33 (reductor).',
    explanation: 'La relación de transformación define cuántas veces es mayor la tensión primaria frente a la secundaria.',
    compute(d) {
      const v1 = Number(d.v1), v2 = Number(d.v2);
      if (!Number.isFinite(v1) || !Number.isFinite(v2) || v1 <= 0 || v2 <= 0) return { err: 'V1 y V2 deben ser mayores que cero.' };
      const a = v1 / v2;
      const kind = a > 1.001 ? 'Transformador REDUCTOR' : a < 0.999 ? 'Transformador ELEVADOR' : 'Transformador de AISLACIÓN (1:1)';
      return {
        formula: 'a = V1 / V2',
        sub: `a = ${v1} / ${v2} = ${calcFmt(a, 3)}`,
        steps: [`1. Relación a = ${calcFmt(a, 3)} : 1`, `2. Clasificación: ${kind}`],
        result: `a = ${calcFmt(a, 3)} (${kind})`
      };
    }
  },
  {
    id: 'trafo_turns',
    cat: 'transformadores',
    title: 'Número de espiras en devanados',
    badge: 'N1 / N2',
    summary: 'Calcula las espiras del secundario N2 (o del primario N1) manteniendo la relación V1/V2.',
    variables: ['N1 / N2 = V1 / V2', 'N2 = N1 × (V2 / V1)'],
    fields: [
      { id: 'solve', label: 'Calcular', type: 'select', def: 'n2', options: [['n2', 'Espiras secundarias (N2)'], ['n1', 'Espiras primarias (N1)']] },
      { id: 'v1', label: 'Tensión primaria V1 (V)', type: 'number', def: '220', step: 'any' },
      { id: 'v2', label: 'Tensión secundaria V2 (V)', type: 'number', def: '24', step: 'any' },
      { id: 'nknown', label: 'Espiras conocidas (N1 o N2)', type: 'number', def: '1100', step: '1' }
    ],
    example: 'Si el primario de 220 V tiene 1100 espiras (5 espiras/V), un secundario de 24 V requiere 120 espiras.',
    explanation: 'La tensión inducida en cada devanado ideal es proporcional al número de vueltas alrededor del núcleo magnético.',
    compute(d) {
      const v1 = Number(d.v1), v2 = Number(d.v2), nk = Number(d.nknown);
      if ([v1, v2, nk].some(x => !Number.isFinite(x) || x <= 0)) return { err: 'Tensiones y espiras deben ser mayores que cero.' };
      const res = d.solve === 'n2' ? nk * (v2 / v1) : nk * (v1 / v2);
      return {
        formula: d.solve === 'n2' ? 'N2 = N1 × (V2 / V1)' : 'N1 = N2 × (V1 / V2)',
        sub: `${d.solve.toUpperCase()} = ${nk} × (${d.solve === 'n2' ? `${v2}/${v1}` : `${v1}/${v2}`}) = ${calcFmt(res, 1)} espiras`,
        steps: [`1. Espiras calculadas: ${Math.round(res)} espiras (${calcFmt(res, 2)})`],
        result: `${Math.round(res)} espiras`
      };
    }
  },
  {
    id: 'trafo_volt',
    cat: 'transformadores',
    title: 'Tensión primaria y secundaria ideal',
    badge: 'V1 / V2',
    summary: 'Calcula V2 (o V1) a partir del número de espiras N1 y N2.',
    variables: ['V2 = V1 × (N2 / N1)', 'V1 = V2 × (N1 / N2)'],
    fields: [
      { id: 'solve', label: 'Calcular', type: 'select', def: 'v2', options: [['v2', 'Tensión secundaria (V2)'], ['v1', 'Tensión primaria (V1)']] },
      { id: 'vknown', label: 'Tensión conocida (V)', type: 'number', def: '220', step: 'any' },
      { id: 'n1', label: 'Espiras primario (N1)', type: 'number', def: '880', step: '1' },
      { id: 'n2', label: 'Espiras secundario (N2)', type: 'number', def: '48', step: '1' }
    ],
    example: 'Con V1 = 220 V, N1 = 880 y N2 = 48 espiras se obtiene V2 = 12 V.',
    explanation: 'Idealmente no existen pérdidas en el núcleo ni caída interna; en transformadores reales V2 baja levemente con carga.',
    compute(d) {
      const vk = Number(d.vknown), n1 = Number(d.n1), n2 = Number(d.n2);
      if ([vk, n1, n2].some(x => !Number.isFinite(x) || x <= 0)) return { err: 'Ingresa valores positivos mayores que cero.' };
      const res = d.solve === 'v2' ? vk * (n2 / n1) : vk * (n1 / n2);
      return {
        formula: d.solve === 'v2' ? 'V2 = V1 × (N2 / N1)' : 'V1 = V2 × (N1 / N2)',
        sub: `${d.solve.toUpperCase()} = ${vk} × (${d.solve === 'v2' ? `${n2}/${n1}` : `${n1}/${n2}`})`,
        steps: [`1. Relación N1/N2 = ${calcFmt(n1 / n2, 3)}`, `2. Tensión resultante: ${calcFmt(res, 2)} V`],
        result: `${calcFmt(res, 2)} V`
      };
    }
  },
  {
    id: 'trafo_currents',
    cat: 'transformadores',
    title: 'Corriente primaria y secundaria',
    badge: 'I1 / I2',
    summary: 'Calcula I1 e I2 a partir de la potencia aparente nominal S (VA) del transformador.',
    variables: ['I1 = S / V1', 'I2 = S / V2', 'V1 × I1 ≈ V2 × I2'],
    fields: [
      { id: 's', label: 'Potencia aparente S (VA)', type: 'number', def: '240', step: '10' },
      { id: 'v1', label: 'Tensión primaria V1 (V)', type: 'number', def: '220', step: '1' },
      { id: 'v2', label: 'Tensión secundaria V2 (V)', type: 'number', def: '24', step: '1' }
    ],
    example: 'Un transformador de 240 VA (220 V / 24 V) entrega hasta I2 = 10 A en el secundario consumiendo I1 ≈ 1.09 A en el primario.',
    explanation: 'El devanado de menor tensión soporta mayor corriente, por eso utiliza alambre de mayor calibre.',
    compute(d) {
      const S = Number(d.s), v1 = Number(d.v1), v2 = Number(d.v2);
      if ([S, v1, v2].some(x => !Number.isFinite(x) || x <= 0)) return { err: 'S, V1 y V2 deben ser mayores que cero.' };
      const i1 = S / v1, i2 = S / v2;
      return {
        formula: 'I1 = S / V1 ; I2 = S / V2',
        sub: `I1 = ${S}/${v1} = ${calcFmt(i1, 3)} A · I2 = ${S}/${v2} = ${calcFmt(i2, 3)} A`,
        steps: [`1. Corriente primaria máxima: ${calcFmt(i1, 3)} A`, `2. Corriente secundaria máxima: ${calcFmt(i2, 3)} A`],
        result: `I1 = ${calcFmt(i1, 2)} A · I2 = ${calcFmt(i2, 2)} A`
      };
    }
  },

  // ---------- 10. ENERGÍAS ALTERNATIVAS ----------
  {
    id: 'fv_power',
    cat: 'alternativas',
    title: 'Potencia y generación fotovoltaica estimada',
    badge: 'Solar FV',
    summary: 'Estima la potencia pico del arreglo y la energía generada al día según Horas Sol Pico (HSP).',
    variables: ['P_pico = N × Wp', 'E_día = P_pico × HSP × PR (Performance Ratio ≈ 0.78)'],
    fields: [
      { id: 'n', label: 'Cantidad de paneles', type: 'number', def: '4', step: '1' },
      { id: 'wp', label: 'Potencia por panel (Wp)', type: 'number', def: '450', step: '10' },
      { id: 'hsp', label: 'Horas Sol Pico locales (HSP h/día)', type: 'number', def: '5.2', step: '0.1' },
      { id: 'pr', label: 'Factor global de pérdidas PR (0.65–0.85)', type: 'number', def: '0.78', step: '0.02' }
    ],
    example: '4 paneles de 450 Wp (1.8 kWp) con 5.2 HSP y PR=0.78 generan alrededor de 7.3 kWh/día.',
    explanation: 'La producción real depende de irradiación, inclinación, temperatura de celda y pérdidas de cableado/inversor.',
    compute(d) {
      const n = Number(d.n), wp = Number(d.wp), hsp = Number(d.hsp), pr = Number(d.pr);
      if ([n, wp, hsp, pr].some(x => !Number.isFinite(x) || x <= 0) || pr > 1 || hsp > 14) {
        return { err: 'Ingresa cantidades válidas (PR ≤ 1, HSP ≤ 14).' };
      }
      const pp = n * wp;
      const eday = pp * hsp * pr;
      return {
        formula: 'P_pico = N × Wp ; E_día = P_pico × HSP × PR',
        sub: `P_pico = ${pp} Wp ; E_día = ${pp} × ${hsp} × ${pr}`,
        steps: [`1. Potencia pico instalada: ${calcFmt(pp / 1000, 2)} kWp`, `2. Energía diaria estimada: ${calcFmt(eday / 1000, 2)} kWh/día`],
        result: `${calcFmt(pp / 1000, 2)} kWp · ${calcFmt(eday / 1000, 2)} kWh/día`,
        disclaimer: 'Cálculo orientativo. El diseño definitivo requiere carta solar local, sombras y estudio estructural.'
      };
    }
  },
  {
    id: 'fv_daily',
    cat: 'alternativas',
    title: 'Consumo energético diario (Wh/día)',
    badge: 'Balance cargas',
    summary: 'Suma el consumo diario de distintos artefactos para dimensionar sistemas autónomos.',
    variables: ['E_día = Σ (Potencia × Horas)'],
    fields: [
      { id: 'p1', label: 'Cargas Iluminación (W totales)', type: 'number', def: '60', step: '5' },
      { id: 'h1', label: 'Horas/día Iluminación', type: 'number', def: '5', step: '0.5' },
      { id: 'p2', label: 'Equipos / Router / TV (W totales)', type: 'number', def: '120', step: '10' },
      { id: 'h2', label: 'Horas/día Equipos', type: 'number', def: '4', step: '0.5' },
      { id: 'p3', label: 'Refrigeración u otra carga (W)', type: 'number', def: '150', step: '10' },
      { id: 'h3', label: 'Horas equivalentes/día', type: 'number', def: '8', step: '0.5' }
    ],
    example: 'Iluminación (300 Wh) + TV/Router (480 Wh) + Refrigerador (1200 Wh) = 1980 Wh/día (1.98 kWh/día).',
    explanation: 'Cuantificar exactamente los Wh/día evita sobredimensionar baterías o quedarse sin reserva nocturna.',
    compute(d) {
      const p1 = Number(d.p1), h1 = Number(d.h1), p2 = Number(d.p2), h2 = Number(d.h2), p3 = Number(d.p3), h3 = Number(d.h3);
      if ([p1, h1, p2, h2, p3, h3].some(x => !Number.isFinite(x) || x < 0) || h1 > 24 || h2 > 24 || h3 > 24) {
        return { err: 'Ingresa potencias ≥ 0 y horas diarias entre 0 y 24.' };
      }
      const e1 = p1 * h1, e2 = p2 * h2, e3 = p3 * h3;
      const tot = e1 + e2 + e3;
      return {
        formula: 'E_día = (P1·h1) + (P2·h2) + (P3·h3)',
        sub: `E_día = ${e1} + ${e2} + ${e3} = ${tot} Wh/día`,
        steps: [`1. Iluminación: ${calcFmt(e1, 0)} Wh/día`, `2. Equipos: ${calcFmt(e2, 0)} Wh/día`, `3. Tercera carga: ${calcFmt(e3, 0)} Wh/día`],
        result: `${calcFmt(tot, 0)} Wh/día (${calcFmt(tot / 1000, 2)} kWh/día)`
      };
    }
  },
  {
    id: 'fv_battery',
    cat: 'alternativas',
    title: 'Capacidad de banco de baterías (Ah)',
    badge: 'Almacenamiento',
    summary: 'Calcula los Amperios-hora necesarios según días de autonomía, tensión del sistema y descarga.',
    variables: ['C(Ah) = (E_día × Días) / (V_sist × DoD × η_inv)'],
    fields: [
      { id: 'edia', label: 'Consumo diario (Wh/día)', type: 'number', def: '1500', step: '50' },
      { id: 'days', label: 'Días de autonomía sin sol', type: 'number', def: '2', step: '0.5' },
      { id: 'vsist', label: 'Tensión del banco (V)', type: 'select', def: '24', options: [['12', '12 V CC'], ['24', '24 V CC'], ['48', '48 V CC']] },
      { id: 'dod', label: 'Profundidad descarga DoD (0.5 plomo / 0.8 litio)', type: 'number', def: '0.5', step: '0.05' }
    ],
    example: '1500 Wh/día por 2 días en 24 V con DoD=0.5 requiere ≈ 250 Ah nominales.',
    explanation: 'Limitar la profundidad de descarga (DoD) protege la vida útil del banco de baterías.',
    compute(d) {
      const e = Number(d.edia), days = Number(d.days), v = Number(d.vsist), dod = Number(d.dod);
      if ([e, days, v, dod].some(x => !Number.isFinite(x) || x <= 0) || dod > 0.95) {
        return { err: 'Ingresa valores positivos coherentes (DoD máximo 0.95).' };
      }
      const ah = (e * days) / (v * dod);
      return {
        formula: 'C(Ah) = (E_día × Días) / (V_banco × DoD)',
        sub: `C = (${e} × ${days}) / (${v} × ${dod}) = ${calcFmt(ah, 1)} Ah`,
        steps: [`1. Energía total reservada: ${calcFmt(e * days, 0)} Wh`, `2. Capacidad requerida a ${v} V: ${calcFmt(ah, 1)} Ah`],
        result: `${calcFmt(ah, 1)} Ah a ${v} V`,
        disclaimer: 'No incluye pérdidas del inversor CC/CA ni temperatura extrema de baterías; considerar ~10-15% adicional en campo.'
      };
    }
  },
  {
    id: 'fv_autonomy',
    cat: 'alternativas',
    title: 'Autonomía estimada de baterías',
    badge: 'Respaldo',
    summary: 'Calcula cuántas horas o días puede sostener un banco de baterías una carga dada.',
    variables: ['E_útil = Ah × V × DoD (Wh)', 'Horas = E_útil / P_carga'],
    fields: [
      { id: 'ah', label: 'Capacidad del banco (Ah)', type: 'number', def: '200', step: '10' },
      { id: 'v', label: 'Tensión del banco (V)', type: 'select', def: '12', options: [['12', '12 V'], ['24', '24 V'], ['48', '48 V']] },
      { id: 'dod', label: 'DoD utilizable (0.5 a 0.9)', type: 'number', def: '0.5', step: '0.05' },
      { id: 'load', label: 'Potencia continua de la carga (W)', type: 'number', def: '150', step: '10' }
    ],
    example: 'Una batería de 12 V / 200 Ah al 50% DoD aporta 1200 Wh útiles → sostiene 150 W por 8 horas.',
    explanation: 'La autonomía útil es siempre menor que la capacidad teórica total para evitar dañar la batería.',
    compute(d) {
      const ah = Number(d.ah), v = Number(d.v), dod = Number(d.dod), load = Number(d.load);
      if ([ah, v, dod, load].some(x => !Number.isFinite(x) || x <= 0) || dod > 1) return { err: 'Verifica valores positivos y DoD ≤ 1.' };
      const eUtil = ah * v * dod;
      const hrs = eUtil / load;
      return {
        formula: 't(h) = (Ah × V × DoD) / P_carga',
        sub: `E_útil = ${ah}×${v}×${dod} = ${eUtil} Wh → t = ${eUtil}/${load}`,
        steps: [`1. Energía útil segura: ${calcFmt(eUtil, 0)} Wh`, `2. Autonomía continua estimada: ${calcFmt(hrs, 2)} h (${calcFmt(hrs / 24, 2)} días)`],
        result: `${calcFmt(hrs, 2)} horas (${calcFmt(hrs / 24, 2)} días)`
      };
    }
  },
  {
    id: 'fv_sizing',
    cat: 'alternativas',
    title: 'Dimensionamiento fotovoltaico básico',
    badge: 'Orientativo',
    summary: 'Integra demanda diaria, paneles solares y batería en una primera estimación didáctica.',
    variables: ['P_FV = E_día / (HSP × PR)', 'C_bat = (E_día × Días) / (V × DoD)'],
    fields: [
      { id: 'edia', label: 'Demanda diaria (Wh/día)', type: 'number', def: '2400', step: '100' },
      { id: 'hsp', label: 'Horas Sol Pico (HSP)', type: 'number', def: '5.0', step: '0.1' },
      { id: 'wp', label: 'Potencia de cada panel disponible (Wp)', type: 'number', def: '400', step: '10' },
      { id: 'vsist', label: 'Tensión del sistema (V)', type: 'select', def: '24', options: [['12', '12 V'], ['24', '24 V'], ['48', '48 V']] }
    ],
    example: 'Para 2400 Wh/día con 5 HSP en sistema 24 V: ≈ 2 paneles de 400 Wp y ≈ 200 Ah de batería (1 día al 50% DoD).',
    explanation: 'Sirve como ejercicio integrador para comprender el equilibrio entre generación, almacenamiento y consumo.',
    compute(d) {
      const e = Number(d.edia), hsp = Number(d.hsp), wp = Number(d.wp), v = Number(d.vsist);
      if ([e, hsp, wp, v].some(x => !Number.isFinite(x) || x <= 0)) return { err: 'Todos los campos deben ser mayores que cero.' };
      const reqWp = e / (hsp * 0.78);
      const panels = Math.ceil(reqWp / wp);
      const batAh = e / (v * 0.5);
      const regA = ((panels * wp) / v) * 1.25;
      return {
        formula: 'N_paneles = ⌈E_día / (HSP × 0.78 × Wp)⌉',
        sub: `Potencia FV necesaria ≈ ${calcFmt(reqWp, 0)} Wp → ${panels} paneles de ${wp} Wp`,
        steps: [
          `1. Arreglo FV sugerido: ${panels} paneles de ${wp} Wp (${panels * wp} Wp totales)`,
          `2. Batería orientativa (1 día autonomía, 50% DoD a ${v} V): ${calcFmt(batAh, 0)} Ah`,
          `3. Regulador de carga mínimo orientativo: ≥ ${calcFmt(regA, 0)} A`
        ],
        result: `${panels} paneles · ${calcFmt(batAh, 0)} Ah (${v} V)`,
        disclaimer: 'DIMENSIONAMIENTO DIDÁCTICO ORIENTATIVO. Un sistema FV real requiere cálculo de Voc en frío, MPPT/PWM, protecciones CC/CA y normativa vigente.'
      };
    }
  },

  // ---------- 11. DOMÓTICA Y AUTOMATIZACIÓN ----------
  {
    id: 'dom_timer',
    cat: 'domotica',
    title: 'Temporización RC / Monoestable 555',
    badge: 'Automatización',
    summary: 'Calcula el tiempo de retardo de un temporizador analógico RC (t ≈ 1.1 × R × C).',
    variables: ['t ≈ 1.1 × R × C (s)', 'R: Resistencia de carga (Ω)', 'C: Capacitor de tiempo (F)'],
    fields: [
      { id: 'r', label: 'Resistencia R', type: 'number', def: '100', unitGroup: 'resistance', defUnit: 'kΩ', step: 'any' },
      { id: 'c', label: 'Capacitor C', type: 'number', def: '47', unitGroup: 'capacitance', defUnit: 'µF', step: 'any' }
    ],
    example: 'Con R = 100 kΩ y C = 47 µF el temporizador 555 mantiene encendida una luz de pasillo por t ≈ 5.17 s.',
    explanation: 'Permite diseñar retardos de encendido o apagado en escaleras y alarmas antes de usar microcontroladores.',
    compute(d) {
      const r = unitVal(d.r, d.r_u, 'resistance');
      const c = unitVal(d.c, d.c_u, 'capacitance');
      if (!Number.isFinite(r) || !Number.isFinite(c) || r <= 0 || c <= 0) return { err: 'R y C deben ser mayores que cero.' };
      const tau = r * c;
      const t = 1.1 * tau;
      return {
        formula: 't ≈ 1.1 × R × C (τ = R × C)',
        sub: `t = 1.1 × ${calcFmt(r)} × ${calcFmt(c)} = ${calcEng(t, 's')}`,
        steps: [`1. Constante de tiempo RC (τ): ${calcEng(tau, 's')}`, `2. Pulso monoestable 555 (1.1·RC): ${calcEng(t, 's')}`],
        result: `${calcEng(t, 's')} (${calcFmt(t, 3)} s)`
      };
    }
  },
  {
    id: 'dom_sensor_div',
    cat: 'domotica',
    title: 'Divisor resistivo para sensores (LDR / NTC)',
    badge: 'ESP32 / Arduino',
    summary: 'Calcula la tensión de lectura V_adc enviada al microcontrolador según la resistencia del sensor.',
    variables: ['V_adc = Vcc × [R_fija / (R_sensor + R_fija)]', 'ADC 10-bit (Arduino): 0–1023 · ADC 12-bit (ESP32): 0–4095'],
    fields: [
      { id: 'vcc', label: 'Tensión lógica del microcontrolador', type: 'select', def: '3.3', options: [['3.3', '3.3 V (ESP32 · 12-bit)'], ['5', '5.0 V (Arduino Uno · 10-bit)']] },
      { id: 'rs', label: 'Resistencia actual del sensor (LDR/NTC)', type: 'number', def: '10', unitGroup: 'resistance', defUnit: 'kΩ', step: 'any' },
      { id: 'rf', label: 'Resistencia fija hacia GND (pull-down)', type: 'number', def: '10', unitGroup: 'resistance', defUnit: 'kΩ', step: 'any' }
    ],
    example: 'Con LDR = 10 kΩ y R_fija = 10 kΩ en Arduino (5 V), V_adc = 2.50 V (lectura analogRead ≈ 512).',
    explanation: 'Los microcontroladores miden voltaje y no resistencia directa; el divisor convierte cambios de luz o temperatura en tensión.',
    compute(d) {
      const vcc = Number(d.vcc);
      const rs = unitVal(d.rs, d.rs_u, 'resistance');
      const rf = unitVal(d.rf, d.rf_u, 'resistance');
      if (!Number.isFinite(rs) || !Number.isFinite(rf) || rs < 0 || rf <= 0) return { err: 'R_sensor ≥ 0 y R_fija > 0 requeridos.' };
      const vadc = vcc * (rf / (rs + rf));
      const maxAdc = vcc === 3.3 ? 4095 : 1023;
      const adc = Math.round((vadc / vcc) * maxAdc);
      return {
        formula: 'V_adc = Vcc × [R_fija / (R_sensor + R_fija)]',
        sub: `V_adc = ${vcc} × (${calcFmt(rf)} / ${calcFmt(rs + rf)}) = ${calcFmt(vadc, 3)} V`,
        steps: [`1. Voltaje al pin analógico: ${calcFmt(vadc, 3)} V`, `2. Lectura digital estimada: ${adc} / ${maxAdc}`],
        result: `V_adc = ${calcFmt(vadc, 2)} V (ADC ≈ ${adc})`
      };
    }
  },
  {
    id: 'dom_pwm',
    cat: 'domotica',
    title: 'Ciclo de trabajo PWM (Modulación por ancho de pulso)',
    badge: 'Control LED / Motor',
    summary: 'Calcula tiempo en alto (Ton), tiempo en bajo (Toff) y tensión media equivalente de una señal PWM.',
    variables: ['T = 1 / f', 'Ton = T × (Duty / 100)', 'V_prom = Vcc × (Duty / 100)'],
    fields: [
      { id: 'vcc', label: 'Amplitud lógica Vcc (V)', type: 'number', def: '5', step: '0.1' },
      { id: 'f', label: 'Frecuencia PWM (Hz)', type: 'number', def: '500', step: '10' },
      { id: 'duty', label: 'Ciclo de trabajo Duty (%)', type: 'number', def: '40', step: '1' }
    ],
    example: 'Con analogWrite(pin, 102) en 5 V (~40% Duty a 500 Hz): Ton = 0.8 ms, Toff = 1.2 ms y V_prom = 2.0 V.',
    explanation: 'Permite atenuar LEDs y regular velocidad de motores CC con mínimas pérdidas térmicas en el transistor.',
    compute(d) {
      const vcc = Number(d.vcc), f = Number(d.f), duty = Number(d.duty);
      if (!Number.isFinite(vcc) || vcc <= 0 || !Number.isFinite(f) || f <= 0 || !Number.isFinite(duty) || duty < 0 || duty > 100) {
        return { err: 'Verifica Vcc > 0, f > 0 y Duty entre 0% y 100%.' };
      }
      const T = 1 / f;
      const ton = T * (duty / 100);
      const toff = T - ton;
      const vavg = vcc * (duty / 100);
      const wHigh = Math.max(0, Math.min(120, (duty / 100) * 120));
      return {
        formula: 'V_prom = Vcc × (Duty / 100) ; Ton = T × (Duty / 100)',
        sub: `T = ${calcEng(T, 's')} · Ton = ${calcEng(ton, 's')} · V_prom = ${calcFmt(vavg, 2)} V`,
        steps: [`1. Periodo total T = ${calcEng(T, 's')}`, `2. Pulso activo Ton = ${calcEng(ton, 's')} · Reposo Toff = ${calcEng(toff, 's')}`, `3. Valor analogWrite (8-bit): ≈ ${Math.round((duty / 100) * 255)} / 255`],
        result: `V_prom = ${calcFmt(vavg, 2)} V · Ton = ${calcEng(ton, 's')}`,
        svg: `<svg viewBox="0 0 300 85" role="img" aria-label="Onda PWM ${duty}%">
          <path d="M20 60 H40 V20 H${40 + wHigh} V60 H160 V20 H${160 + wHigh} V60 H280" stroke="#38e2f7" stroke-width="2.5" fill="none"/>
          <text x="150" y="79" text-anchor="middle" fill="#f8c94c" font-size="11" font-weight="700">Duty ${duty}% · V_prom = ${calcFmt(vavg, 2)} V</text>
        </svg>`
      };
    }
  }
];

let calcState = {
  cat: 'all',
  search: '',
  activeId: 'ohm_any',
  favOnly: false,
  values: {}
};

function getCalcFavorites() {
  if (typeof profile !== 'function') return [];
  const p = profile();
  if (!Array.isArray(p.favCalcs)) p.favCalcs = [];
  return p.favCalcs;
}

function toggleCalcFav(calcId) {
  const favs = getCalcFavorites();
  const idx = favs.indexOf(calcId);
  if (idx >= 0) favs.splice(idx, 1);
  else favs.push(calcId);
  if (typeof save === 'function') save();
  render();
}

function readCalcInputs(calc) {
  const data = {};
  const saved = calcState.values[calc.id] || {};
  calc.fields.forEach((f) => {
    const el = document.getElementById(`cf_${calc.id}_${f.id}`);
    data[f.id] = el ? el.value : (saved[f.id] !== undefined ? saved[f.id] : f.def);
    if (f.unitGroup) {
      const uEl = document.getElementById(`cu_${calc.id}_${f.id}`);
      data[f.id + '_u'] = uEl ? uEl.value : (saved[f.id + '_u'] !== undefined ? saved[f.id + '_u'] : f.defUnit);
    }
  });
  calcState.values[calc.id] = data;
  return data;
}

function renderCalculatorBody(calc, compact = false) {
  const data = readCalcInputs(calc);
  const res = calc.compute(data);
  const favs = getCalcFavorites();
  const isFav = favs.includes(calc.id);
  const catName = CALC_CATEGORIES.find((c) => c.id === calc.cat)?.name || calc.cat;

  const fieldsHtml = calc.fields.map((f) => {
    const val = data[f.id] ?? f.def;
    let ctrl = '';
    if (f.type === 'select') {
      ctrl = `<select id="cf_${calc.id}_${f.id}" data-calc-input="${calc.id}" data-field="${f.id}">
        ${f.options.map(([ov, ol]) => `<option value="${esc(ov)}" ${String(val) === String(ov) ? 'selected' : ''}>${esc(ol)}</option>`).join('')}
      </select>`;
    } else {
      const unitSelect = f.unitGroup
        ? `<select id="cu_${calc.id}_${f.id}" data-calc-input="${calc.id}" data-field="${f.id}_u" class="calc-unit-sel" aria-label="Unidad de ${esc(f.label)}">
            ${Object.keys(CALC_UNITS[f.unitGroup]).map((u) => `<option value="${esc(u)}" ${data[f.id + '_u'] === u ? 'selected' : ''}>${esc(u)}</option>`).join('')}
          </select>`
        : '';
      ctrl = `<div class="calc-input-row">
        <input id="cf_${calc.id}_${f.id}" data-calc-input="${calc.id}" data-field="${f.id}" type="${f.type === 'number' ? 'number' : 'text'}" step="${f.step || 'any'}" value="${esc(val)}">
        ${unitSelect}
      </div>`;
    }
    return `<div class="field"><label for="cf_${calc.id}_${f.id}">${esc(f.label)}</label>${ctrl}</div>`;
  }).join('');

  const outputHtml = res.err
    ? `<div class="feedback bad" id="calcOut_${calc.id}"><strong>Validación:</strong> ${esc(res.err)}</div>`
    : `<div class="calc-output" id="calcOut_${calc.id}">
        <div class="calc-result-hero">
          <small class="eyebrow">Resultado</small>
          <div class="calc-result-val" id="calcResTxt_${calc.id}">${esc(res.result)}</div>
          ${res.extra ? `<small class="muted">${esc(res.extra)}</small>` : ''}
        </div>
        ${res.svg ? `<div class="simart" style="min-height:110px;padding:12px;">${res.svg}</div>` : ''}
        <div class="calc-math-box">
          <div><small class="muted">Fórmula:</small> <code>${esc(res.formula)}</code></div>
          <div><small class="muted">Sustitución:</small> <span>${esc(res.sub)}</span></div>
          <div class="calc-steps">
            <small class="muted">Procedimiento matemático:</small>
            <ul>${res.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
          </div>
        </div>
        ${res.disclaimer ? `<div class="note warn" style="margin:0;"><strong>Supuestos y limitaciones:</strong> ${esc(res.disclaimer)}</div>` : ''}
      </div>`;

  return `<article class="calc-card ${compact ? 'calc-card-compact' : ''}" data-calc-id="${calc.id}">
    <div class="spread" style="align-items:flex-start;gap:10px;flex-wrap:wrap;">
      <div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
          <span class="tag">${esc(catName)}</span>
          <span class="tag now">${esc(calc.badge)}</span>
        </div>
        <h2>${esc(calc.title)}</h2>
        <p class="muted" style="margin-top:4px;">${esc(calc.summary)}</p>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button type="button" class="btn secondary" data-act="calcfav:${calc.id}" aria-pressed="${isFav}">${isFav ? '★ Favorita' : '☆ Favorita'}</button>
        <button type="button" class="btn secondary" data-act="calcclear:${calc.id}">Limpiar</button>
        <button type="button" class="btn primary" data-act="calccopy:${calc.id}">Copiar resultado</button>
      </div>
    </div>

    <div class="calc-vars">
      <small class="eyebrow">Variables consideradas</small>
      <div class="calc-var-chips">${calc.variables.map((v) => `<span>${esc(v)}</span>`).join('')}</div>
    </div>

    <div class="calc-grid">
      <div class="calc-inputs">
        <div class="grid g2">${fieldsHtml}</div>
      </div>
      <div class="calc-result-col">${outputHtml}</div>
    </div>

    ${compact ? '' : `<div class="grid g2" style="margin-top:14px;">
      <div class="note" style="margin:0;"><strong>Explicación técnica:</strong> ${esc(calc.explanation)}</div>
      <div class="note" style="margin:0;"><strong>Ejemplo de aplicación:</strong> ${esc(calc.example)}</div>
    </div>`}
  </article>`;
}

function updateCalculatorLive(calcId) {
  const calc = CALCULATORS.find((c) => c.id === calcId);
  if (!calc) return;
  const data = readCalcInputs(calc);
  const res = calc.compute(data);
  const box = document.getElementById(`calcOut_${calcId}`);
  if (!box) return;
  if (res.err) {
    box.outerHTML = `<div class="feedback bad" id="calcOut_${calc.id}"><strong>Validación:</strong> ${esc(res.err)}</div>`;
    return;
  }
  box.outerHTML = `<div class="calc-output" id="calcOut_${calc.id}">
    <div class="calc-result-hero">
      <small class="eyebrow">Resultado</small>
      <div class="calc-result-val" id="calcResTxt_${calc.id}">${esc(res.result)}</div>
      ${res.extra ? `<small class="muted">${esc(res.extra)}</small>` : ''}
    </div>
    ${res.svg ? `<div class="simart" style="min-height:110px;padding:12px;">${res.svg}</div>` : ''}
    <div class="calc-math-box">
      <div><small class="muted">Fórmula:</small> <code>${esc(res.formula)}</code></div>
      <div><small class="muted">Sustitución:</small> <span>${esc(res.sub)}</span></div>
      <div class="calc-steps">
        <small class="muted">Procedimiento matemático:</small>
        <ul>${res.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
      </div>
    </div>
    ${res.disclaimer ? `<div class="note warn" style="margin:0;"><strong>Supuestos y limitaciones:</strong> ${esc(res.disclaimer)}</div>` : ''}
  </div>`;
}

function clearCalculator(calcId) {
  const calc = CALCULATORS.find((c) => c.id === calcId);
  if (!calc) return;
  delete calcState.values[calcId];
  calc.fields.forEach((f) => {
    const el = document.getElementById(`cf_${calcId}_${f.id}`);
    if (el) el.value = f.def;
    if (f.unitGroup) {
      const uEl = document.getElementById(`cu_${calcId}_${f.id}`);
      if (uEl) uEl.value = f.defUnit;
    }
  });
  updateCalculatorLive(calcId);
  if (typeof toast === 'function') toast('Campos restablecidos.');
}

async function copyCalculatorResult(calcId) {
  const calc = CALCULATORS.find((c) => c.id === calcId);
  if (!calc) return;
  const data = readCalcInputs(calc);
  const res = calc.compute(data);
  if (res.err) {
    if (typeof toast === 'function') toast('Corrige los datos antes de copiar.');
    return;
  }
  const text = `${calc.title}\nFórmula: ${res.formula}\nSustitución: ${res.sub}\nResultado: ${res.result}`;
  try {
    await navigator.clipboard.writeText(text);
    if (typeof toast === 'function') toast('Resultado y procedimiento copiados al portapapeles.');
  } catch {
    if (typeof toast === 'function') toast('Resultado: ' + res.result);
  }
}

function calculadorasInnerHTML() {
  const q = calcState.search.trim().toLowerCase();
  const favs = getCalcFavorites();
  const filtered = CALCULATORS.filter((c) => {
    if (calcState.cat !== 'all' && c.cat !== calcState.cat) return false;
    if (calcState.favOnly && !favs.includes(c.id)) return false;
    if (!q) return true;
    return `${c.title} ${c.summary} ${c.badge} ${c.variables.join(' ')}`.toLowerCase().includes(q);
  });

  if (filtered.length && !filtered.some((c) => c.id === calcState.activeId)) {
    calcState.activeId = filtered[0].id;
  }
  const activeCalc = filtered.find((c) => c.id === calcState.activeId) || filtered[0] || null;

  return `<div class="card" style="padding:14px 16px;display:grid;gap:12px;">
    <div class="grid g2" style="align-items:end;">
      <div class="field" style="margin:0;">
        <label for="calcSearchInput">Buscar calculadora o fórmula</label>
        <input id="calcSearchInput" type="search" placeholder="Ej. Ohm, LED, trifásica, caída de tensión, PWM..." value="${esc(calcState.search)}">
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;">
        <button type="button" class="btn ${calcState.favOnly ? 'primary' : 'secondary'}" data-act="calcfavfilter">★ Solo favoritas (${favs.length})</button>
        <span class="tag">${filtered.length} herramientas</span>
      </div>
    </div>
    <div class="calc-cat-pills" role="tablist" aria-label="Categorías de calculadoras">
      ${CALC_CATEGORIES.map((cat) => {
        const count = cat.id === 'all' ? CALCULATORS.length : CALCULATORS.filter((x) => x.cat === cat.id).length;
        return `<button type="button" class="calc-cat-pill ${calcState.cat === cat.id ? 'active' : ''}" data-act="calccat:${cat.id}">${esc(cat.name)} <small>(${count})</small></button>`;
      }).join('')}
    </div>
  </div>
  <div class="calc-layout">
    <aside class="card calc-list-panel" aria-label="Lista de calculadoras">
      ${filtered.length
        ? filtered.map((c) => `<button type="button" class="calc-nav-item ${activeCalc?.id === c.id ? 'active' : ''}" data-act="calcsel:${c.id}">
            <strong>${favs.includes(c.id) ? '★ ' : ''}${esc(c.title)}</strong>
            <small>${esc(c.badge)} · ${esc(CALC_CATEGORIES.find((x) => x.id === c.cat)?.name || '')}</small>
          </button>`).join('')
        : '<div class="note">No se encontraron calculadoras con ese filtro. Prueba limpiando la búsqueda.</div>'}
    </aside>
    <div class="calc-workspace">
      ${activeCalc ? `<div class="card">${renderCalculatorBody(activeCalc, false)}</div>` : ''}
    </div>
  </div>`;
}

function calculadorasView() {
  return head(
    'Herramientas de cálculo técnico',
    'Calculadoras eléctricas',
    'Resuelve magnitudes, circuitos, instalaciones, máquinas, energías renovables y domótica paso a paso.'
  ) + calculadorasInnerHTML();
}
