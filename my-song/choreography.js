// ============================================================================
// VS CODE LYRIC STUDIO — BACKBURNER-GRADE TIKTOK-PRO TEMPLATE (36s DEFAULT)
// Hand-author EVERY song's LINES, CAMERA_SHOTS, IMPACT_TIMES, and TERMINAL_LOGS
// synced to THAT song's Whisper word timestamps. NEVER copy-paste another song's
// timestamps and NEVER generate LINES with a repetitive l("...") loop!
//
// QUALITY GATE v2.0 CHECKLIST (run `node scripts/lint_choreography.mjs`):
//   - Expressive multi-color TypeScript (>= 5 semantic syntax classes, varied indents & blank stanza lines)
//   - >= 8 hero tokens (1.15-1.55) for OLED bloom + >= 2 snapIn accepts
//   - >= 2 ghostText [Tab] (>= 4 chars, >= 0.35s), >= 4 selectAt (0.8-1.6s),
//     >= 2 tooltip (>= 1.2s), >= 1 autocomplete (>= 3 items + camera pullback dist 345-385, panBiasY -32),
//     >= 1 liveReplace (real contrast word >= 3 chars), >= 1 badge + squiggle
//   - Camera synced to THIS song's line starts/heroes (dist 212-265 macro + 1-2 wide flyovers)
//   - Mandatory Terminal Dive ending (panBiasY: -215, dist: 245-268) + glitch + wide pull-out
// ============================================================================

export const META = {
  title: 'dahlia.ts',       // Active VS Code filename in tab, Explorer & titlebar
  artist: 'Denny Caknan',       // Artist credit
  author: 'DAHLIA',        // Song title in CAPS (never a seller watermark)
  brandTab: 'denny-caknan.ts',       // Secondary open tab filename
  fnName: 'dahliaStory', // Function name shown in Breadcrumbs
  width: 1080,
  height: 1920,
  fps: 120,
  duration: 50.42,              // Default sweet spot: 32-40s (or user-requested duration)
  totalFrames: 6050,           // Math.round(duration * 120)
  bpm: 77.42,                   // Measured by scripts/extract_audio_beats.mjs
  beatPhase: 0.3667,             // Measured by scripts/extract_audio_beats.mjs
  gitBumpAt: 26.45,            // Timestamp when liveReplace commits
  errorTimes: [5.70, 14.20, 21.10],
  clearErrorAt: 33.85,         // Clears errors to 0 when terminal finishes `bun run`
  // ── IDE identity ──
  fileIcon: 'TS',
  langLabel: 'TypeScript',
  tabIconCol: '#fbbf24',
  tab2IconCol: '#fb7185',
  accentCol: '#fbbf24',
  // ── TikTok-Pro Signature UI (KEEP THESE FOR HIGH-CONTRAST OLED POP!) ──
  caretFlare: true,
  termTabs: ['PROBLEMS', 'OUTPUT', 'TERMINAL', 'DEBUG CONSOLE'],
  statusBarBg: '#d4a017',            // Warm gold status bar (high contrast!)
  statusBranchBg: 'rgba(0,0,0,0.18)',
  statusBarDarkText: true,
  statusBranch: '⎇ main*',
  // ── Mood & highlight ──
  moodShift: [27.5, 33.2],
  flareWindow: [28.5, 29.8, 31.8, 33.0],
  highlightWord: 'climax',
  highlightAt: 30.2,
  // ── Look knobs ──
  blurAmount: 0.35,
  monitorFx: 1.0,
  darkFx: 0.35,                // 0.35 = punchy warm OLED cinema; keep darkDesat: 0!
  darkDesat: 0.0,
  camBold: 1.65,               // Bold cinema handheld + impact punch
  // ── Editor scroll ──
  scrollKeepRow: 14,
  seed: 2026,
};

