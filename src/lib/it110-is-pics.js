// IT 110 "Information systems and system development" pictures (chat 73).
// Same clean doodle kit as the security lessons (it110-sec-pics.js). Made-up names only: SariMart, DOrSU-like "the university".
import { B, T, R, ARROW, svgWrap } from './it110-illus.js';
import { L, C, P, GLOSS, blob, ground, spark, dot, person2, laptop2, phone2, server2, check, label, router2, bubble, envelope2 } from './it110-sec-pics.js';

/* ---------- small pieces ---------- */
const SOFT = '#f1f4f8';
// a person with long hair (same as in it110-threat-pics.js)
const girl = (x, y, s = 1, o = {}) => P(`M${x - 18 * s} ${y + 14 * s} Q${x - 22 * s} ${y + 40 * s} ${x - 16 * s} ${y + 50 * s} L${x + 16 * s} ${y + 50 * s} Q${x + 22 * s} ${y + 40 * s} ${x + 18 * s} ${y + 14 * s} Z`, o.hair ?? B.hair, B.ink, 1.8) + person2(x, y, s, o);
const stHead = (x, y, n, txt, c = B.orange) => C(x + 12, y + 12, 12, c, B.ink, 1.8) + T(x + 12, y + 17, String(n), { size: 13, c: '#fff' }) + T(x + 32, y + 17.5, txt, { size: 15, w: 800, a: 'start', c: B.ink });
const panel = (x, y, w, h, f = SOFT) => R(x, y, w, h, { r: 14, f, s: 'none', sw: 0 });
const desk = (x, y, w, leg = 30) => R(x, y, w, 8, { r: 3, f: '#c8a27a', sw: 1.6 }) + L(x + 10, y + 8, x + 10, y + 8 + leg, B.ink, 2) + L(x + w - 10, y + 8, x + w - 10, y + 8 + leg, B.ink, 2);
const counter = (x, y, w, h) => R(x, y, w, h, { r: 3, f: '#d8b48a', sw: 2 }) + R(x - 4, y - 6, w + 8, 8, { r: 3, f: '#c8a27a', sw: 1.8 });
const winTitle = (x, y, w, title, f = '#e4e9f1') => R(x, y, w, 24, { r: 8, f, sw: 2 }) + `<rect x="${x + 1}" y="${y + 14}" width="${w - 2}" height="10" fill="${f}"/>` + [0, 1, 2].map((k) => C(x + 12 + k * 10, y + 12, 3, ['#e06c5a', '#eeb04a', '#5fae6b'][k], 'none', 0)).join('') + T(x + w / 2 + 14, y + 16.5, title, { size: 12, w: 700, c: B.soft });
const tag = (x, y, t, o = {}) => T(x, y, t, { size: o.size ?? 12, w: o.w ?? 700, a: o.a ?? 'middle', c: o.c ?? B.soft });
// a desktop monitor; content(x, y, w, h) draws inside the screen
const monitor = (x, y, w = 80, content = null, screen = '#e8f0fb') => {
  const h = w * 0.62;
  let g = R(x, y, w, h, { r: 4, f: '#2b3446', sw: 2 }) + R(x + 4, y + 4, w - 8, h - 8, { r: 2, f: screen, s: 'none', sw: 0 });
  if (content) g += content(x + 4, y + 4, w - 8, h - 8);
  g += P(`M${x + w * 0.6} ${y + 4} L${x + w * 0.74} ${y + 4} L${x + w * 0.5} ${y + h - 4} L${x + w * 0.36} ${y + h - 4} Z`, 'rgba(255,255,255,0.16)', 'none', 0);
  return g + L(x + w / 2, y + h, x + w / 2, y + h + 8, B.ink, 3) + R(x + w / 2 - 15, y + h + 7, 30, 5, { r: 2, f: '#c8ced8', sw: 1.6 });
};
// a printer with a page coming out
const printer = (x, y, w = 56) => R(x + 8, y - 12, w - 16, 14, { r: 2, f: '#fff', sw: 1.6 }) + R(x, y, w, w * 0.42, { r: 6, f: '#d9dee6', sw: 2 }) + R(x + 6, y + w * 0.42 - 9, w - 12, 5, { r: 2, f: '#3b4659', s: 'none', sw: 0 }) + C(x + w - 9, y + 8, 2.4, B.green, 'none', 0) + L(x + 12, y - 6, x + w - 14, y - 6, '#c9d2df', 1.6);
// a database cylinder
const dbCyl = (x, y, w = 50, h = 56, f = '#dfe9f6') => {
  const ry = w * 0.18;
  return P(`M${x} ${y} L${x} ${y + h} A${w / 2} ${ry} 0 0 0 ${x + w} ${y + h} L${x + w} ${y}`, '#c9d8ee', B.ink, 2) + P(`M${x} ${y + h * 0.36} A${w / 2} ${ry} 0 0 0 ${x + w} ${y + h * 0.36} M${x} ${y + h * 0.7} A${w / 2} ${ry} 0 0 0 ${x + w} ${y + h * 0.7}`, 'none', B.ink, 1.5)
    + `<ellipse cx="${x + w / 2}" cy="${y}" rx="${w / 2}" ry="${ry}" fill="${f}" stroke="${B.ink}" stroke-width="2"/>`;
};
// a cloud shape
const cloud = (x, y, w = 70, f = '#eef3fb') => { const s = w / 70; return P(`M${x + 14 * s} ${y + 34 * s} Q${x} ${y + 34 * s} ${x + 2 * s} ${y + 22 * s} Q${x + 4 * s} ${y + 12 * s} ${x + 16 * s} ${y + 14 * s} Q${x + 20 * s} ${y} ${x + 36 * s} ${y + 2 * s} Q${x + 50 * s} ${y + 2 * s} ${x + 54 * s} ${y + 14 * s} Q${x + 70 * s} ${y + 14 * s} ${x + 68 * s} ${y + 26 * s} Q${x + 66 * s} ${y + 34 * s} ${x + 56 * s} ${y + 34 * s} Z`, f, B.ink, 2); };
// a small form / paper with lines (x, y top-left)
const paper = (x, y, w = 34, h = 44, f = '#fff', title = '') => {
  let g = R(x, y, w, h, { r: 2, f, sw: 1.6 });
  if (title) g += R(x + 4, y + 4, w - 8, 6, { r: 1, f: '#f6c9a8', s: 'none', sw: 0 });
  for (let k = 0; k < 4; k++) if (y + 15 + k * 7 < y + h - 3) g += L(x + 5, y + 15 + k * 7, x + w - 5 - (k % 2) * 6, y + 15 + k * 7, '#c9d2df', 2);
  return g;
};
// a stack of folders
const folders = (x, y, n = 4) => { let g = ''; for (let k = n - 1; k >= 0; k--) g += R(x + k * 3, y - k * 7, 46, 14, { r: 2, f: ['#f2c14e', '#e8a33d', '#f2c14e', '#e8a33d', '#f2c14e'][k % 5], s: B.ink, sw: 1.4 }); return g; };
// a wall clock
const clock = (x, y, r, h1, m1) => C(x, y, r, '#fff', B.ink, 2) + L(x, y, x + Math.sin(h1) * r * 0.5, y - Math.cos(h1) * r * 0.5, B.ink, 2.4) + L(x, y, x + Math.sin(m1) * r * 0.78, y - Math.cos(m1) * r * 0.78, B.ink, 1.8) + C(x, y, 1.8, B.ink, 'none', 0);
// a numbered pill marker
const numDot = (x, y, n, f = B.blue) => C(x, y, 11, f, B.ink, 1.6) + T(x, y + 4.5, String(n), { size: 12, c: '#fff' });
const lead = (x1, y1, x2, y2, c = '#9aa6b8') => L(x1, y1, x2, y2, c, 1.4) + C(x2, y2, 2.6, c, 'none', 0);
// a bag of rice
const riceBag = (x, y, s = 1) => P(`M${x} ${y + 6 * s} Q${x + 14 * s} ${y} ${x + 28 * s} ${y + 6 * s} L${x + 30 * s} ${y + 40 * s} Q${x + 14 * s} ${y + 44 * s} ${x - 2 * s} ${y + 40 * s} Z`, '#f4efe2', B.ink, 1.8) + R(x + 4 * s, y + 16 * s, 20 * s, 12 * s, { r: 2, f: B.green, s: 'none', sw: 0 }) + T(x + 14 * s, y + 25 * s, 'RICE', { size: 6.5 * s, c: '#fff' }) + T(x + 14 * s, y + 36 * s, '5 kg', { size: 6 * s, w: 700, c: B.soft });
// bar chart inside a box
const bars = (x, y, w, h, vals, cols, hi = -1) => {
  const n = vals.length, bw = (w - (n + 1) * 5) / n, mx = Math.max(...vals);
  let g = L(x, y + h, x + w, y + h, '#9aa6b8', 1.2);
  vals.forEach((v, k) => { const bh = (v / mx) * (h - 4); g += R(x + 5 + k * (bw + 5), y + h - bh, bw, bh, { r: 1.5, f: k === hi ? cols[1] : cols[0], s: 'none', sw: 0 }); });
  return g;
};