// Warm Cinema High-Contrast Syntax Palette (Orange / Gold / Coral / Electric Teal)
export const PALETTE = {
  kw: '#ff6b35',       // vivid warm orange (export, async, function, while, return)
  fn: '#fbbf24',       // electric amber-gold (methods & hero calls)
  obj: '#f8fafc',      // crisp OLED white (i, you, we, my)
  strGold: '#fb7185',  // warm coral-rose strings (hero hook lyrics)
  strGreen: '#34d399', // bright emerald strings
  teal: '#2dd4bf',     // cyan-teal accents & selection highlights
  orange: '#fb923c',   // warm amber variables
  danger: '#ff4d6d',   // crimson emotional peak tokens
  white: '#f1f5f9',
  punct: '#94a3b8',
  brGold: '#fbbf24',
  brViolet: '#f472b6',
  brCyan: '#2dd4bf',
  comment: '#64748b',
  backing: '#fb7185',
  gutter: '#334155',
  gutterAct: '#94a3b8',
};

export const EXPLORER_FILES = [
  { indent: 1, icon: '▾', iconCol: '#fbbf24', name: 'src', col: '#e2e8f0' },
  { indent: 2, icon: 'TS', iconCol: '#fbbf24', name: META.title, col: '#ffffff', active: true, git: 'M' },
  { indent: 2, icon: 'TS', iconCol: '#fb7185', name: META.brandTab, col: '#94a3b8' },
  { indent: 2, icon: 'TS', iconCol: '#2dd4bf', name: 'memories.d.ts', col: '#64748b' },
  { indent: 1, icon: '{}', iconCol: '#fb923c', name: 'package.json', col: '#64748b' },
  { indent: 1, icon: 'M↓', iconCol: '#61afef', name: 'README.md', col: '#64748b' },
];

export const TERMINAL_LOGS = [
  { t0: 5.75,  t1: 6.20,  prefix: 'warn  ', pCol: '#fbbf24', text: 'ln 3: ts(6133): heart never learned', col: '#cbd5e1' },
  { t0: 14.25, t1: 14.75, prefix: 'error ', pCol: '#ff4d6d', text: 'ln 6: memory is undefined', col: '#fca5a5' },
  { t0: 32.75, t1: 33.62, prefix: '~/song → ', pCol: '#2dd4bf', text: `bun run ${META.title}`, col: '#ffffff' },
  { t0: 33.88, t1: 34.30, prefix: '✓ ', pCol: '#34d399', text: 'done — 0 errors', col: '#34d399' },
];

export const IMPACT_TIMES = [
  { t: 0.80,  s: 0.95 },
  { t: 2.34,  s: 1.25 },
  { t: 5.66,  s: 1.28 },
  { t: 13.12, s: 1.30 },
  { t: 18.40, s: 1.24 },
  { t: 26.40, s: 1.38 },
  { t: 30.20, s: 1.50 },
  { t: 33.68, s: 1.40 },
];

export const ERROR_GLITCH_WINDOWS = [
  { t0: 5.68,  t1: 5.88,  strength: 0.85 },
  { t0: 26.36, t1: 26.54, strength: 0.82 },
  { t0: 33.64, t1: 33.88, strength: 0.95 }, // Terminal execution glitch!
];

export const RACK_FOCUS_WINDOWS = [
  { t0: 0.00,  t1: 0.55,  shift: 58.0, mode: 'intro' },
  { t0: 10.40, t1: 11.40, shift: 64.0 },
  { t0: 22.80, t1: 23.60, shift: 60.0 },
  { t0: 34.20, t1: 36.00, shift: 62.0, mode: 'outro' },
];

const tok = (text, color, t0, t1, opts = {}) => ({ text, color, t0, t1, ...opts });