/* ================= DEFINITION DOODLES (160 x 120) ================= */
export function isDef(kind) {
  if (kind === 'data' || kind === 'info' || kind === 'is') return isDefDet(kind); // chat 79: detailed versions
  if (DET_KINDS.includes(kind)) return isDefDet2(kind);
  let b = '', alt = '';
  if (kind === 'data') {
    // loose, unsorted facts: enrollment slips with single values on them
    b = blob(80, 62, 70, 50, '#e3ecf8') + ground(80, 113, 62);
    const cards = [[12, 20, '2026-0142', -8], [98, 14, 'BSIT', 6], [24, 56, '1A', 4], [74, 52, 'Cruz, Ana', -5], [42, 84, '21 units', 3]];
    cards.forEach(([x, y, t, a]) => { const w = t.length * 6.4 + 16; b += `<g transform="rotate(${a} ${x + w / 2} ${y + 11})">` + R(x, y, w, 22, { r: 3, f: '#fff', sw: 1.6 }) + T(x + w / 2, y + 15, t, { size: 10.5, w: 700, c: B.ink, mono: true }) + '</g>'; });
    alt = 'Loose slips of paper, each with one fact on it: 2026-0142, BSIT, 1A, Cruz, Ana, and 21 units. They are data.';
  } else if (kind === 'info') {
    // the same facts, organized into a short report with meaning
    b = blob(80, 62, 70, 50, '#dcefe2') + ground(80, 113, 56);
    b += R(32, 14, 96, 94, { r: 6, f: '#fff', sw: 2 }) + R(32, 14, 96, 18, { r: 6, f: B.green, sw: 2 }) + `<rect x="33" y="26" width="94" height="6" fill="${B.green}"/>` + T(80, 27, 'BSIT 1A', { size: 10.5, c: '#fff' });
    b += T(80, 50, '44 of 45', { size: 15, c: B.ink }) + T(80, 63, 'slots filled', { size: 9.5, w: 700, c: B.soft });
    b += R(42, 72, 76, 8, { r: 4, f: '#e1e6ee', s: 'none', sw: 0 }) + R(42, 72, 74, 8, { r: 4, f: B.amber, s: 'none', sw: 0 });
    b += T(80, 98, '1 slot left', { size: 11, c: '#a64a1c' }) + check(130, 22, 0.9);
    alt = 'A short report card for BSIT 1A that says 44 of 45 slots are filled, with a bar that is almost full and the words 1 slot left. It is information.';
  } else if (kind === 'is') {
    // people + hardware/software + data + network working together
    b = blob(80, 62, 72, 50, '#e3ecf8') + ground(58, 113, 46);
    b += girl(40, 34, 0.62, { shirt: B.green }) + laptop2(52, 64, 50, (x, y, w, h) => R(x, y, w, 6, { r: 0, f: B.blue, s: 'none', sw: 0 }) + R(x + 3, y + 9, w - 6, 4, { r: 1, f: '#c9d8ee', s: 'none', sw: 0 }) + R(x + 3, y + 16, w * 0.5, 4, { r: 1, f: '#c9d8ee', s: 'none', sw: 0 }));
    b += cloud(96, 12, 50) + server2(124, 52, 26, 46) + dbCyl(98, 70, 22, 26);
    b += P('M104 64 Q100 52 108 40', 'none', B.blue, 1.8) + P('M136 48 L132 38', 'none', B.blue, 1.8) + dot(104, 64, 2.4, B.blue) + dot(136, 48, 2.4, B.blue);
    alt = 'A student uses a laptop that is connected through the Internet cloud to a server and a database. People, hardware, software, data, and a network work together.';
  } else if (DEF2[kind]) {
    [b, alt] = DEF2[kind]();
  }
  return svgWrap(160, 120, alt, b).replace('class="clean"', 'class="clean def-pic"');
}

/* ================= PART 1 + PART 2 + Part 3 screens: detailed pictures (chat 79) live in it110-is-pics2.js ================= */
import { isDefDet, isDefDet2, DET_KINDS } from './it110-is-pics2.js';
export { dataInfoPic, enrollStoryPic, isPartsPic, levelsPic, saleStep, dssPic, officeMock, tpsMock, misMock, eisMock, erpMock, typesLevelsPic, erpStoryPic, cadPic, aiPic, analystPic, teamPic, sdlcCyclePic, canteenStep, conversionPic, phoenixPic, approachesPic, scrumStep, devopsPic, versionControlPic } from './it110-is-pics2.js';

/* ================= PART 3 AND PART 4 (chat 74) ================= */
// a receipt with a zigzag bottom edge (x, y top-left)
const receipt = (x, y, w, h, lines = []) => {
  let d = `M${x} ${y} L${x + w} ${y} L${x + w} ${y + h}`;
  const n = 6, st = w / n;
  for (let k = 0; k < n; k++) d += ` L${x + w - st * k - st / 2} ${y + h - 5} L${x + w - st * (k + 1)} ${y + h}`;
  let g = P(d + ' Z', '#fff', B.ink, 1.6);
  lines.forEach(([t, v, bold], k) => { g += T(x + 5, y + 14 + k * 12, t, { size: 9, w: bold ? 800 : 600, a: 'start', c: B.soft }) + (v ? T(x + w - 5, y + 14 + k * 12, v, { size: 9, w: 800, a: 'end', c: B.ink }) : ''); });
  return g;
};
// a pill with an acronym and a filled color
const sysPill = (x, y, t, f) => { const w = t.length * 9.5 + 22; return R(x, y - 15, w, 26, { r: 13, f, s: B.ink, sw: 1.6 }) + T(x + w / 2, y + 3.5, t, { size: 13.5, c: '#fff' }); };
// a calendar page
const calendar = (x, y, w = 36, day = '15') => R(x, y, w, w * 0.95, { r: 4, f: '#fff', sw: 1.8 }) + R(x, y, w, w * 0.3, { r: 4, f: '#e06c5a', sw: 1.8 }) + `<rect x="${x + 1}" y="${y + w * 0.22}" width="${w - 2}" height="${w * 0.08}" fill="#e06c5a"/>` + T(x + w / 2, y + w * 0.25, 'MON', { size: w * 0.2, c: '#fff' }) + T(x + w / 2, y + w * 0.78, day, { size: w * 0.38, c: B.ink });
// a small bottle (soy sauce or oil)
const bottle = (x, y, f, cap = '#c0392b', s = 1) => R(x + 7 * s, y, 8 * s, 7 * s, { r: 1.5, f: cap, sw: 1.4 }) + P(`M${x + 6 * s} ${y + 7 * s} L${x + 16 * s} ${y + 7 * s} L${x + 18 * s} ${y + 14 * s} L${x + 20 * s} ${y + 18 * s} L${x + 20 * s} ${y + 44 * s} Q${x + 20 * s} ${y + 46 * s} ${x + 18 * s} ${y + 46 * s} L${x + 4 * s} ${y + 46 * s} Q${x + 2 * s} ${y + 46 * s} ${x + 2 * s} ${y + 44 * s} L${x + 2 * s} ${y + 18 * s} L${x + 4 * s} ${y + 14 * s} Z`, f, B.ink, 1.6) + R(x + 4 * s, y + 24 * s, 14 * s, 12 * s, { r: 1.5, f: '#fff', s: 'none', sw: 0 });
// a tray of eggs
const eggs = (x, y, s = 1) => { let g = R(x, y + 14 * s, 44 * s, 14 * s, { r: 3, f: '#d8c3a5', sw: 1.6 }); for (let k = 0; k < 3; k++) g += `<ellipse cx="${x + (8 + k * 14) * s}" cy="${y + 10 * s}" rx="${6 * s}" ry="${8 * s}" fill="#fbf3e4" stroke="${B.ink}" stroke-width="1.5"/>`; return g; };