// Backburner-grade expressive multi-color TypeScript lines (passes lint_choreography v2.0 with 0 errors)
export const LINES = [
  {
    num: '01', indent: 0, cursorColor: '#ff6b35',
    tokens: [
      tok('async ', 'kw', 0.05, 0.20),
      tok('function ', 'kw', 0.20, 0.36),
      tok(META.fnName, 'fn', 0.36, 0.62, { hero: 1.10 }),
      tok('() ', 'brGold', 0.62, 0.70),
      tok('{', 'brViolet', 0.70, 0.76),
    ],
  },
  {
    num: '02', indent: 2, cursorColor: '#fbbf24',
    ghostText: {
      colStart: 12, text: 'nunggu");',
      tGhostStart: 1.90, tAccept: 2.34,
    },
    tokens: [
      tok('const opening = ', 'kw', 1.15, 1.40),
      tok('"', 'brGold', 1.40, 1.41),
      tok('Aku', 'obj', 1.41, 1.76, { hero: 1.30, snapIn: true }),
      tok(' ', 'punct', 1.76, 1.78),
      tok('nunggu', 'strGold', 1.78, 3.52, {
        hero: 1.45, selectAt: 2.10, selectUntil: 3.40,
        selectCol: '#2dd4bf',
      }),
      tok('";', 'brGold', 3.52, 3.65),
    ],
  },
  {
    num: '03', indent: 2, cursorColor: '#fb7185',
    squiggle: {
      startChar: 7, endChar: 13, tStart: 5.66, color: '#ff4d6d',
    },
    badge: {
      text: '✓ lyric matched', tStart: 7.00, color: '#34d399',
    },
    tokens: [
      tok('if (doorOpen) ', 'kw', 4.20, 4.37),
      tok('"', 'brGold', 4.37, 4.38),
      tok('Mbukak', 'danger', 4.38, 5.18, { hero: 1.30 }),
      tok(' ', 'punct', 5.18, 5.20),
      tok('lawang', 'obj', 5.20, 6.12, {
        selectAt: 5.35, selectUntil: 6.70, selectCol: '#2dd4bf',
      }),
      tok(' ', 'punct', 6.12, 6.14),
      tok('atimu', 'strGold', 6.14, 7.74, { hero: 1.38, snapIn: true }),
      tok('";', 'brGold', 7.74, 7.86),
    ],
  },
  {
    num: '04', indent: 2, cursorColor: '#2dd4bf',
    tooltip: {
      colStart: 8, text: 'Kanggo: ', typeText: 'aku',
      t0: 8.20, t1: 10.80,
      borderCol: '#2dd4bf', typeCol: '#fbbf24',
    },
    tokens: [
      tok('const ', 'kw', 7.74, 8.05),
      tok('Kanggo', 'fn', 8.05, 9.20, { hero: 1.25 }),
      tok(' = ', 'punct', 9.20, 9.35),
      tok('"aku"', 'strGreen', 9.35, 11.48, {
        hero: 1.30, selectAt: 9.50, selectUntil: 11.20,
        selectCol: '#2dd4bf',
      }),
      tok(';', 'brGold', 11.48, 11.60),
    ],
  },
  { num: '05', blank: true, indent: 0, tokens: [] },
  {
    num: '06', indent: 2, cursorColor: '#fbbf24',
    autocomplete: {
      anchorChar: 14,
      tOpen: 12.20,
      tSelect: 12.70,
      tAccept: 13.12,
      items: [
        { kind: 'ƒ', color: '#fbbf24', label: 'wedi', sig: 'word' },
        { kind: '□', color: '#2dd4bf', label: 'yen', sig: 'word' },
        { kind: '◇', color: '#fb7185', label: 'dadi', sig: 'word' },
      ],
    },
    tokens: [
      tok('const choice = ', 'kw', 12.05, 12.27),
      tok('Maju', 'fn', 12.28, 12.98, { hero: 1.35 }),
      tok(' ', 'punct', 12.98, 13.00),
      tok('wedi', 'danger', 13.00, 13.42, { hero: 1.25 }),
      tok(' ', 'punct', 13.42, 13.44),
      tok('yen', 'obj', 13.44, 13.62),
      tok(' ', 'punct', 13.62, 13.64),
      tok('ra', 'orange', 13.64, 14.08),
      tok(' ', 'punct', 14.08, 14.10),
      tok('dadi', 'strGold', 14.10, 15.68, {
        hero: 1.40, snapIn: true, selectAt: 14.20,
        selectUntil: 15.50, selectCol: '#2dd4bf',
      }),
      tok('";', 'brGold', 15.68, 15.69),
    ],
  },
  {
    num: '07', indent: 2, cursorColor: '#ff4d6d',
    tokens: [
      tok('throw ', 'kw', 15.70, 15.88),
      tok('Mundur', 'danger', 15.88, 16.25, { hero: 1.25 }),
      tok(' ', 'punct', 16.25, 16.27),
      tok('mengko', 'obj', 16.27, 16.84),
      tok(' ', 'punct', 16.84, 16.86),
      tok('mesti', 'fn', 16.86, 17.46, {
        selectAt: 16.95, selectUntil: 17.90, selectCol: '#2dd4bf',
      }),
      tok(' ', 'punct', 17.46, 17.48),
      tok('getun', 'strGold', 17.48, 18.44, { hero: 1.38, snapIn: true }),
      tok('";', 'brGold', 18.44, 18.56),
    ],
  },
  {
    num: '08', indent: 2, cursorColor: '#2dd4bf',
    tooltip: {
      colStart: 10, text: 'Rapenak: ', typeText: 'rapenak',
      t0: 19.20, t1: 22.00,
      borderCol: '#fbbf24', typeCol: '#fb7185',
    },
    tokens: [
      tok('const ', 'kw', 18.85, 19.05),
      tok('Rapenak', 'fn', 19.05, 19.74, { hero: 1.28 }),
      tok(' = ', 'punct', 19.74, 19.82),
      tok('"rapenak"', 'strGreen', 19.82, 20.98, {
        hero: 1.30, selectAt: 19.90, selectUntil: 21.50,
        selectCol: '#2dd4bf',
      }),
      tok(';', 'brGold', 20.98, 21.10),
    ],
  },
  {
    num: '09', indent: 2, cursorColor: '#34d399',
    tokens: [
      tok('while (waiting) ', 'kw', 20.98, 21.15),
      tok('Rasane', 'orange', 21.15, 23.04, { hero: 1.32 }),
      tok(' ', 'punct', 23.04, 23.06),
      tok('ra', 'obj', 23.06, 23.50),
      tok(' ', 'punct', 23.50, 23.52),
      tok('penak', 'danger', 23.52, 24.08, {
        hero: 1.40, snapIn: true, selectAt: 23.55,
        selectUntil: 24.30, selectCol: '#2dd4bf',
      }),
      tok('";', 'brGold', 24.08, 24.20),
    ],
  },
  { num: '10', blank: true, indent: 0, tokens: [] },
  {
    num: '11', indent: 2, cursorColor: '#34d399',
    liveReplace: {
      colStart: 12,
      oldText: '"Rino"',
      oldColor: 'orange',
      tOldStart: 23.60,
      tOldEnd: 24.00,
      tSelectStart: 24.02,
      tReplaceAt: 24.08,
    },
    tokens: [
      tok('Rino(', 'fn', 24.08, 25.94, { hero: 1.30 }),
      tok('wengi', 'obj', 25.96, 27.30),
      tok(' ', 'punct', 27.30, 27.32),
      tok('tansah', 'fn', 27.32, 28.28, {
        selectAt: 27.40, selectUntil: 28.80, selectCol: '#2dd4bf',
      }),
      tok(' ', 'punct', 28.28, 28.30),
      tok('kethok-kethoken', 'strGold', 28.30, 30.36, {
        hero: 1.48, snapIn: true,
      }),
      tok('";', 'brGold', 30.36, 30.48),
    ],
  },
  {
    num: '12', indent: 2, cursorColor: '#fbbf24',
    tokens: [
      tok('await ', 'kw', 30.36, 30.50),
      tok('Marang', 'fn', 30.50, 31.18, { hero: 1.25 }),
      tok(' ', 'punct', 31.18, 31.20),
      tok('sliramu', 'obj', 31.20, 32.50, {
        selectAt: 31.30, selectUntil: 32.80, selectCol: '#2dd4bf',
      }),
      tok(' ', 'punct', 32.50, 32.52),
      tok('Dahlia', 'strGold', 32.52, 33.40, { hero: 1.45, snapIn: true }),
      tok('";', 'brGold', 33.40, 33.52),
    ],
  },
  {
    num: '13', indent: 2, cursorColor: '#fb7185',
    tokens: [
      tok('switch (feeling) ', 'kw', 34.10, 34.25),
      tok('Kembangku', 'orange', 34.25, 35.42, { hero: 1.35 }),
      tok(' ', 'punct', 35.42, 35.56),
      tok('Dahlia', 'strGold', 35.56, 37.70, {
        hero: 1.50, snapIn: true, selectAt: 35.70,
        selectUntil: 37.50, selectCol: '#2dd4bf',
      }),
      tok('";', 'brGold', 37.70, 37.82),
    ],
  },
  {
    num: '14', indent: 2, cursorColor: '#2dd4bf',
    tokens: [
      tok('Panyuwunku(', 'fn', 37.70, 39.44),
      tok('mugo', 'obj', 39.68, 40.28),
      tok(' ', 'punct', 40.28, 40.30),
      tok('gandeng', 'teal', 40.30, 41.62, {
        selectAt: 40.40, selectUntil: 41.90, selectCol: '#2dd4bf',
      }),
      tok(' ', 'punct', 41.62, 41.64),
      tok('tanganmu', 'strGold', 41.64, 42.74, { hero: 1.45, snapIn: true }),
      tok('";', 'brGold', 42.74, 42.86),
    ],
  },
  {
    num: '15', indent: 2, cursorColor: '#ff4d6d',
    ghostText: {
      colStart: 24, text: 'Dahlia sayangku");',
      tGhostStart: 46.00, tAccept: 46.42,
    },
    tokens: [
      tok('try ', 'kw', 42.74, 42.90),
      tok('Nganti', 'fn', 42.90, 43.45, { hero: 1.28 }),
      tok(' ', 'punct', 43.45, 43.47),
      tok('tekane', 'obj', 43.47, 44.66),
      tok(' ', 'punct', 44.66, 44.68),
      tok('matiku', 'danger', 44.68, 45.82, {
        hero: 1.48, snapIn: true, selectAt: 44.80,
        selectUntil: 46.00, selectCol: '#2dd4bf',
      }),
      tok('";', 'brGold', 45.82, 45.94),
    ],
  },
  {
    num: '16', indent: 2, cursorColor: '#fbbf24',
tokens: [
  tok('finally ', 'kw', 46.42, 46.55),
  tok('Dahlia', 'strGold', 46.55, 47.78, { hero: 1.55, snapIn: true }),
  tok(' ', 'punct', 47.78, 47.80),
  tok('sayangku', 'danger', 47.80, 49.12, {
    hero: 1.60, selectAt: 47.90, selectUntil: 49.30,
    selectCol: '#2dd4bf',
  }),
  tok(' ♥♥', 'danger', 49.13, 50.42, {
    hero: 1.35, snapIn: true,
  }),
  tok('";', 'brGold', 50.42, 50.42),
],
  },
  {
    num: '17', indent: 0, cursorColor: '#ff6b35',
tokens: [
  tok('}', 'brViolet', 50.70, 50.85),
],
  },
];