const DEF2 = {
  office: () => {
    let b = blob(80, 62, 70, 50, '#e3ecf8') + ground(72, 113, 58);
    b += laptop2(22, 44, 76, (x, y, w, h) => R(x, y, w, 7, { r: 0, f: B.blue, s: 'none', sw: 0 }) + R(x + 8, y + 11, w - 16, h - 13, { r: 1, f: '#fff', s: 'none', sw: 0 }) + [0, 1, 2, 3].map((k) => R(x + 12, y + 15 + k * 6, w - 24 - (k % 2) * 10, 2.6, { r: 1, f: '#c9d2df', s: 'none', sw: 0 })).join(''));
    b += envelope2(104, 22, 40, 27) + calendar(110, 62, 36, '15');
    return [b, 'A laptop with a document open, an email envelope, and a calendar page. They stand for everyday office work.'];
  },
  tps: () => {
    let b = blob(80, 62, 70, 50, '#fbe2d2') + ground(80, 113, 62);
    b += monitor(12, 26, 80, (x, y, w, h) => R(x, y, w, 9, { r: 0, f: B.orange, s: 'none', sw: 0 }) + T(x + w / 2, y + 7.3, 'POS', { size: 7, c: '#fff' }) + T(x + 4, y + 21, 'Rice 5 kg', { size: 7.5, w: 700, a: 'start', c: B.ink }) + T(x + w - 4, y + 21, '₱320', { size: 7.5, w: 800, a: 'end', c: B.ink }) + L(x + 4, y + 26, x + w - 4, y + 26, '#c9d2df', 1) + T(x + w - 4, y + 36, 'Saved', { size: 7.5, w: 800, a: 'end', c: B.green }));
    b += receipt(100, 20, 52, 78, [['SariMart', '', true], ['Rice', '320'], ['Total', '320', true]]);
    return [b, 'A point-of-sale screen shows Rice 5 kg, 320 pesos, saved, next to a printed receipt. A transaction processing system records each sale like this.'];
  },
  mis: () => {
    let b = blob(80, 62, 70, 50, '#e3ecf8') + ground(80, 113, 56);
    b += R(34, 12, 92, 98, { r: 5, f: '#fff', sw: 2 }) + R(34, 12, 92, 18, { r: 5, f: B.blue, sw: 2 }) + `<rect x="35" y="24" width="90" height="6" fill="${B.blue}"/>` + T(80, 25.5, 'Weekly report', { size: 9.5, c: '#fff' });
    [['Rice', '412'], ['Oil', '198'], ['Eggs', '305']].forEach(([n, v], k) => { b += T(44, 46 + k * 14, n, { size: 9.5, w: 700, a: 'start', c: B.soft }) + T(116, 46 + k * 14, v, { size: 9.5, w: 800, a: 'end', c: B.ink }) + L(42, 50 + k * 14, 118, 50 + k * 14, '#eef1f5', 1); });
    b += R(40, 82, 80, 20, { r: 4, f: '#fdeee9', s: B.red, sw: 1.2 }) + T(80, 96, 'Sugar is low', { size: 9.5, c: B.red });
    return [b, 'A printed weekly report with sales of rice, oil, and eggs, and a red line that says sugar is low. A management information system gives managers regular reports like this.'];
  },
  dss: () => {
    let b = blob(80, 62, 70, 50, '#dcefe2') + ground(80, 113, 60);
    b += R(18, 30, 124, 78, { r: 6, f: '#fff', sw: 2 }) + winTitle(18, 30, 124, '');
    b += L(28, 96, 132, 96, '#9aa6b8', 1.2) + P('M30 90 L56 84 L82 80', 'none', B.blue, 2.4) + P('M82 80 L106 70 L130 60', 'none', B.green, 2.4) + P('M82 80 L106 84 L130 86', 'none', '#b7bfcc', 2.2);
    b += C(82, 80, 3, B.blue, 'none', 0) + C(130, 60, 3, B.green, 'none', 0) + C(130, 86, 3, '#b7bfcc', 'none', 0);
    b += bubble(64, 4, 82, 22, 92, 32) + T(105, 19.5, 'What if...?', { size: 11, c: B.ink });
    return [b, 'A screen with a line chart that splits into two possible future lines, and a speech bubble that asks What if? A decision support system helps compare choices like this.'];
  },
  eis: () => {
    let b = blob(80, 62, 70, 50, '#e3ecf8') + ground(80, 113, 60);
    b += R(20, 18, 120, 86, { r: 8, f: '#1f2a3d', sw: 2 });
    [['Sales', '+12%', '#7fd1a0'], ['Stores', '12', '#e8f0fb'], ['Costs', '-3%', '#f2b8a0']].forEach(([n, v, c], k) => { const x = 28 + k * 37; b += R(x, 26, 32, 30, { r: 4, f: '#2b3a55', s: 'none', sw: 0 }) + T(x + 16, 38, n, { size: 7.5, w: 700, c: '#8fb0dc' }) + T(x + 16, 51, v, { size: 10, c }); });
    b += P('M30 94 L52 88 L74 84 L96 76 L118 70 L132 64', 'none', '#7fd1a0', 2.6) + L(28, 98, 134, 98, '#56607a', 1);
    return [b, 'A dark dashboard screen with three key numbers, sales up 12 percent, 12 stores, and costs down 3 percent, above a rising line. An executive information system shows the big picture like this.'];
  },
  erp: () => {
    let b = blob(80, 62, 72, 50, '#e3ecf8') + ground(80, 113, 62);
    const deps = [[14, 18, 'Finance'], [104, 18, 'HR'], [14, 84, 'Sales'], [104, 84, 'Stock']];
    deps.forEach(([x, y, t]) => { b += L(x + 21, y + 10, 80, 60, B.blue, 1.8); });
    deps.forEach(([x, y, t]) => { b += R(x, y, 42, 20, { r: 5, f: '#fff', s: B.ink, sw: 1.6 }) + T(x + 21, y + 14, t, { size: 9.5, c: B.ink }); });
    b += dbCyl(62, 44, 36, 34);
    return [b, 'Four departments, Finance, HR, Sales, and Stock, are all connected to one shared database in the middle. This is the main idea of an enterprise resource planning system.'];
  },
  cad: () => {
    let b = blob(80, 62, 70, 50, '#e3ecf8') + ground(80, 113, 62);
    b += monitor(14, 22, 80, (x, y, w, h) => R(x, y, w, h, { r: 0, f: '#20304a', s: 'none', sw: 0 }) + P(`M${x + 18} ${y + 32} L${x + 18} ${y + 18} L${x + 34} ${y + 10} L${x + 56} ${y + 18} L${x + 56} ${y + 32} L${x + 40} ${y + 40} Z M${x + 18} ${y + 18} L${x + 40} ${y + 26} L${x + 56} ${y + 18} M${x + 40} ${y + 26} L${x + 40} ${y + 40}`, 'none', '#7fc8ff', 1.4));
    // 3D printer
    b += R(102, 30, 46, 64, { r: 3, f: 'none', sw: 2 }) + L(102, 44, 148, 44, B.ink, 2) + R(118, 44, 14, 9, { r: 2, f: B.amber, sw: 1.4 }) + P('M125 53 L125 58', 'none', B.ink, 1.6);
    b += R(108, 82, 34, 6, { r: 1, f: '#c8ced8', sw: 1.4 }) + P('M116 82 L116 70 L124 66 L134 70 L134 82 Z', '#7fc8ff', B.ink, 1.4);
    return [b, 'A computer screen shows a 3D drawing of a block, and a 3D printer next to it prints the same block. These are computer-aided design and manufacturing.'];
  },
  ai: () => {
    let b = blob(80, 62, 70, 50, '#ece4f6') + ground(80, 113, 56);
    b += phone2(52, 14, 56, 98, (x, y, w, h) => R(x + w - 34, y + 4, 30, 14, { r: 6, f: B.blue, s: 'none', sw: 0 }) + R(x + w - 30, y + 9, 22, 3, { r: 1.5, f: '#fff', s: 'none', sw: 0 }) + R(x + 3, y + 24, 36, 26, { r: 6, f: '#fff', s: '#c9d2df', sw: 1 }) + [0, 1, 2].map((k) => R(x + 7, y + 30 + k * 6, 26 - k * 6, 3, { r: 1.5, f: '#b9a6d9', s: 'none', sw: 0 })).join('') + R(x + w - 30, y + 56, 26, 12, { r: 6, f: B.blue, s: 'none', sw: 0 }));
    b += spark(34, 40, 1.4, '#8a6fb5') + spark(128, 30, 1, B.amber) + spark(126, 78, 1.2, '#8a6fb5');
    return [b, 'A phone with a chat between a person and an AI assistant, with sparkles around it. AI systems can answer questions and give suggestions.'];
  },
  analyst: () => {
    let b = blob(80, 62, 70, 50, '#fbe2d2') + ground(70, 113, 52);
    b += person2(60, 24, 0.82, { shirt: B.orange });
    b += R(84, 52, 46, 56, { r: 3, f: '#fff', sw: 1.8 }) + R(98, 48, 18, 7, { r: 2, f: '#c8ced8', sw: 1.4 });
    b += R(92, 62, 30, 9, { r: 2, f: B.blueWash, s: B.blue, sw: 1 }) + L(107, 71, 107, 77, B.blue, 1.2) + R(92, 77, 30, 9, { r: 2, f: B.greenWash, s: B.green, sw: 1 }) + L(107, 86, 107, 92, B.blue, 1.2) + R(92, 92, 30, 9, { r: 2, f: B.orangeWash, s: B.orange, sw: 1 });
    b += bubble(96, 6, 52, 24, 106, 38) + T(122, 22.5, 'Why?', { size: 12, c: B.ink });
    return [b, 'A systems analyst holds a clipboard with a small flowchart of a system and asks why. Systems analysts study what users need and plan the system.'];
  },
};



// a screen that shows one student's record with a status line (for erpStoryPic)
const recScreen = (x, y, w, office, status, good) => monitor(x, y, w, (sx, sy, sw, sh) => R(sx, sy, sw, 11, { r: 0, f: '#5a6b86', s: 'none', sw: 0 }) + T(sx + sw / 2, sy + 8.5, office, { size: 8, c: '#fff' }) + T(sx + 5, sy + 25, 'Ana Cruz', { size: 9.5, w: 800, a: 'start', c: B.ink }) + T(sx + 5, sy + 39, 'Fees', { size: 8.5, w: 700, a: 'start', c: B.soft }) + R(sx + sw - 42, sy + 30, 38, 13, { r: 6.5, f: good ? B.green : B.red, s: 'none', sw: 0 }) + T(sx + sw - 23, sy + 39.5, status, { size: 8, c: '#fff' }));




/* ================= PART 4 ================= */
// a person in an apron (canteen staff)
const apronPerson = (x, y, s, o = {}) => person2(x, y, s, o) + P(`M${x - 11 * s} ${y + 50 * s} L${x + 11 * s} ${y + 50 * s} L${x + 13 * s} ${y + 84 * s} L${x - 13 * s} ${y + 84 * s} Z`, '#fff', B.ink, 1.6) + L(x - 9 * s, y + 50 * s, x - 5 * s, y + 42 * s, B.ink, 1.4) + L(x + 9 * s, y + 50 * s, x + 5 * s, y + 42 * s, B.ink, 1.4);



/* Parts 5-6 (now Lesson 2 'System development', Parts 2-3) were redrawn in chat 80; they live in it110-is-pics2.js and are re-exported above. */