export const CAMERA_SHOTS = [
  // ACT I — Intro dan pembuka
  { t: 0.00, dist: 760, yaw: -0.34, pitch: 0.18, roll: -0.06, fov: 44, trackX: 0.28, panBiasX: 18, panBiasY: -40, curve: 'snapOut' },
  { t: 1.41, dist: 245, yaw: -0.38, pitch: -0.04, roll: -0.09, fov: 40, trackX: 0.94, panBiasX: 16, panBiasY: 4, curve: 'float' },
  { t: 4.38, dist: 218, yaw: 0.24, pitch: -0.06, roll: 0.07, fov: 45, trackX: 0.96, panBiasX: 12, panBiasY: 2, curve: 'zolly' },
  { t: 6.05, dist: 248, yaw: -0.30, pitch: 0.02, roll: -0.06, fov: 43, trackX: 0.93, panBiasX: 14, panBiasY: 3, curve: 'float' },
  { t: 7.74, dist: 260, yaw: -0.44, pitch: 0.04, roll: -0.10, fov: 39, trackX: 0.92, panBiasX: 18, panBiasY: 0, curve: 'whip' },

  // ACT II — Konflik dan dinamika
  { t: 10.45, dist: 560, yaw: 0.22, pitch: 0.14, roll: 0.04, fov: 42, trackX: 0.40, panBiasX: 0, panBiasY: -24, curve: 'snapOut' },
  { t: 12.28, dist: 262, yaw: -0.40, pitch: -0.02, roll: -0.09, fov: 41, trackX: 0.90, panBiasX: 16, panBiasY: -8, curve: 'whip' },
  { t: 12.60, dist: 365, yaw: -0.22, pitch: 0.04, roll: -0.04, fov: 42, trackX: 0.78, panBiasX: 26, panBiasY: -34, curve: 'float' },
  { t: 14.10, dist: 250, yaw: 0.32, pitch: -0.04, roll: 0.07, fov: 44, trackX: 0.93, panBiasX: 14, panBiasY: 3, curve: 'whip' },
  { t: 15.70, dist: 228, yaw: -0.36, pitch: -0.05, roll: -0.08, fov: 44, trackX: 0.94, panBiasX: 16, panBiasY: 2, curve: 'float' },
  { t: 17.30, dist: 250, yaw: 0.30, pitch: -0.04, roll: 0.07, fov: 44, trackX: 0.93, panBiasX: 14, panBiasY: 3, curve: 'whip' },
  { t: 18.92, dist: 258, yaw: 0.38, pitch: 0.04, roll: 0.09, fov: 40, trackX: 0.92, panBiasX: 14, panBiasY: 2, curve: 'whip' },
  { t: 20.98, dist: 222, yaw: -0.32, pitch: -0.07, roll: -0.08, fov: 46, trackX: 0.95, panBiasX: 16, panBiasY: 4, curve: 'zolly' },
  { t: 22.50, dist: 250, yaw: -0.30, pitch: 0.03, roll: -0.06, fov: 43, trackX: 0.93, panBiasX: 14, panBiasY: 3, curve: 'float' },

  // ACT III — Perubahan suasana
  { t: 24.08, dist: 570, yaw: -0.24, pitch: 0.15, roll: -0.04, fov: 42, trackX: 0.36, panBiasX: 10, panBiasY: -20, curve: 'snapOut' },
  { t: 26.50, dist: 254, yaw: 0.42, pitch: -0.03, roll: 0.09, fov: 40, trackX: 0.93, panBiasX: 14, panBiasY: 2, curve: 'whip' },
  { t: 28.30, dist: 224, yaw: -0.32, pitch: -0.06, roll: -0.08, fov: 47, trackX: 0.95, panBiasX: 16, panBiasY: 4, curve: 'zolly' },
  { t: 30.36, dist: 252, yaw: 0.36, pitch: -0.04, roll: 0.09, fov: 41, trackX: 0.94, panBiasX: 12, panBiasY: 4, curve: 'whip' },
  { t: 32.52, dist: 214, yaw: -0.26, pitch: -0.09, roll: -0.07, fov: 49, trackX: 0.96, panBiasX: 16, panBiasY: 8, curve: 'zolly' },
  { t: 34.10, dist: 268, yaw: -0.22, pitch: -0.04, roll: -0.05, fov: 40, trackX: 0.90, panBiasX: 12, panBiasY: 2, curve: 'float' },
  { t: 35.90, dist: 250, yaw: 0.30, pitch: -0.04, roll: 0.07, fov: 44, trackX: 0.93, panBiasX: 14, panBiasY: 3, curve: 'whip' },

  // ACT IV — Klimaks emosional
  { t: 37.70, dist: 570, yaw: 0.20, pitch: 0.14, roll: 0.04, fov: 43, trackX: 0.38, panBiasX: 8, panBiasY: -22, curve: 'snapOut' },
  { t: 40.28, dist: 248, yaw: -0.34, pitch: -0.05, roll: -0.08, fov: 42, trackX: 0.92, panBiasX: 14, panBiasY: 2, curve: 'whip' },
  { t: 42.74, dist: 224, yaw: 0.30, pitch: -0.06, roll: 0.08, fov: 46, trackX: 0.95, panBiasX: 16, panBiasY: 4, curve: 'zolly' },

  // FINAL — Terminal dive
  { t: 44.55, dist: 268, yaw: -0.22, pitch: -0.04, roll: -0.05, fov: 40, trackX: 0.20, panBiasX: -48, panBiasY: -80, curve: 'whip' },
  { t: 46.42, dist: 280, yaw: 0.14, pitch: -0.02, roll: 0.03, fov: 42, trackX: 0.70, panBiasX: -28, panBiasY: 12, curve: 'float' },
  { t: 48.20, dist: 280, yaw: -0.18, pitch: -0.03, roll: -0.04, fov: 41, trackX: 0.70, panBiasX: -36, panBiasY: 12, curve: 'float' },
  { t: 49.70, dist: 280, yaw: 0.10, pitch: -0.02, roll: 0.02, fov: 42, trackX: 0.70, panBiasX: -24, panBiasY: 12, curve: 'float' },
];

