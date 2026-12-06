// IT 110 "Information systems and system development": DETAILED pictures (chat 79, her feedback).
// She found the chat 73-75 doodles too simple and child-like. This kit draws adult proportions, real objects
// (POS terminal, barcode gun, server rack, filing cabinet, router) and true-to-life software screens.
// Self-contained (no imports), so it renders in the cloud with node + rsvg-convert. Made-up names only.

const INK = '#18233a', SOFT = '#3b4659', MUTED = '#6b7688', LINE = '#d5dbe4', WASH = '#f3f5f9';
const BLUE = '#275a9c', BLUE2 = '#3d73b8', BLUEW = '#e3ecf8', ORANGE = '#e27b3e', ORANGEW = '#fbe6d8', ORANGEI = '#a64a1c';
const GREEN = '#3f8a5a', GREENW = '#dcefe2', GREENI = '#2a6643', RED = '#b23a33', REDW = '#fbe3e0', AMBER = '#e9a83a', AMBERW = '#fbefd3';
const WOOD = '#c99a6b', WOOD2 = '#b0814f', WOODT = '#dcb284';
const FONT = 'Inter, system-ui, sans-serif';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------- primitives ---------- */
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-family="${o.mono ? 'IBM Plex Mono, monospace' : FONT}" font-size="${o.size ?? 13}" font-weight="${o.w ?? 600}" fill="${o.c ?? INK}" text-anchor="${o.a ?? 'start'}"${o.halo ? ` stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round"` : ''}>${esc(s)}</text>`;
const R = (x, y, w, h, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 0}" fill="${o.f ?? '#fff'}" stroke="${o.s ?? 'none'}" stroke-width="${o.sw ?? 1.5}"/>`;
const L = (x1, y1, x2, y2, c = INK, w = 1.5, dash = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const C = (x, y, r, f = '#fff', s = 'none', w = 1.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const E = (x, y, rx, ry, f = '#fff', s = 'none', w = 1.5) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const P = (d, f = 'none', s = INK, w = 1.5) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, s, body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
const clip = (id, x, y, w, h, r, body) => `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><g clip-path="url(#${id})">${body}</g>`;
const wrap = (w, h, alt, body) => `<svg class="clean det" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(alt)}">${body}</svg>`;
const ARR = (x1, y1, x2, y2, c = BLUE, w = 2.2) => {
  const a = Math.atan2(y2 - y1, x2 - x1), k = 8;
  const p = (s) => `${(x2 - k * Math.cos(a + s)).toFixed(1)} ${(y2 - k * Math.sin(a + s)).toFixed(1)}`;
  return P(`M${x1} ${y1} L${x2} ${y2} M${p(-0.5)} L${x2} ${y2} L${p(0.5)}`, 'none', c, w);
};
// a numbered label pill (used to name the parts of a scene)
const pill = (x, y, n, t, f = BLUE) => { const w = t.length * 7.6 + 40; return R(x, y, w, 26, { r: 13, f: '#fff', s: f, sw: 1.6 }) + C(x + 13, y + 13, 9.5, f) + T(x + 13, y + 17.5, String(n), { size: 11.5, w: 800, c: '#fff', a: 'middle' }) + T(x + 28, y + 17.5, t, { size: 13, w: 700 }); };
const pillW = (t) => t.length * 7.6 + 40;
const lead = (x1, y1, x2, y2, c = '#8a96a8') => L(x1, y1, x2, y2, c, 1.3) + C(x2, y2, 2.8, c);
// a strip of text at the bottom of a panel (decision or note)
const strip = (x, y, w, txt, kind = 'note') => {
  const f = { note: BLUEW, ok: GREENW, warn: ORANGEW }[kind], c = { note: '#1c4479', ok: GREENI, warn: ORANGEI }[kind];
  const lines = Array.isArray(txt) ? txt : [txt];
  return R(x, y, w, 14 + lines.length * 19, { r: 9, f }) + lines.map((s, k) => T(x + 14, y + 22 + k * 19, s, { size: 13.5, w: 700, c })).join('');
};
const head = (x, y, n, t, c = ORANGE) => C(x + 13, y + 13, 13, c) + T(x + 13, y + 18, String(n), { size: 13, w: 800, c: '#fff', a: 'middle' }) + T(x + 34, y + 18.5, t, { size: 16, w: 800 });

/* ---------- people (adult proportions; head top at 0,0; waist at y = 150) ---------- */
const shadeOf = (hex, k = 0.82) => { const n = parseInt(hex.slice(1), 16); const f = (v) => Math.round(v * k).toString(16).padStart(2, '0'); return '#' + f(n >> 16) + f((n >> 8) & 255) + f(n & 255); };
/**
 * o: shirt, hair, skin, hairStyle ('short' | 'long' | 'bun' | 'side'), top ('collar' | 'polo' | 'blazer' | 'tee'), inner (blazer shirt),
 * mood ('smile' | 'flat' | 'worried'), glasses, lanyard (color), arms ('desk' | 'side' | 'hold' | 'phone'), apron
 */
function person(o = {}) {
  const skin = o.skin ?? '#e6bc98', skinS = shadeOf(skin, 0.86), hair = o.hair ?? '#2a211c', shirt = o.shirt ?? '#3d73b8', shirtS = shadeOf(shirt);
  const hs = o.hairStyle ?? 'short', top = o.top ?? 'collar';
  let g = '';
  if (hs === 'long') g += P('M-17 12 Q-22 44 -21 70 Q-10 76 0 74 Q10 76 21 70 Q22 44 17 12 Z', hair, INK, 1.3);
  if (hs === 'bun') g += C(0, -3, 8, hair, INK, 1.3);
  // arms behind the torso edges (upper arms)
  const arms = o.arms ?? 'desk';
  g += P('M-30 47 Q-42 52 -44 68 L-46 116 Q-45 124 -37 124 L-33 122 L-31 72 Z', shirtS, INK, 1.4);
  g += P('M30 47 Q42 52 44 68 L46 116 Q45 124 37 124 L33 122 L31 72 Z', shirtS, INK, 1.4);
  // neck
  g += R(-6.5, 28, 13, 16, { r: 3, f: skin, s: INK, sw: 1.2 }) + P('M-6.5 33 Q0 39 6.5 33 L6.5 30 L-6.5 30 Z', skinS, 'none', 0);
  // torso
  g += P('M-9 40 L-28 45 Q-38 49 -39 62 L-36 150 L36 150 L39 62 Q38 49 28 45 L9 40 Z', shirt, INK, 1.5);
  g += P('M16 44 L28 45 Q38 49 39 62 L36 150 L24 150 Z', 'rgba(0,0,0,0.09)', 'none', 0);
  if (top === 'collar') g += P('M-9 40 L0 52 L-2 56 L-12 46 Z', '#fff', INK, 1.2) + P('M9 40 L0 52 L2 56 L12 46 Z', '#fff', INK, 1.2) + [62, 78, 94, 110].map((y) => C(0, y, 1.3, shadeOf(shirt, 0.6))).join('') + L(0, 54, 0, 148, shadeOf(shirt, 0.7), 1);
  if (top === 'polo') g += P('M-9 40 L-1 50 L-13 48 Z', shirt, INK, 1.2) + P('M9 40 L1 50 L13 48 Z', shirt, INK, 1.2) + L(0, 48, 0, 68, shadeOf(shirt, 0.6), 1.2) + C(0, 56, 1.3, '#fff') + C(0, 63, 1.3, '#fff');
  if (top === 'tee') g += P('M-9 40 Q0 50 9 40', 'none', INK, 1.2);
  if (top === 'blazer') {
    g += P('M-9 40 L0 58 L9 40 Z', o.inner ?? '#f4f1ea', INK, 1.2);
    g += P('M-9 40 L-3 66 L-16 56 L-12 48 Z', shadeOf(shirt, 0.88), INK, 1.2) + P('M9 40 L3 66 L16 56 L12 48 Z', shadeOf(shirt, 0.88), INK, 1.2) + L(0, 66, 0, 148, shadeOf(shirt, 0.6), 1.1) + C(-3, 92, 1.6, shadeOf(shirt, 0.55)) + C(-3, 112, 1.6, shadeOf(shirt, 0.55));
  }
  if (o.apron) g += P('M-20 62 L20 62 L24 150 L-24 150 Z', o.apron, INK, 1.3) + L(-20, 62, -9, 41, INK, 1.2) + L(20, 62, 9, 41, INK, 1.2) + R(-9, 86, 18, 12, { r: 2, f: 'rgba(255,255,255,0.35)', s: INK, sw: 1 });
  if (o.lanyard) g += P('M-8 42 L-3 84 M8 42 L3 84', 'none', o.lanyard, 2.2) + R(-8, 82, 16, 21, { r: 2.5, f: '#fff', s: INK, sw: 1.1 }) + R(-5, 85, 10, 3.5, { r: 1, f: o.lanyard }) + C(0, 94, 3, '#c9d2df') + L(-4, 100, 4, 100, '#c9d2df', 1.2);
  // forearms + hands
  if (arms === 'desk') {
    g += P('M-45 108 Q-42 124 -27 126 L-13 124 Q-8 118 -14 112 L-33 106 Z', shirtS, INK, 1.4) + E(-11, 120, 7, 5.5, skin, INK, 1.2);
    g += P('M45 108 Q42 124 27 126 L13 124 Q8 118 14 112 L33 106 Z', shirtS, INK, 1.4) + E(11, 120, 7, 5.5, skin, INK, 1.2);
  } else if (arms === 'hold') {
    g += P('M-45 104 Q-40 118 -22 118 L-8 112 L-12 104 L-34 100 Z', shirtS, INK, 1.4) + P('M45 104 Q40 118 22 118 L8 112 L12 104 L34 100 Z', shirtS, INK, 1.4);
    g += E(-8, 108, 6.5, 5.5, skin, INK, 1.2) + E(8, 108, 6.5, 5.5, skin, INK, 1.2);
  } else if (arms === 'side') {
    g += E(-41, 128, 5.5, 7, skin, INK, 1.2) + E(41, 128, 5.5, 7, skin, INK, 1.2);
  }
  // head
  g += E(-14.5, 18, 3.4, 5.2, skin, INK, 1.2) + E(14.5, 18, 3.4, 5.2, skin, INK, 1.2);
  g += P('M-14 15 Q-14 0 0 0 Q14 0 14 15 Q14 28 7 34 Q0 38 -7 34 Q-14 28 -14 15 Z', skin, INK, 1.5);
  g += P('M8 33 Q13 27 14 17 Q14 28 7 34 Z', skinS, 'none', 0);
  if (hs === 'short' || hs === 'bun') g += P('M-15 17 Q-17 -5 0 -5 Q17 -5 15 17 Q14 8 9 5 Q2 9 -8 7 Q-12 9 -15 17 Z', hair, INK, 1.3);
  if (hs === 'side') g += P('M-15 18 Q-18 -6 1 -6 Q18 -5 15 18 Q14 7 9 4 Q-4 3 -11 10 Q-13 12 -15 18 Z', hair, INK, 1.3) + P('M-6 1 Q2 5 10 4', 'none', shadeOf(hair, 1.6), 1);
  if (hs === 'long') g += P('M-16 20 Q-19 -5 0 -5 Q19 -5 16 20 L17 46 Q13 30 12 11 Q4 6 -5 8 Q-11 10 -12 13 Q-13 30 -17 46 Z', hair, INK, 1.3);
  // face
  g += P('M-9.5 11.5 Q-6.5 9.8 -3 11', 'none', shadeOf(hair, 0.9), 1.7) + P('M3 11 Q6.5 9.8 9.5 11.5', 'none', shadeOf(hair, 0.9), 1.7);
  g += E(-6, 16, 1.7, 2.1, INK) + E(6, 16, 1.7, 2.1, INK) + C(-5.4, 15.3, 0.55, '#fff') + C(6.6, 15.3, 0.55, '#fff');
  g += P('M0.6 18 Q2.4 23 -0.8 24.2', 'none', shadeOf(skin, 0.7), 1.3);
  const mood = o.mood ?? 'smile';
  g += mood === 'smile' ? P('M-4.5 28 Q0 31 4.5 28', 'none', '#8a4b3a', 1.5) : mood === 'worried' ? P('M-4.5 30 Q0 27.6 4.5 30', 'none', '#8a4b3a', 1.5) : L(-3.5, 29, 3.5, 29, '#8a4b3a', 1.4);
  g += E(-9, 23.5, 3, 1.7, 'rgba(226,123,62,0.18)') + E(9, 23.5, 3, 1.7, 'rgba(226,123,62,0.18)');
  if (o.glasses) g += R(-11, 12.5, 9, 7, { r: 2.5, f: 'rgba(255,255,255,0.15)', s: INK, sw: 1.2 }) + R(2, 12.5, 9, 7, { r: 2.5, f: 'rgba(255,255,255,0.15)', s: INK, sw: 1.2 }) + L(-2, 15, 2, 15, INK, 1.1);
  return g;
}
const who = (x, y, s, o) => G(x, y, s, person(o));

/* ---------- furniture and room ---------- */
// a counter or desk seen from the front: top slab + front panel (x, y = top-left of the slab)
const counter = (x, y, w, h, o = {}) => {
  const f = o.f ?? WOOD, top = o.top ?? WOODT;
  let g = R(x, y + 9, w, h - 9, { f, s: INK, sw: 1.5 });
  for (let k = 1; k < (o.panels ?? 3); k++) { const px = x + (w * k) / (o.panels ?? 3); g += L(px, y + 16, px, y + h - 6, shadeOf(f, 0.85), 1.2); }
  g += R(x, y + h - 8, w, 8, { f: shadeOf(f, 0.8), s: INK, sw: 1.3 });
  g += R(x - 6, y, w + 12, 10, { r: 2, f: top, s: INK, sw: 1.5 });
  return g;
};
const wallClock = (x, y, r, hh = 3.4, mm = 8) => { const a = (v, n) => (v / n) * Math.PI * 2; let g = C(x, y, r, '#fff', INK, 2) + C(x, y, r - 3, 'none', LINE, 1); for (let k = 0; k < 12; k++) { const t = a(k, 12); g += L(x + Math.sin(t) * (r - 6), y - Math.cos(t) * (r - 6), x + Math.sin(t) * (r - 3.5), y - Math.cos(t) * (r - 3.5), SOFT, k % 3 ? 1 : 1.8); } return g + L(x, y, x + Math.sin(a(hh, 12)) * r * 0.48, y - Math.cos(a(hh, 12)) * r * 0.48, INK, 2.4) + L(x, y, x + Math.sin(a(mm, 12)) * r * 0.74, y - Math.cos(a(mm, 12)) * r * 0.74, INK, 1.6) + C(x, y, 2, INK); };
const windowBlinds = (x, y, w, h) => { let g = R(x, y, w, h, { r: 3, f: '#dcebf7', s: INK, sw: 1.6 }); for (let yy = y + 8; yy < y + h - 4; yy += 8) g += L(x + 3, yy, x + w - 3, yy, '#b9cde0', 1.4); return g + R(x - 4, y + h, w + 8, 5, { r: 2, f: '#e8ecf2', s: INK, sw: 1.2 }); };
// paper form held or lying (x, y top-left)
const form = (x, y, w = 26, h = 34, rot = 0) => `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">` + R(x, y, w, h, { r: 1.5, f: '#fff', s: INK, sw: 1.2 }) + R(x + 3, y + 3, w - 6, 4, { f: '#f2b48b' }) + [11, 16, 21, 26].map((d) => L(x + 4, y + d, x + w - 4 - (d % 10), y + d, '#b8c2d1', 1.3)).join('') + '</g>';
// a stack of folders lying flat (side view)
const folderStack = (x, y, n = 5, w = 64) => { let g = ''; for (let k = 0; k < n; k++) { const yy = y - k * 7; g += R(x + (k % 2) * 3, yy, w, 7, { r: 1.5, f: k % 2 ? '#e9b84f' : '#f2ca68', s: INK, sw: 1.1 }) + R(x + (k % 2) * 3 + 4, yy - 2, w - 10, 2.5, { f: '#fff', s: 'none' }); } return g; };
// a filing cabinet with drawers (x, y top-left)
const cabinet = (x, y, w = 56, h = 120, labels = ['A–F', 'G–L', 'M–R', 'S–Z']) => {
  let g = R(x, y, w, h, { r: 3, f: '#b7c0cc', s: INK, sw: 1.6 });
  const dh = (h - 8) / labels.length;
  labels.forEach((t, k) => { const dy = y + 4 + k * dh; g += R(x + 4, dy, w - 8, dh - 4, { r: 2, f: '#cfd6df', s: INK, sw: 1.2 }) + R(x + w / 2 - 9, dy + 7, 18, 9, { r: 1, f: '#fff', s: INK, sw: 1 }) + T(x + w / 2, dy + 14, t, { size: 6.5, w: 700, a: 'middle', c: SOFT }) + R(x + w / 2 - 10, dy + dh - 14, 20, 4, { r: 2, f: '#8792a4', s: INK, sw: 0.9 }); });
  return g;
};
// one drawer pulled open with folders inside (drawn over a cabinet drawer)
const openDrawer = (x, y, w = 56) => P(`M${x} ${y} L${x + w} ${y} L${x + w + 8} ${y + 22} L${x - 8} ${y + 22} Z`, '#aeb7c3', INK, 1.3) + [0, 1, 2, 3, 4].map((k) => R(x - 2 + k * 11, y - 8 + (k % 2) * 3, 9, 14, { r: 1, f: k % 2 ? '#e9b84f' : '#f2ca68', s: INK, sw: 0.9 })).join('');

/* ---------- devices ---------- */
// desktop monitor; content(cx, cy, cw, ch) draws inside the screen
const monitor = (x, y, w, h, content = null, o = {}) => {
  let g = R(x, y, w, h, { r: 6, f: '#222a37', s: INK, sw: 1.6 }) + R(x + 6, y + 6, w - 12, h - 14, { r: 2, f: o.screen ?? '#fff' });
  if (content) g += content(x + 6, y + 6, w - 12, h - 14);
  g += C(x + w / 2, y + h - 4, 1.4, '#55607a');
  if (!o.noStand) g += P(`M${x + w / 2 - 7} ${y + h} L${x + w / 2 - 10} ${y + h + 18} L${x + w / 2 + 10} ${y + h + 18} L${x + w / 2 + 7} ${y + h} Z`, '#3a4456', INK, 1.3) + R(x + w / 2 - 30, y + h + 17, 60, 6, { r: 3, f: '#4a5468', s: INK, sw: 1.3 });
  return g;
};
const keyboard = (x, y, w = 110, h = 16) => { let g = P(`M${x + 4} ${y} L${x + w - 4} ${y} L${x + w} ${y + h} L${x} ${y + h} Z`, '#e3e7ed', INK, 1.3); for (let r = 0; r < 3; r++) for (let k = 0; k < 12; k++) g += R(x + 6 + k * ((w - 12) / 12) + r, y + 2.5 + r * 4.4, (w - 12) / 12 - 1.6, 3, { r: 0.6, f: '#fff', s: '#aab3c0', sw: 0.5 }); return g; };
const mouse = (x, y) => E(x, y, 6, 8.5, '#e3e7ed', INK, 1.2) + L(x, y - 8, x, y - 2, '#aab3c0', 1);
const laptop = (x, y, w, content = null) => {
  const h = w * 0.62;
  let g = R(x, y, w, h, { r: 5, f: '#2a3242', s: INK, sw: 1.6 }) + R(x + 5, y + 5, w - 10, h - 10, { r: 1.5, f: '#fff' });
  if (content) g += content(x + 5, y + 5, w - 10, h - 10);
  g += P(`M${x - 10} ${y + h} L${x + w + 10} ${y + h} L${x + w + 4} ${y + h + 9} L${x - 4} ${y + h + 9} Z`, '#c7ced8', INK, 1.4) + R(x + w / 2 - 14, y + h + 1, 28, 3, { r: 1.5, f: '#aab3c0' });
  return g;
};
// a phone; content(cx, cy, cw, ch) inside the screen, below the status bar
const phone = (x, y, w, h, content = null, o = {}) => {
  let g = R(x, y, w, h, { r: w * 0.15, f: '#1d2533', s: INK, sw: 1.6 }) + R(x + 3.5, y + 3.5, w - 7, h - 7, { r: w * 0.12, f: o.screen ?? '#fff' });
  g += R(x + w / 2 - 8, y + 7, 16, 4.5, { r: 2.2, f: '#1d2533' }) + T(x + Math.max(10, w * 0.14), y + 13, '9:41', { size: 6.5, w: 700, c: INK }) + R(x + w - Math.max(18, w * 0.16), y + 8.5, 9, 4.5, { r: 1, f: 'none', s: INK, sw: 0.8 }) + R(x + w - Math.max(18, w * 0.16) + 1, y + 9.5, 6, 2.5, { f: INK });
  if (content) g += content(x + 6, y + 18, w - 12, h - 26);
  return g + R(x + w / 2 - 12, y + h - 7, 24, 2.4, { r: 1.2, f: '#aab3c0' });
};
// a rack server cabinet (x, y top-left)
const rack = (x, y, w = 70, h = 150, units = 5) => {
  let g = R(x, y, w, h, { r: 4, f: '#2b3446', s: INK, sw: 1.6 }) + R(x + 4, y + 4, w - 8, 8, { r: 1, f: '#3a4458' });
  const uh = (h - 26) / units;
  for (let k = 0; k < units; k++) {
    const uy = y + 15 + k * uh;
    g += R(x + 5, uy, w - 10, uh - 3, { r: 1.5, f: '#d4dae3', s: INK, sw: 1 });
    for (let d = 0; d < Math.max(1, Math.min(4, Math.floor((w - 28) / 9))); d++) g += R(x + 9 + d * 9, uy + 3, 7, uh - 9, { r: 1, f: '#b5bfcc', s: '#7d8899', sw: 0.6 });
    g += C(x + w - 16, uy + (uh - 3) / 2, 1.8, k === 2 ? AMBER : '#4cc27a') + C(x + w - 10, uy + (uh - 3) / 2, 1.8, '#4cc27a');
  }
  return g + R(x + 6, y + h - 9, w - 12, 4, { r: 1, f: '#3a4458' });
};
// a database table card (a callout that shows the stored records)
const dataCard = (x, y, w, title, cols, rows, o = {}) => {
  const rh = o.rh ?? 18, h = 30 + rh * (rows.length + 1) + 6;
  let g = R(x, y, w, h, { r: 7, f: '#fff', s: INK, sw: 1.5 }) + R(x, y, w, 24, { r: 7, f: o.head ?? '#2f4f7d', s: INK, sw: 1.5 }) + R(x + 1, y + 16, w - 2, 8, { f: o.head ?? '#2f4f7d' }) + T(x + 10, y + 16.5, title, { size: 11.5, w: 700, c: '#fff' });
  const cw = cols.map((c) => c[1]);
  let cx = x + 8;
  cols.forEach(([t, ww]) => { g += T(cx, y + 40, t, { size: 9.5, w: 700, c: MUTED }); cx += ww; });
  rows.forEach((r, i) => {
    const ry = y + 30 + rh * (i + 1);
    g += L(x + 6, ry - rh + 15, x + w - 6, ry - rh + 15, LINE, 1);
    let rx = x + 8;
    r.forEach((t, j) => { g += T(rx, ry + 6, t, { size: o.size ?? 10, w: j === 0 ? 600 : 500, c: INK, mono: o.mono && j === 0 }); rx += cw[j]; });
  });
  return g;
};
const router = (x, y, w = 70) => R(x, y, w, 20, { r: 5, f: '#f4f6f9', s: INK, sw: 1.5 }) + L(x + 10, y, x + 4, y - 26, INK, 2.4) + L(x + w - 10, y, x + w - 4, y - 26, INK, 2.4) + C(x + 4, y - 26, 2, INK) + C(x + w - 4, y - 26, 2, INK) + [0, 1, 2, 3].map((k) => C(x + 16 + k * 9, y + 10, 2, k === 3 ? AMBER : '#4cc27a')).join('') + R(x + w - 18, y + 7, 10, 6, { r: 1, f: '#d4dae3', s: INK, sw: 0.8 });
const cloud = (x, y, w = 90) => { const s = w / 90; return P(`M${x + 18 * s} ${y + 44 * s} Q${x} ${y + 44 * s} ${x + 2 * s} ${y + 30 * s} Q${x + 4 * s} ${y + 16 * s} ${x + 20 * s} ${y + 18 * s} Q${x + 26 * s} ${y} ${x + 46 * s} ${y + 3 * s} Q${x + 64 * s} ${y + 3 * s} ${x + 69 * s} ${y + 18 * s} Q${x + 90 * s} ${y + 18 * s} ${x + 88 * s} ${y + 33 * s} Q${x + 86 * s} ${y + 44 * s} ${x + 72 * s} ${y + 44 * s} Z`, '#eef3fa', INK, 1.5); };
const printer = (x, y, w = 74) => R(x + 10, y - 10, w - 20, 12, { r: 1, f: '#fff', s: INK, sw: 1.2 }) + R(x, y, w, 30, { r: 5, f: '#e6e9ee', s: INK, sw: 1.5 }) + R(x + 6, y + 6, w * 0.45, 5, { r: 1, f: '#cfd5de' }) + C(x + w - 10, y + 9, 2.2, '#4cc27a') + R(x + 8, y + 19, w - 16, 5, { r: 1.5, f: '#3b4659' }) + R(x + 4, y + 30, w - 8, 6, { r: 2, f: '#d2d8e0', s: INK, sw: 1.2 });
// a handheld barcode gun (x, y = nose of the reader), pointing left
const barcodeGun = (x, y, s = 1) => G(x, y, s, P('M0 -8 L34 -10 Q42 -10 42 -2 L42 4 Q42 9 36 9 L26 9 L30 34 Q30 39 25 39 L19 39 Q15 39 15 34 L13 9 L0 8 Z', '#2f3747', INK, 1.4) + R(-1, -7, 4, 14, { r: 1, f: '#e04a3a' }) + R(18, 12, 6, 9, { r: 1.5, f: '#4a5468' }) + P('M28 38 Q40 52 62 50', 'none', '#2f3747', 2));
// a soft card: white, light border (used inside screens)
const card = (x, y, w, h, o = {}) => R(x, y, w, h, { r: o.r ?? 8, f: o.f ?? '#fff', s: o.s ?? '#dfe4ea', sw: o.sw ?? 1 });
const shadow = (x, y, w, h, r = 10) => R(x + 1, y + 5, w - 2, h, { r, f: 'rgba(24,35,58,0.07)' }) + R(x, y + 2, w, h, { r, f: 'rgba(24,35,58,0.06)' });
const lights = (x, y) => [0, 1, 2].map((k) => C(x + k * 14, y, 4.5, ['#ec6a5e', '#f4bf4f', '#61c554'][k])).join('');
// a big window-style software screen (title bar + content area); content(cx, cy, cw, ch)
const appWin = (x, y, w, h, title, content = null, o = {}) => {
  let g = shadow(x, y, w, h) + R(x, y, w, h, { r: 10, f: '#fff', s: '#c3cbd6', sw: 1.2 });
  g += `<path d="M${x + 10} ${y} L${x + w - 10} ${y} Q${x + w} ${y} ${x + w} ${y + 10} L${x + w} ${y + 30} L${x} ${y + 30} L${x} ${y + 10} Q${x} ${y} ${x + 10} ${y} Z" fill="${o.bar ?? '#f1f3f6'}"/>` + L(x, y + 30, x + w, y + 30, '#dde2e9', 1);
  g += lights(x + 18, y + 15) + (w < 260 ? T(x + 66, y + 19.5, title, { size: 12, w: 700, c: o.barText ?? SOFT }) : T(x + w / 2, y + 19.5, title, { size: 12, w: 700, c: o.barText ?? SOFT, a: 'middle' }));
  if (content) g += clip('aw' + Math.round(x) + '_' + Math.round(y) + '_' + Math.round(w), x + 1, y + 31, w - 2, h - 32, 9, content(x + 1, y + 31, w - 2, h - 32));
  return g + R(x, y, w, h, { r: 10, f: 'none', s: '#c3cbd6', sw: 1.2 });
};
// a browser window with an address bar
const browser = (x, y, w, h, url, content = null) => {
  let g = shadow(x, y, w, h) + R(x, y, w, h, { r: 10, f: '#fff', s: '#c3cbd6', sw: 1.2 });
  g += `<path d="M${x + 10} ${y} L${x + w - 10} ${y} Q${x + w} ${y} ${x + w} ${y + 10} L${x + w} ${y + 42} L${x} ${y + 42} L${x} ${y + 10} Q${x} ${y} ${x + 10} ${y} Z" fill="#f1f3f6"/>` + L(x, y + 42, x + w, y + 42, '#dde2e9', 1);
  g += lights(x + 18, y + 21);
  g += R(x + 66, y + 9, w - 82, 24, { r: 12, f: '#fff', s: '#d3d9e1', sw: 1 }) + P(`M${x + 80} ${y + 21} l0 -2.5 a3 3 0 0 1 6 0 l0 2.5`, 'none', '#6b7688', 1.2) + R(x + 78.5, y + 20, 9, 7, { r: 1.5, f: '#6b7688' }) + T(x + 94, y + 25.5, url, { size: 11, w: 500, c: SOFT });
  if (content) g += clip('bw' + Math.round(x) + '_' + Math.round(y) + '_' + Math.round(w), x + 1, y + 43, w - 2, h - 44, 9, content(x + 1, y + 43, w - 2, h - 44));
  return g + R(x, y, w, h, { r: 10, f: 'none', s: '#c3cbd6', sw: 1.2 });
};
const btn = (x, y, w, h, t, f = BLUE, c = '#fff', size = 11.5) => R(x, y, w, h, { r: h / 2.6, f }) + T(x + w / 2, y + h / 2 + size * 0.36, t, { size, w: 700, c, a: 'middle' });
const badge = (x, y, t, f, c = '#fff') => { const w = t.length * 6.3 + 14; return R(x, y, w, 17, { r: 8.5, f }) + T(x + w / 2, y + 12, t, { size: 9.5, w: 700, c, a: 'middle' }); };
const bar = (x, y, w, h, frac, f) => R(x, y, w, h, { r: h / 2, f: '#e6eaf0' }) + R(x, y, Math.max(h, w * frac), h, { r: h / 2, f });
const checkMark = (x, y, r = 9, f = GREEN) => C(x, y, r, f) + P(`M${x - r * 0.45} ${y} L${x - r * 0.1} ${y + r * 0.38} L${x + r * 0.5} ${y - r * 0.4}`, 'none', '#fff', 2.2);


/* ================= PART 1 ================= */
/** Data -> processing -> information, as real screens (600 x 360). */
export function dataInfoPic() {
  let b = R(0, 0, 600, 392, { r: 16, f: WASH });
  const heads = [[100, 'Data', 'raw facts', BLUE], [300, 'Processing', 'sort, count, compare', INK], [500, 'Information', 'facts with meaning', GREENI]];
  heads.forEach(([x, t, s2, c]) => { b += T(x, 34, t, { size: 19, w: 800, c, a: 'middle' }) + T(x, 54, s2, { size: 13, w: 600, c: SOFT, a: 'middle' }); });
  // DATA: a spreadsheet of enrollment records
  b += appWin(16, 72, 172, 262, 'records.xlsx', (x, y, w) => {
    let g = R(x, y, w, 22, { f: '#f4f6f9' }) + T(x + 30, y + 15, 'Student no.', { size: 9, w: 700, c: MUTED }) + T(x + 104, y + 15, 'Section', { size: 9, w: 700, c: MUTED });
    const rows = [['2026-0142', 'BSIT 1A'], ['2026-0187', 'BSIT 1A'], ['2026-0203', 'BSCS 1B'], ['2026-0219', 'BSIT 1B'], ['2026-0230', 'BSIT 1A'], ['2026-0244', 'BSIT 1B'], ['2026-0251', 'BSIT 1A'], ['2026-0266', 'BSCS 1B'], ['2026-0270', 'BSIT 1A']];
    rows.forEach(([n, sct], k) => { const ry = y + 22 + k * 22; g += L(x, ry, x + w, ry, '#e1e6ed', 1) + T(x + 6, ry + 15, String(k + 2), { size: 8.5, w: 600, c: MUTED }) + T(x + 24, ry + 15, n, { size: 10, w: 600, mono: true }) + T(x + 104, ry + 15, sct, { size: 10, w: 500 }); });
    return g + L(x + 18, y, x + 18, y + 220, '#e1e6ed', 1) + L(x + 98, y, x + 98, y + 220, '#e1e6ed', 1);
  });
  b += T(102, 360, 'and 300 more rows', { size: 12, w: 600, c: MUTED, a: 'middle' });
  // PROCESSING: a laptop that runs the enrollment system
  b += ARR(196, 204, 220, 204, INK, 2.2);
  b += laptop(228, 150, 144, (x, y, w, h) => R(x, y, w, 14, { f: '#2f4f7d' }) + T(x + 6, y + 10, 'Enrollment system', { size: 8.5, w: 700, c: '#fff' }) + T(x + 8, y + 32, 'Counting records', { size: 9.5, w: 700 }) + T(x + 8, y + 44, 'by section...', { size: 9.5, w: 600, c: SOFT }) + bar(x + 8, y + 54, w - 16, 7, 0.72, BLUE2) + T(x + w - 8, y + 74, '72%', { size: 9, w: 700, c: BLUE, a: 'end' }));
  [[226, 40, 'Sort'], [270, 48, 'Count'], [322, 60, 'Compare']].forEach(([x, w, t]) => { b += R(x, 262, w, 22, { r: 11, f: '#fff', s: '#9fb3cf', sw: 1.2 }) + T(x + w / 2, 277, t, { size: 10.5, w: 700, c: BLUE, a: 'middle' }); });
  b += ARR(380, 204, 404, 204, INK, 2.2);
  // INFORMATION: a section report
  b += appWin(412, 72, 172, 262, 'Section report', (x, y, w) => {
    let g = T(x + 12, y + 20, '1st semester 2026', { size: 10, w: 700, c: SOFT });
    const rows = [['BSIT 1A', 44, '1 slot left', AMBER, ORANGEI], ['BSIT 1B', 29, '16 slots left', GREEN, GREENI], ['BSCS 1B', 45, 'Full', RED, RED]];
    rows.forEach(([n, v, st, f, c], k) => {
      const ry = y + 32 + k * 64;
      g += R(x + 10, ry, w - 20, 56, { r: 7, f: k === 0 ? '#fff8ec' : '#fff', s: k === 0 ? AMBER : LINE, sw: k === 0 ? 1.6 : 1 });
      g += T(x + 20, ry + 20, n, { size: 12.5, w: 800 }) + T(x + w - 20, ry + 20, `${v} of 45`, { size: 11, w: 700, c: SOFT, a: 'end' });
      g += bar(x + 20, ry + 28, w - 40, 7, v / 45, f) + T(x + 20, ry + 48, st, { size: 11, w: 800, c });
    });
    return g;
  });
  b += T(498, 360, 'ready for a decision', { size: 12, w: 600, c: MUTED, a: 'middle' });
  return wrap(600, 392, 'Data, processing, and information. On the left, a spreadsheet lists student numbers and their sections, one row per student, with 300 more rows. In the middle, a laptop runs the enrollment system, which sorts, counts, and compares the records. On the right, a section report shows BSIT 1A with 44 of 45 slots filled and 1 slot left, BSIT 1B with 29 of 45 filled and 16 slots left, and BSCS 1B full.', b);
}

// legs for a standing person (local coords of person(): waist at y = 150)
const legs = (o = {}) => { const pc = o.pants ?? '#3a4456'; return P('M-34 146 L-30 252 L-6 252 L-2 168 L2 168 L6 252 L30 252 L34 146 Z', pc, INK, 1.5) + L(0, 168, 0, 150, shadeOf(pc, 0.7), 1) + P('M-31 250 L-5 250 L-3 262 L-36 262 Q-37 254 -31 250 Z', '#2a2f3a', INK, 1.3) + P('M31 250 L5 250 L3 262 L36 262 Q37 254 31 250 Z', '#2a2f3a', INK, 1.3); };
const stander = (x, y, s, o) => G(x, y, s, legs(o) + person({ ...o, arms: o.arms ?? 'hold' }));
const smallTag = (x, y, t, c = BLUE) => { const w = t.length * 7 + 18; return R(x, y, w, 22, { r: 11, f: c }) + T(x + w / 2, y + 15.5, t, { size: 11.5, w: 700, c: '#fff', a: 'middle' }); };

/** Before and after: a manual information system and a computer-based one (600 x 690). */
export function enrollStoryPic() {
  let b = '';
  // ---- panel 1: manual ----
  b += R(0, 0, 600, 326, { r: 16, f: '#f6f1ea' }) + R(0, 268, 600, 58, { r: 0, f: '#e9e1d4' }) + R(0, 300, 600, 26, { r: 16, f: '#e9e1d4' });
  b += head(16, 14, 1, 'Before, a manual information system');
  b += R(476, 56, 104, 26, { r: 3, f: '#2f4f7d', s: INK, sw: 1.3 }) + T(528, 74, 'REGISTRAR', { size: 11.5, w: 800, c: '#fff', a: 'middle' });
  b += wallClock(240, 96, 20, 3.67, 8);
  b += cabinet(492, 100, 76, 170);
  b += openDrawer(500, 150, 60);
  // students in line, holding paper forms
  [[56, ORANGE, 'long', 'flat', '#4a5468'], [124, '#3f6fa8', 'short', 'worried', '#2f3747'], [192, '#4b8a63', 'bun', 'flat', '#5a4a3a']].forEach(([x, sh, hs, md, pc]) => {
    b += stander(x, 62, 0.78, { shirt: sh, hairStyle: hs, mood: md, top: 'tee', pants: pc }) + form(x - 11, 135, 22, 28, -4);
  });
  // counter + clerk + folders
  b += who(372, 64, 0.84, { shirt: '#8a6fb0', hairStyle: 'short', mood: 'worried', glasses: true });
  b += counter(268, 168, 200, 100);
  b += folderStack(398, 166, 7, 62) + R(300, 160, 50, 6, { r: 1, f: '#f2ca68', s: INK, sw: 1 }) + form(300, 140, 22, 22, 6);
  b += strip(16, 280, 568, 'The records are on paper. The clerk searches the folders by hand.', 'warn');
  // ---- panel 2: computer-based ----
  const Y = 342;
  b += R(0, Y, 600, 404, { r: 16, f: '#eef5f0' });
  b += head(16, Y + 14, 2, 'After, a computer-based information system', GREEN);
  // student with a phone
  b += stander(62, Y + 70, 0.78, { shirt: ORANGE, hairStyle: 'long', mood: 'smile', top: 'tee', pants: '#4a5468' });
  b += phone(48, Y + 140, 26, 46, (x, y, w) => R(x, y, w, 5, { r: 1, f: '#2f4f7d' }) + checkMark(x + w / 2, y + 14, 5));
  // the enrollment portal
  b += browser(124, Y + 58, 262, 244, 'enroll.univ.edu.ph', (x, y, w) => {
    let g = R(x, y, w, 26, { f: '#2f4f7d' }) + T(x + 10, y + 17.5, 'Online enrollment', { size: 11.5, w: 700, c: '#fff' }) + T(x + w - 10, y + 17.5, 'Ana Cruz', { size: 10, w: 600, c: '#c9d8ee', a: 'end' });
    const steps = ['Form', 'Sections', 'Fees', 'Schedule'];
    steps.forEach((t, k) => { const sx = x + 22 + k * 64; g += C(sx, y + 44, 8, k === 0 ? GREEN : k === 1 ? BLUE : '#c9d2df') + T(sx, y + 47.5, k === 0 ? '✓' : String(k + 1), { size: 9.5, w: 800, c: '#fff', a: 'middle' }) + T(sx, y + 66, t, { size: 9.5, w: k === 1 ? 800 : 600, c: k === 1 ? BLUE : MUTED, a: 'middle' }); if (k < 3) g += L(sx + 11, y + 44, sx + 53, y + 44, '#c9d2df', 2); });
    g += T(x + 10, y + 92, 'Choose your section', { size: 11.5, w: 800 });
    [['BSIT 1A', '1 slot left', ORANGEI, true], ['BSIT 1B', '16 slots left', GREENI, false]].forEach(([n, st, c, on], k) => {
      const ry = y + 102 + k * 40;
      g += R(x + 10, ry, w - 20, 34, { r: 6, f: on ? '#f2f7ff' : '#fff', s: on ? BLUE : LINE, sw: on ? 1.6 : 1 }) + T(x + 20, ry + 15, n, { size: 11.5, w: 800 }) + T(x + 20, ry + 28, st, { size: 9.5, w: 700, c });
      g += on ? btn(x + w - 92, ry + 7, 72, 20, 'Enrolled', GREEN, '#fff', 10) : btn(x + w - 92, ry + 7, 72, 20, 'Choose', '#fff', BLUE, 10) + R(x + w - 92, ry + 7, 72, 20, { r: 7.7, f: 'none', s: BLUE, sw: 1.2 });
    });
    return g + T(x + 10, y + 194, 'Receipt sent to your email.', { size: 10, w: 600, c: GREENI });
  });
  // network, server, clerk
  b += cloud(408, Y + 54, 84) + T(450, Y + 86, 'Internet', { size: 11, w: 700, c: SOFT, a: 'middle' });
  b += L(386, Y + 120, 412, Y + 92, '#7d97bd', 1.8) + L(488, Y + 84, 518, Y + 100, '#7d97bd', 1.8);
  b += rack(516, Y + 66, 66, 116, 4);
  b += who(452, Y + 186, 0.62, { shirt: '#8a6fb0', hairStyle: 'short', mood: 'smile', glasses: true });
  b += monitor(498, Y + 204, 72, 48, (x, y, w) => R(x, y, w, 7, { f: '#2f4f7d' }) + L(x + 4, y + 14, x + w - 8, y + 14, '#c9d2df', 2.5) + L(x + 4, y + 21, x + w - 18, y + 21, '#c9d2df', 2.5) + L(x + 4, y + 28, x + w - 12, y + 28, '#c9d2df', 2.5));
  b += counter(416, Y + 262, 168, 18, { panels: 1 });
  b += L(549, Y + 182, 549, Y + 204, '#7d97bd', 1.8);
  // tags for the six parts
  b += smallTag(14, Y + 52, 'People', GREEN) + smallTag(160, Y + 312, 'Procedures', BLUE) + smallTag(262, Y + 312, 'Software', BLUE);
  b += smallTag(520, Y + 40, 'Data', '#2f4f7d') + smallTag(420, Y + 312, 'People', GREEN) + smallTag(500, Y + 312, 'Hardware', '#2f4f7d') + smallTag(408, Y + 40, 'Network', '#2f4f7d');
  b += strip(16, Y + 346, 568, ['The people and the rules are still part of the system.', 'Now software, hardware, and a network do the searching.'], 'ok');
  return wrap(600, 746, 'Before and after. Panel 1, a manual information system: three students stand in line with paper forms. The clerk behind the registrar counter looks worried beside a tall stack of folders and a filing cabinet with an open drawer. The records are on paper, and the clerk searches the folders by hand. Panel 2, a computer-based information system: a student enrolls on her phone. The online enrollment page shows four steps (form, sections, fees, schedule), and BSIT 1A, with 1 slot left, is marked Enrolled. The page connects through the Internet to the school server, and a registrar clerk still works at a computer. Tags name the parts: people, procedures, software, network, data, and hardware. The people and the rules are still part of the system.', b);
}

/** The six parts of an information system in a registrar's office (600 x 470). */
export function isPartsPic() {
  let b = R(0, 0, 600, 412, { r: 16, f: WASH }) + R(0, 382, 600, 30, { r: 0, f: '#e4e8ee' }) + R(0, 392, 600, 20, { r: 16, f: '#e4e8ee' });
  // procedures poster on the wall
  b += R(24, 28, 150, 132, { r: 4, f: '#fffaf0', s: INK, sw: 1.5 }) + C(99, 28, 3, '#c0392b') + T(99, 52, 'How to enroll', { size: 13, w: 800, a: 'middle' });
  ['Fill in the form', 'Choose sections', 'Pay the fees', 'Get your schedule'].forEach((t, k) => { b += C(42, 72 + k * 22, 8, ORANGE) + T(42, 75.5 + k * 22, String(k + 1), { size: 9.5, w: 800, c: '#fff', a: 'middle' }) + T(56, 76 + k * 22, t, { size: 11, w: 600, c: SOFT }); });
  // network: cloud + router on a shelf
  b += cloud(226, 12, 100) + T(276, 48, 'Internet', { size: 11.5, w: 700, c: SOFT, a: 'middle' });
  b += R(238, 134, 96, 6, { r: 1, f: '#cfd6df', s: INK, sw: 1.2 }) + router(250, 112, 72);
  b += P('M286 112 L286 60', 'none', '#7d97bd', 1.8) + P('M316 140 Q330 160 322 196', 'none', '#7d97bd', 1.8);
  // data on the server
  b += dataCard(448, 22, 136, 'Student records', [['Student no.', 70], ['Section', 50]], [['2026-0142', 'BSIT 1A'], ['2026-0187', 'BSIT 1A'], ['2026-0203', 'BSCS 1B']], { size: 9.5 });
  b += L(526, 148, 548, 206, '#8a96a8', 1.3, '4 4');
  b += rack(518, 204, 66, 178, 5);
  // the clerk at the desk, with the enrollment system on the monitor
  b += who(130, 226, 0.78, { shirt: '#8a6fb0', hairStyle: 'short', mood: 'smile', glasses: true, lanyard: BLUE });
  b += monitor(212, 196, 146, 96, (x, y, w) => R(x, y, w, 15, { f: '#2f4f7d' }) + T(x + 6, y + 11, 'Enrollment system', { size: 9, w: 700, c: '#fff' }) + T(x + 8, y + 32, 'Cruz, Ana', { size: 11, w: 800 }) + T(x + 8, y + 46, '2026-0142 · BSIT 1A', { size: 9, w: 600, c: SOFT, mono: false }) + T(x + 8, y + 64, 'Fees', { size: 9, w: 600, c: SOFT }) + badge(x + 36, y + 53, 'Paid', GREEN));
  b += counter(56, 322, 372, 62, { panels: 3 });
  b += keyboard(168, 306, 70, 12) + printer(352, 290, 64);
  // a student at the counter
  b += lead(437, 255, 518, 268) + lead(386, 268, 384, 282);
  b += stander(468, 166, 0.82, { shirt: ORANGE, hairStyle: 'long', mood: 'smile', top: 'tee', pants: '#4a5468' }) + form(458, 245, 20, 26, -3);
  // labels
  b += pill(24, 172, 2, 'Procedures') + pill(196, 160, 5, 'Software') + pill(336, 98, 6, 'Networks') + pill(350, 30, 3, 'Data') + lead(434, 43, 448, 43);
  b += pill(20, 222, 1, 'People') + lead(102, 235, 112, 250) + pill(336, 242, 4, 'Hardware');
  return wrap(600, 412, 'The six parts of an information system in a university registrar\'s office. 1, people: the registrar clerk and a student at the counter. 2, procedures: a poster on the wall with the four steps to enroll. 3, data: the student records, stored on the school server. 4, hardware: the computer, the printer, and the server. 5, software: the enrollment system on the monitor, which shows that Ana Cruz has paid her fees. 6, networks: a router on a shelf that connects the office to the Internet.', b);
}

/* ================= PART 2 ================= */
// the four-level pyramid with people in each level; right(k, my) draws the text beside level k
function pyramid(right) {
  let b = '';
  const cx = 158, hw = (y) => 24 + (y - 22) * 0.29;
  const tiers = [[22, 112], [122, 212], [222, 312], [322, 432]];
  const fills = ['#2f4f7d', '#4a77b4', '#8db0dd', '#cfdcef'];
  const crowd = [
    [{ shirt: '#2b3446', top: 'blazer', hairStyle: 'bun', mood: 'smile' }],
    [{ shirt: '#5b4a3d', top: 'blazer', hairStyle: 'short' }, { shirt: '#6e3f5a', top: 'blazer', hairStyle: 'long' }],
    [{ shirt: '#3f8a5a', top: 'polo', hairStyle: 'short' }, { shirt: '#b8573a', top: 'polo', hairStyle: 'long' }, { shirt: '#3f6fa8', top: 'polo', hairStyle: 'side' }],
    [{ shirt: ORANGE, top: 'tee', hairStyle: 'long', apron: '#f1e3c8' }, { shirt: '#3f6fa8', top: 'tee', hairStyle: 'short' }, { shirt: '#7a5aa6', top: 'tee', hairStyle: 'bun' }, { shirt: '#4b8a63', top: 'tee', hairStyle: 'side' }, { shirt: '#c0505a', top: 'tee', hairStyle: 'long' }],
  ];
  const skins = ['#e6bc98', '#d9a77f', '#c99470', '#ecc6a4', '#d4a07a'];
  tiers.forEach(([y1, y2], k) => {
    const d = `M${cx - hw(y1)} ${y1} L${cx + hw(y1)} ${y1} L${cx + hw(y2)} ${y2} L${cx - hw(y2)} ${y2} Z`;
    b += P(d, fills[k], INK, 1.6);
    const n = crowd[k].length, sc = [0.5, 0.46, 0.43, 0.4][k], gap = [0, 58, 54, 47][k];
    let ppl = '';
    crowd[k].forEach((o, j) => { const px = cx + (j - (n - 1) / 2) * gap; ppl += who(px, y1 + [26, 18, 16, 16][k], sc, { ...o, skin: skins[(j + k) % 5], arms: 'side' }); });
    b += `<clipPath id="lv${k}${right.name}"><path d="${d}"/></clipPath><g clip-path="url(#lv${k}${right.name})">${ppl}</g>` + P(d, 'none', INK, 1.6);
    const my = (y1 + y2) / 2, rx = cx + hw(my) + 10;
    b += L(rx, my, 312, my, '#9aa6b8', 1.3) + C(312, my, 3, '#9aa6b8') + right(k, my);
  });
  return b;
}

/** The four levels of an organization (600 x 456), roomy, with real people in each level. */
export function levelsPic() {
  const info = [
    ['Executive managers', 'Strategic decisions', 'for years ahead', 'The CEO and the president'],
    ['Middle managers', 'Tactical decisions', 'for the next few months', 'Regional managers, department heads'],
    ['Operational managers', 'Operational decisions', 'for each day', 'Supervisors and shift leaders'],
    ['Nonmanagement workers', 'Daily tasks', 'and transactions', 'Cashiers and clerks'],
  ];
  const lvText = (k, my) => { const [t1, t2, t3, t4] = info[k]; return T(324, my - 24, t1, { size: 16, w: 800 }) + T(324, my - 3, t2, { size: 13.5, w: 700, c: BLUE }) + T(324, my + 16, t3, { size: 13, w: 600, c: SOFT }) + T(324, my + 36, t4, { size: 12, w: 500, c: MUTED }); };
  const b = R(0, 0, 600, 456, { r: 16, f: WASH }) + pyramid(lvText);
  return wrap(600, 456, 'A pyramid with four levels. At the top, one executive manager makes strategic decisions for years ahead, such as the CEO and the president. Below, two middle managers make tactical decisions for the next few months, such as regional managers and department heads. Below them, three operational managers make operational decisions for each day, such as supervisors and shift leaders. At the wide bottom, five nonmanagement workers do the daily tasks and transactions, such as cashiers and clerks.', b);
}

/** Which types of systems each level uses most (600 x 516). */
export function typesLevelsPic() {
  const names = ['Executive managers', 'Middle managers', 'Operational managers', 'Nonmanagement workers'];
  const sys = [[['EIS', '#2f4f7d'], ['DSS', GREEN]], [['DSS', GREEN], ['MIS', BLUE2]], [['MIS', BLUE2]], [['TPS', ORANGE]]];
  const sysText = (k, my) => { let g = T(324, my - 12, names[k], { size: 16, w: 800 }); let x = 324; sys[k].forEach(([t, f]) => { g += R(x, my, 62, 28, { r: 14, f, s: INK, sw: 1.3 }) + T(x + 31, my + 19, t, { size: 13.5, w: 800, c: '#fff', a: 'middle' }); x += 72; }); return g; };
  let b = R(0, 0, 600, 516, { r: 16, f: WASH }) + pyramid(sysText);
  b += strip(16, 450, 568, ['Office systems and enterprise systems, such as ERP,', 'are used at every level.'], 'note');
  return wrap(600, 516, 'The four levels of an organization as a pyramid of people, with the systems each level uses most. Executive managers use an executive information system (EIS) and a decision support system (DSS). Middle managers use a DSS and a management information system (MIS). Operational managers use an MIS. Nonmanagement workers use a transaction processing system (TPS). A note says office systems and enterprise systems, such as ERP, are used at every level.', b);
}

// a 5 kg sack of rice (x, y top-left, about 46 x 60 at s = 1)
const riceSack = (x, y, s = 1) => G(x, y, s, P('M6 10 Q4 4 10 2 L36 2 Q42 4 40 10 L44 52 Q44 60 36 60 L10 60 Q2 60 2 52 Z', '#f3ecdc', INK, 1.4) + P('M10 2 Q23 9 36 2', 'none', INK, 1.1) + R(8, 20, 30, 24, { r: 3, f: GREEN, s: INK, sw: 1 }) + T(23, 30, 'RICE', { size: 7.5, w: 800, c: '#fff', a: 'middle' }) + T(23, 40, '5 kg', { size: 7, w: 700, c: '#fff', a: 'middle' }) + R(14, 48, 18, 7, { f: '#fff', s: INK, sw: 0.8 }) + [0, 2, 4, 6, 8, 10, 12, 14].map((d) => L(16 + d, 49, 16 + d, 54, INK, d % 4 ? 0.6 : 1.1)).join(''));
// the back of a laptop lid (the person sits behind it)
const laptopBack = (x, y, w = 92) => P(`M${x + 6} ${y} L${x + w - 6} ${y} L${x + w} ${y + w * 0.6} L${x} ${y + w * 0.6} Z`, '#c3cad5', INK, 1.5) + C(x + w / 2, y + w * 0.3, 6, '#dfe4ea', INK, 1) + R(x - 6, y + w * 0.6, w + 12, 6, { r: 2, f: '#aab3c0', s: INK, sw: 1.2 });
const zoomLines = (x1, y1, x2, y2, x3, y3, x4, y4) => L(x1, y1, x2, y2, '#9aa6b8', 1.2, '4 4') + L(x3, y3, x4, y4, '#9aa6b8', 1.2, '4 4');

/** One sale travels up the levels of SariMart (600 x 392). */
export function saleStep(i) {
  let b = R(0, 0, 600, 392, { r: 16, f: WASH });
  const titles = ['A cashier records one sale', 'The store supervisor checks the day', 'The regional manager compares the branches', 'The CEO looks at the whole company'];
  const cols = [ORANGE, '#5b8fd0', '#3d6aa6', '#2f4f7d'];
  b += head(16, 14, i + 1, titles[i], cols[i]);
  if (i === 0) {
    b += who(110, 92, 0.92, { shirt: ORANGE, hairStyle: 'long', mood: 'smile', top: 'polo', lanyard: '#2f4f7d' });
    b += counter(20, 204, 324, 86, { panels: 3, f: '#9fb0c4', top: '#dfe5ec' });
    b += riceSack(150, 144, 1) + barcodeGun(214, 168, 0.8) + P('M204 168 L184 160 L184 178 Z', 'rgba(224,74,58,0.3)', 'none', 0) + L(184, 169, 204, 168, '#e04a3a', 1.6);
    b += monitor(240, 104, 104, 76, (x, y, w) => R(x, y, w, 13, { f: ORANGE }) + T(x + 5, y + 9.5, 'SariMart POS', { size: 8, w: 800, c: '#fff' }) + T(x + 5, y + 26, 'Rice 5 kg', { size: 8.5, w: 600 }) + T(x + w - 5, y + 26, '₱320.00', { size: 8.5, w: 700, a: 'end' }) + L(x + 4, y + 33, x + w - 4, y + 33, LINE, 1) + T(x + 5, y + 46, 'Total', { size: 9, w: 800 }) + T(x + w - 5, y + 46, '₱320.00', { size: 9, w: 800, a: 'end' }));
    b += ARR(356, 160, 394, 160, BLUE, 2.4);
    b += rack(402, 84, 62, 156, 5);
    b += R(474, 84, 112, 156, { r: 7, f: '#fff', s: INK, sw: 1.5 }) + R(474, 84, 112, 26, { r: 7, f: GREEN, s: INK, sw: 1.5 }) + R(475.5, 100, 109, 10, { f: GREEN }) + T(484, 102, 'Sale saved', { size: 12, w: 700, c: '#fff' });
    [['Sale no.', '10482'], ['Item', 'Rice 5 kg'], ['Price', '₱320.00'], ['Time', '9:14 AM'], ['Branch', 'Mati']].forEach(([a, v], k) => { const ry = 130 + k * 22; b += T(484, ry, a, { size: 9.5, w: 600, c: MUTED }) + T(578, ry, v, { size: 10.5, w: 700, a: 'end' }) + (k < 4 ? L(482, ry + 8, 578, ry + 8, LINE, 1) : ''); });
    b += T(433, 262, 'store system', { size: 12.5, w: 700, c: SOFT, a: 'middle' });
    b += strip(16, 316, 568, ['The system saves the item, the price, the time,', 'and the branch of the sale.'], 'note');
  } else {
    const people = [null, { shirt: '#3f8a5a', top: 'polo', hairStyle: 'short', lanyard: '#2f4f7d' }, { shirt: '#6e3f5a', top: 'blazer', hairStyle: 'long', inner: '#f4f1ea' }, { shirt: '#2b3446', top: 'blazer', hairStyle: 'bun', skin: '#d9a77f' }];
    b += who(100, 86, 0.9, { ...people[i], mood: i === 1 ? 'flat' : 'smile' });
    b += laptopBack(68, 153, 64) + counter(16, 197, 176, 96, { panels: 2 });
    b += zoomLines(132, 155, 206, 64, 138, 192, 206, 300);
    if (i === 1) {
      b += appWin(206, 56, 380, 246, 'End-of-day report', (x, y, w) => {
        let g = T(x + 14, y + 22, 'Mati branch · Wednesday, December 2, 2026', { size: 11, w: 600, c: SOFT });
        [['Total sales today', '₱182,400'], ['Number of sales', '1,236'], ['Rice 5 kg sold today', '64 bags']].forEach(([a, v], k) => { const ry = y + 46 + k * 30; g += T(x + 14, ry, a, { size: 12.5, w: 600, c: SOFT }) + T(x + w - 14, ry, v, { size: 13.5, w: 800, a: 'end' }) + L(x + 12, ry + 10, x + w - 12, ry + 10, LINE, 1); });
        g += R(x + 12, y + 140, w - 24, 64, { r: 8, f: REDW, s: RED, sw: 1.4 }) + C(x + 32, y + 162, 9, RED) + T(x + 32, y + 166.5, '!', { size: 13, w: 800, c: '#fff', a: 'middle' });
        g += T(x + 50, y + 166, 'Low stock warning', { size: 13, w: 800, c: RED }) + T(x + 50, y + 186, 'Only 12 bags of Rice 5 kg are left.', { size: 12, w: 600, c: '#8f2d27' }) + T(x + 50, y + 200 - 0, '', {});
        return g;
      });
      b += strip(16, 316, 568, ['His decision is to order 30 bags of rice tonight,', 'so the rice is on the shelf tomorrow morning.'], 'ok');
    } else if (i === 2) {
      b += appWin(206, 56, 380, 246, 'Rice sales by branch', (x, y, w) => {
        let g = T(x + 14, y + 22, 'November 2026 · bags of Rice 5 kg', { size: 11, w: 600, c: SOFT });
        [['Mati', 2140, '+18%'], ['Davao City', 1710, '+4%'], ['Tagum', 1290, '+2%'], ['Digos', 1120, '−1%']].forEach(([n, v, ch], k) => {
          const ry = y + 44 + k * 40, bw = (v / 2140) * 168;
          g += T(x + 14, ry + 15, n, { size: 12.5, w: 700 }) + R(x + 96, ry + 3, bw, 18, { r: 4, f: k === 0 ? BLUE : '#a9c1e4' }) + T(x + 102 + bw, ry + 16, v.toLocaleString('en-US'), { size: 11.5, w: 700, c: SOFT });
          g += T(x + w - 14, ry + 16, ch, { size: 12, w: 800, c: k === 0 ? GREENI : MUTED, a: 'end' });
        });
        return g + L(x + 96, y + 38, x + 96, y + 204, '#9aa6b8', 1.2);
      });
      b += strip(16, 316, 568, ['Her decision is to send 200 more bags of rice to Mati', 'every month, from December to February.'], 'ok');
    } else {
      b += appWin(206, 56, 380, 246, 'SariMart executive dashboard', (x, y, w, h) => {
        let g = R(x, y, w, h, { f: '#1f2a3d' });
        g += R(x + 12, y + 12, 104, 54, { r: 7, f: '#2b3a55' }) + T(x + 22, y + 32, 'Stores', { size: 10.5, w: 600, c: '#9fb6d9' }) + T(x + 22, y + 55, '12', { size: 19, w: 800, c: '#fff' });
        g += R(x + 124, y + 12, 104, 54, { r: 7, f: '#2b3a55' }) + T(x + 134, y + 32, 'Sales in 2026', { size: 10.5, w: 600, c: '#9fb6d9' }) + T(x + 134, y + 55, '₱418M', { size: 19, w: 800, c: '#fff' });
        g += R(x + 236, y + 12, w - 248, 54, { r: 7, f: '#2b3a55' }) + T(x + 246, y + 32, 'Growth', { size: 10.5, w: 600, c: '#9fb6d9' }) + T(x + 246, y + 55, '▲ 21%', { size: 19, w: 800, c: '#7fd1a0' });
        const yrs = ['2022', '2023', '2024', '2025', '2026'], vals = [210, 248, 290, 345, 418];
        const px = (k) => x + 40 + k * ((w - 70) / 4), py = (v) => y + 196 - (v - 180) * 0.44;
        [200, 300, 400].forEach((v) => { g += L(x + 30, py(v), x + w - 16, py(v), '#34425c', 1) + T(x + 26, py(v) + 4, String(v), { size: 9, w: 600, c: '#8fa3c4', a: 'end' }); });
        g += P('M' + vals.map((v, k) => `${px(k)} ${py(v)}`).join(' L'), 'none', '#7fd1a0', 3) + vals.map((v, k) => C(px(k), py(v), 4, '#7fd1a0', '#1f2a3d', 1.4) + T(px(k), y + 212, yrs[k], { size: 10, w: 600, c: '#8fa3c4', a: 'middle' })).join('');
        return g + T(x + 30, y + 86, 'Yearly sales (₱ millions)', { size: 10.5, w: 700, c: '#cfe0f5' });
      }, { bar: '#e9edf2' });
      b += strip(16, 316, 568, ['Her decision is to open three new stores', 'in Davao Oriental in 2028.'], 'ok');
    }
  }
  const alts = [
    'Step 1. At the SariMart counter, the cashier scans a 5-kilogram sack of rice with a barcode reader. The point-of-sale screen shows Rice 5 kg, 320 pesos. The store system saves the sale: number 10482, rice 5 kg, 320 pesos, 9:14 AM, Mati branch.',
    'Step 2. The store supervisor reads the end-of-day report of the Mati branch on his laptop. Total sales today are 182,400 pesos from 1,236 sales, and 64 bags of rice were sold. A red low-stock warning says only 12 bags of rice are left. His decision is to order 30 bags of rice tonight, so the rice is on the shelf tomorrow morning.',
    'Step 3. The regional manager looks at a bar chart of rice sales in November 2026. Mati sold 2,140 bags, up 18 percent, more than Davao City, Tagum, and Digos. Her decision is to send 200 more bags of rice to Mati every month, from December to February.',
    'Step 4. The CEO looks at the company dashboard: 12 stores, 418 million pesos of sales in 2026, and 21 percent growth. A line chart shows yearly sales rising from 2022 to 2026. Her decision is to open three new stores in Davao Oriental in 2028.',
  ];
  return wrap(600, 392, alts[i], b);
}

/* ================= PART 3: true-to-life screens of each type ================= */
const navItem = (x, y, t, on = false, w = 112) => (on ? R(x, y - 13, w, 24, { r: 6, f: '#dfe9f6' }) : '') + T(x + 10, y + 3, t, { size: 11.5, w: on ? 800 : 600, c: on ? BLUE : SOFT });

/** Office system: mail, calendar invite, video call link, and a shared document (600 x 384). */
export function officeMock() {
  const b = browser(12, 8, 576, 364, 'mail.univ.edu.ph', (x, y, w, h) => {
    let g = R(x, y, 136, h, { f: '#f6f7f9' }) + L(x + 136, y, x + 136, y + h, '#e3e7ec', 1);
    g += btn(x + 16, y + 16, 104, 32, '+ Compose', BLUE, '#fff', 12);
    [['Inbox', true], ['Calendar', false], ['Documents', false], ['Video calls', false], ['Sent', false]].forEach(([t, on], k) => {
      const ny = y + 64 + k * 34;
      if (on) g += R(x + 10, ny, 116, 28, { r: 7, f: '#e3ecf8' });
      g += T(x + 22, ny + 18.5, t, { size: 12, w: on ? 700 : 500, c: on ? BLUE : SOFT });
    });
    g += R(x + 98, y + 70, 20, 16, { r: 8, f: BLUE }) + T(x + 108, y + 81.5, '3', { size: 10, w: 700, c: '#fff', a: 'middle' });
    // message list
    const lx = x + 137, lw = 196;
    const msgs = [['Dean\'s Office', '8:02 AM', 'Faculty meeting moved to Friday', true], ['Registrar', '7:45 AM', 'Grade sheets are due on Dec 11', true], ['IT Office', 'Yesterday', 'Wi-Fi maintenance on Saturday', true], ['Library', 'Mon', 'New e-books for IT courses', false], ['HR Office', 'Mon', 'Please submit your time records', false]];
    msgs.forEach(([f, tm, sub, unread], k) => {
      const my = y + k * 63;
      if (k === 0) g += R(lx, my, lw, 63, { f: '#eef4fc' }) + R(lx, my, 3, 63, { f: BLUE });
      g += (unread ? C(lx + 14, my + 22, 3.5, BLUE) : '') + T(lx + 24, my + 26, f, { size: 12, w: unread ? 700 : 600 }) + T(lx + lw - 14, my + 26, tm, { size: 10, w: 500, c: MUTED, a: 'end' });
      g += T(lx + 24, my + 45, sub, { size: 10.5, w: 500, c: SOFT }) + L(lx, my + 63, lx + lw, my + 63, '#e3e7ec', 1);
    });
    g += L(lx + lw, y, lx + lw, y + h, '#e3e7ec', 1);
    // reading pane
    const px = lx + lw + 18, pw = w - (lx + lw - x) - 36;
    g += T(px, y + 30, 'Faculty meeting moved to Friday', { size: 12.5, w: 800 }) + T(px, y + 48, 'Dean\'s Office · 8:02 AM', { size: 10.5, w: 500, c: MUTED });
    ['Dear faculty, our meeting is now on', 'Friday at 2:00 PM. Please read the', 'agenda before the meeting.'].forEach((t, k) => { g += T(px, y + 74 + k * 16, t, { size: 11, w: 500, c: SOFT }); });
    // calendar invite
    let cy = y + 122;
    g += card(px, cy, pw, 80) + R(px + 12, cy + 16, 40, 48, { r: 6, f: '#fff', s: '#c9d0da', sw: 1 }) + `<path d="M${px + 18} ${cy + 16} L${px + 46} ${cy + 16} Q${px + 52} ${cy + 16} ${px + 52} ${cy + 22} L${px + 52} ${cy + 30} L${px + 12} ${cy + 30} L${px + 12} ${cy + 22} Q${px + 12} ${cy + 16} ${px + 18} ${cy + 16} Z" fill="${RED}"/>` + T(px + 32, cy + 27, 'DEC', { size: 8.5, w: 800, c: '#fff', a: 'middle' }) + T(px + 32, cy + 56, '4', { size: 18, w: 800, a: 'middle' });
    g += T(px + 64, cy + 27, 'Faculty meeting', { size: 12, w: 700 }) + T(px + 64, cy + 43, 'Fri, Dec 4 · 2:00–3:00 PM', { size: 10.5, w: 500, c: SOFT });
    g += btn(px + 64, cy + 52, 62, 18, 'Accept', GREEN, '#fff', 9.5) + R(px + 132, cy + 52, 62, 18, { r: 7, f: '#fff', s: '#c9d0da', sw: 1 }) + T(px + 163, cy + 64.5, 'Decline', { size: 9.5, w: 700, c: SOFT, a: 'middle' });
    // video call
    cy += 92;
    g += card(px, cy, pw, 44, { f: '#f2f7fe', s: '#c9daf0' }) + R(px + 14, cy + 14, 22, 16, { r: 3, f: BLUE }) + P(`M${px + 37} ${cy + 18} L${px + 44} ${cy + 15} L${px + 44} ${cy + 29} L${px + 37} ${cy + 26} Z`, BLUE, 'none', 0) + T(px + 56, cy + 26.5, 'Join the video call', { size: 12, w: 700, c: BLUE });
    // shared document
    cy += 54;
    g += card(px, cy, pw, 48) + R(px + 14, cy + 12, 20, 24, { r: 3, f: '#2b5797' }) + T(px + 24, cy + 28, 'W', { size: 10.5, w: 800, c: '#fff', a: 'middle' }) + T(px + 46, cy + 22, 'Agenda.docx', { size: 11.5, w: 700 }) + T(px + 46, cy + 37, 'Shared document · 2 editors', { size: 9.5, w: 500, c: MUTED });
    return g;
  });
  return wrap(600, 384, 'A made-up office system in a web browser. The left menu has Inbox with 3 new emails, Calendar, Documents, Video calls, and Sent. The inbox lists five emails. The open email from the Dean\'s Office says the faculty meeting moved to Friday at 2:00 PM. It has a calendar invite for Friday, December 4, from 2:00 to 3:00 PM with Accept and Decline buttons, a link to join the video call, and a shared document named Agenda.docx.', b);
}

/** Transaction processing system: a point-of-sale (POS) screen (600 x 380). */
export function tpsMock() {
  let b = R(196, 366, 208, 8, { r: 4, f: '#b9c1cc' }) + P('M276 346 L270 368 L330 368 L324 346 Z', '#4a5468', 'none', 0);
  b += R(12, 8, 576, 342, { r: 14, f: '#1f2632' }) + R(20, 16, 560, 326, { r: 6, f: '#f4f6f9' });
  const x = 20, y = 16, w = 560;
  b += `<path d="M${x + 6} ${y} L${x + w - 6} ${y} Q${x + w} ${y} ${x + w} ${y + 6} L${x + w} ${y + 36} L${x} ${y + 36} L${x} ${y + 6} Q${x} ${y} ${x + 6} ${y} Z" fill="${ORANGE}"/>` + T(x + 16, y + 23, 'SariMart POS', { size: 13.5, w: 800, c: '#fff' }) + T(x + w - 16, y + 23, 'Counter 2 · Cashier L. Santos · 9:14 AM', { size: 11, w: 600, c: '#fff', a: 'end' });
  b += T(x + 16, y + 60, 'Tap an item or scan its barcode', { size: 11, w: 600, c: MUTED });
  const items = [['Rice 5 kg', '₱320'], ['Eggs, 12 pcs', '₱96'], ['Cooking oil 1 L', '₱145'], ['Sugar 1 kg', '₱78'], ['Coffee 3-in-1', '₱135'], ['Sardines', '₱28'], ['Bread loaf', '₱65'], ['Milk 1 L', '₱99'], ['Bath soap', '₱42']];
  const TW = 100, TH = 72, G = 10, gx = x + 16, gy = y + 72;
  items.forEach(([n, p], k) => { const bx = gx + (k % 3) * (TW + G), by = gy + Math.floor(k / 3) * (TH + G); b += card(bx, by, TW, TH, { s: k === 0 ? ORANGE : '#dfe4ea', sw: k === 0 ? 1.8 : 1 }) + T(bx + 12, by + 28, n, { size: 11, w: 700 }) + T(bx + 12, by + 54, p, { size: 14, w: 800, c: ORANGEI }); });
  const sx = gx + 3 * TW + 2 * G + 16, sw = x + w - 16 - sx, sy = y + 52, sh = 3 * TH + 2 * G + 20;
  b += card(sx, sy, sw, sh) + T(sx + 14, sy + 26, 'Current sale', { size: 13, w: 800 }) + T(sx + sw - 14, sy + 26, 'No. 10482', { size: 10, w: 600, c: MUTED, a: 'end' }) + L(sx, sy + 40, sx + sw, sy + 40, '#e3e7ec', 1);
  const lines = [['Rice 5 kg', '1', '320.00'], ['Eggs, 12 pcs', '1', '96.00'], ['Cooking oil 1 L', '2', '290.00'], ['Sardines', '3', '84.00']];
  lines.forEach(([n, q, a2], k) => { const ly = sy + 64 + k * 26; b += T(sx + 14, ly, n, { size: 11, w: 600 }) + T(sx + 134, ly, '×' + q, { size: 11, w: 600, c: MUTED, a: 'end' }) + T(sx + sw - 14, ly, a2, { size: 11, w: 700, a: 'end' }); });
  b += L(sx + 14, sy + 160, sx + sw - 14, sy + 160, '#e3e7ec', 1) + T(sx + 14, sy + 186, 'Total', { size: 15, w: 800 }) + T(sx + sw - 14, sy + 186, '₱790.00', { size: 18, w: 800, a: 'end' });
  const bw = (sw - 28 - 16) / 3;
  [['Cash', GREEN], ['E-wallet', BLUE], ['Card', '#5a6b86']].forEach(([t, f], k) => { b += btn(sx + 14 + k * (bw + 8), sy + 202, bw, 32, t, f, '#fff', 11.5); });
  b += T(x + w / 2 - 92, y + 318, '', {});
  return wrap(600, 380, 'A made-up point-of-sale screen on a touchscreen terminal. The top bar says SariMart POS, Counter 2, Cashier L. Santos, 9:14 AM. On the left are buttons for items with prices, such as Rice 5 kg for 320 pesos and Eggs, 12 pieces, for 96 pesos. On the right, the current sale number 10482 lists rice, eggs, two bottles of cooking oil, and three cans of sardines, for a total of 790 pesos, with buttons to pay by cash, e-wallet, or card.', b);
}

/** Management information system: a scheduled daily report with an exception (600 x 384). */
export function misMock() {
  const b = browser(12, 8, 576, 392, 'reports.sarimart.ph', (x, y, w, h) => {
    const P0 = 20;
    let g = L(x, y + 46, x + w, y + 46, '#e3e7ec', 1);
    [['Scheduled', 0, ''], ['Exception', 1, '2'], ['On demand', 2, '']].forEach(([t, k, n]) => {
      const tx = x + P0 + k * 120, on = k === 0, tw = t.length * 7 + 2;
      g += T(tx, y + 29, t, { size: 12, w: on ? 700 : 500, c: on ? BLUE : SOFT }) + (on ? R(tx, y + 43, tw, 3, { r: 1.5, f: BLUE }) : '') + (n ? R(tx + tw + 6, y + 17, 18, 16, { r: 8, f: RED }) + T(tx + tw + 15, y + 28.5, n, { size: 10, w: 700, c: '#fff', a: 'middle' }) : '');
    });
    g += T(x + P0, y + 80, 'Daily sales report · Mati branch', { size: 14.5, w: 800 }) + T(x + P0, y + 99, 'Wed, December 2, 2026 · sent every day at 9:00 PM', { size: 10.5, w: 500, c: MUTED });
    g += R(x + w - P0 - 172, y + 68, 82, 30, { r: 8, f: '#fff', s: BLUE, sw: 1.2 }) + T(x + w - P0 - 131, y + 87.5, 'Download', { size: 11, w: 700, c: BLUE, a: 'middle' }) + btn(x + w - P0 - 82, y + 68, 82, 30, 'Print', BLUE, '#fff', 11);
    const cx = [x + P0 + 12, x + 210, x + 316, x + 420];
    const ty = y + 118;
    g += R(x + P0, ty, w - 2 * P0, 30, { r: 6, f: '#f4f6f9' }) + ['Item', 'Sold today', 'Sales', 'Stock left'].map((t, k) => T(cx[k], ty + 19.5, t, { size: 10.5, w: 700, c: MUTED })).join('');
    const rows = [['Rice 5 kg', '64 bags', '₱20,480', '12', true], ['Eggs, 12 pcs', '120 trays', '₱11,520', '85', false], ['Cooking oil 1 L', '48 bottles', '₱6,960', '40', false], ['Coffee 3-in-1', '75 packs', '₱10,125', '6', true]];
    rows.forEach(([a, q, s2, st, low], k) => {
      const ry = ty + 34 + k * 36;
      if (low) g += R(x + P0, ry, w - 2 * P0, 32, { r: 6, f: '#fdeeec' });
      g += T(cx[0], ry + 20.5, a, { size: 11.5, w: 700 }) + T(cx[1], ry + 20.5, q, { size: 11.5, w: 500, c: SOFT }) + T(cx[2], ry + 20.5, s2, { size: 11.5, w: 600 }) + T(cx[3], ry + 20.5, st, { size: 11.5, w: 800, c: low ? RED : INK });
      if (low) g += R(cx[3] + 24, ry + 8, 66, 17, { r: 8.5, f: RED }) + T(cx[3] + 57, ry + 20, 'Low stock', { size: 9.5, w: 700, c: '#fff', a: 'middle' });
      if (!low && !rows[k + 1]?.[4]) g += L(x + P0, ry + 34, x + w - P0, ry + 34, '#edf0f4', 1);
    });
    const fy = ty + 34 + 4 * 36 + 8;
    g += L(x + P0, fy, x + w - P0, fy, '#d5dbe4', 1) + T(cx[0], fy + 26, 'Total sales today', { size: 12, w: 800 }) + T(cx[2], fy + 26, '₱182,400', { size: 12.5, w: 800 });
    return g;
  });
  return wrap(600, 412, 'A made-up management information system in a web browser. Three tabs are Scheduled, Exception with 2 alerts, and On demand. The scheduled daily sales report of the Mati branch for Wednesday, December 2, 2026, is sent every day at 9:00 PM. A table lists each item, the number sold today, the sales, and the stock left. Rice 5 kilograms, with 12 left, and coffee 3-in-1, with 6 left, are marked in red as low stock. Total sales today are 182,400 pesos. There are Download and Print buttons.', b);
}

/** Decision support system: a what-if analysis of the price of rice (600 x 384). */
export function dssPic() {
  const b = appWin(12, 8, 576, 364, 'What-if analysis · Rice 5 kg · Mati branch', (x, y, w, h) => {
    const LW = 200, P0 = 18;
    let g = R(x, y, LW, h, { f: '#f6f7f9' }) + L(x + LW, y, x + LW, y + h, '#e3e7ec', 1);
    const lx = x + P0, lr = x + LW - P0;
    g += T(lx, y + 32, 'Try a new price', { size: 13, w: 800 });
    g += T(lx, y + 62, 'Price per bag', { size: 11, w: 600, c: SOFT }) + T(lr, y + 62, '₱300', { size: 13.5, w: 800, c: BLUE, a: 'end' });
    g += R(lx, y + 76, lr - lx, 6, { r: 3, f: '#d5dbe4' }) + R(lx, y + 76, (lr - lx) * 0.25, 6, { r: 3, f: BLUE }) + C(lx + (lr - lx) * 0.25, y + 79, 8, '#fff', BLUE, 2.4);
    g += T(lx, y + 102, '₱280', { size: 9.5, w: 600, c: MUTED }) + T(lr, y + 102, '₱360', { size: 9.5, w: 600, c: MUTED, a: 'end' });
    g += L(lx, y + 118, lr, y + 118, '#e3e7ec', 1);
    g += T(lx, y + 142, 'Cost per bag', { size: 11, w: 600, c: SOFT }) + T(lr, y + 142, '₱270', { size: 12, w: 800, a: 'end' });
    g += T(lx, y + 166, 'Data used', { size: 11, w: 600, c: SOFT }) + T(lr, y + 166, '2 years of sales', { size: 11, w: 700, a: 'end' });
    g += btn(lx, y + 184, lr - lx, 34, 'Predict', BLUE, '#fff', 12.5);
    g += R(lx, y + 234, lr - lx, 80, { r: 8, f: AMBERW }) + T(lx + 14, y + 258, 'The system predicts.', { size: 11, w: 800, c: ORANGEI }) + T(lx + 14, y + 276, 'The manager decides.', { size: 11, w: 800, c: ORANGEI }) + T(lx + 14, y + 298, 'A prediction can be wrong.', { size: 10, w: 500, c: SOFT });
    // results
    const rx = x + LW + 20, rw = w - LW - 40, cw = (rw - 14) / 2;
    g += T(rx, y + 32, 'Predicted results per day', { size: 13, w: 800 });
    [['Now, at ₱320', '64 bags', '₱3,200 profit', '#5a6b86', '#fff', GREENI], ['What if ₱300?', '82 bags', '₱2,460 profit', BLUE, '#f2f7fe', ORANGEI]].forEach(([t, bags, pr, c, f, pc], k) => {
      const cx = rx + k * (cw + 14);
      g += card(cx, y + 46, cw, 104, { f, s: k ? BLUE : '#dfe4ea', sw: k ? 1.5 : 1 }) + T(cx + 14, y + 70, t, { size: 11.5, w: 700, c }) + T(cx + 14, y + 102, bags, { size: 21, w: 800 }) + T(cx + 14, y + 118, 'sold', { size: 10, w: 500, c: MUTED }) + T(cx + 14, y + 138, pr, { size: 12, w: 700, c: pc });
    });
    g += T(rx, y + 178, 'Predicted bags per day at each price', { size: 11, w: 700, c: SOFT });
    const prices = [280, 300, 320, 340, 360], bags = [101, 82, 64, 49, 37];
    const base = y + 300, step = rw / 5, bw2 = 34;
    g += L(rx, base, rx + rw, base, '#c9d0da', 1);
    bags.forEach((v, k) => { const cx = rx + step * (k + 0.5), bh = v * 0.92; g += R(cx - bw2 / 2, base - bh, bw2, bh, { r: 3, f: k === 1 ? BLUE : k === 2 ? '#8a96a8' : '#cbd8ec' }) + T(cx, base - bh - 6, String(v), { size: 10, w: 700, c: SOFT, a: 'middle' }) + T(cx, base + 17, '₱' + prices[k], { size: 10, w: 600, c: MUTED, a: 'middle' }); });
    return g;
  });
  return wrap(600, 384, 'A made-up decision support system: a what-if analysis for Rice 5 kg in the Mati branch. On the left, the manager moves a slider to try a price of 300 pesos per bag. The cost per bag is 270 pesos, and the system uses 2 years of sales data. A note says the system predicts, the manager decides, and a prediction can be wrong. On the right, now at 320 pesos, the branch sells about 64 bags a day for 3,200 pesos of profit. At 300 pesos, the system predicts 82 bags a day but only 2,460 pesos of profit. A bar chart shows the predicted bags per day at prices from 280 to 360 pesos: 101, 82, 64, 49, and 37.', b);
}

/** Executive information system: a company dashboard with outside data (600 x 392). */
export function eisMock() {
  const b = appWin(12, 8, 576, 372, 'SariMart executive dashboard · 2026', (x, y, w, h) => {
    const P0 = 16, G0 = 12;
    let g = R(x, y, w, h, { f: '#f4f6f9' });
    const kw = (w - 2 * P0 - 3 * G0) / 4;
    const kpi = [['Sales this year', '₱418M', '▲ 21%', GREENI], ['Profit margin', '6.8%', 'was 6.4%', MUTED], ['Stores', '12', 'in Mindanao', MUTED], ['Customers a day', '21,400', '▲ 9%', GREENI]];
    kpi.forEach(([t, v, ch, c], k) => { const kx = x + P0 + k * (kw + G0); g += card(kx, y + P0, kw, 66) + T(kx + 12, y + P0 + 22, t, { size: 10.5, w: 600, c: MUTED }) + T(kx + 12, y + P0 + 50, v, { size: 19, w: 800 }) + T(kx + kw - 12, y + P0 + 50, ch, { size: 10, w: 700, c, a: 'end' }); });
    const cy = y + P0 + 66 + G0, ch = 168, lw = (w - 2 * P0 - G0) * 0.6, rw = w - 2 * P0 - G0 - lw;
    g += card(x + P0, cy, lw, ch) + T(x + P0 + 14, cy + 24, 'Yearly sales (₱ millions)', { size: 11, w: 700, c: SOFT });
    const vals = [210, 248, 290, 345, 418], yrs = ['2022', '2023', '2024', '2025', '2026'];
    const px = (k) => x + P0 + 50 + k * ((lw - 74) / 4), py = (v) => cy + ch - 32 - (v - 190) * 0.46;
    [200, 300, 400].forEach((v) => { g += L(x + P0 + 38, py(v), x + P0 + lw - 14, py(v), '#edf0f4', 1) + T(x + P0 + 32, py(v) + 3.5, String(v), { size: 9, w: 600, c: MUTED, a: 'end' }); });
    g += P('M' + vals.map((v, k) => `${px(k)} ${py(v)}`).join(' L'), 'none', BLUE, 2.6) + vals.map((v, k) => C(px(k), py(v), 3.6, '#fff', BLUE, 2) + T(px(k), cy + ch - 12, yrs[k], { size: 9.5, w: 600, c: MUTED, a: 'middle' })).join('');
    const bx = x + P0 + lw + G0;
    g += card(bx, cy, rw, ch) + T(bx + 14, cy + 24, 'Sales by area', { size: 11, w: 700, c: SOFT });
    [['Davao Oriental', 0.92], ['Davao del Norte', 0.74], ['Davao City', 0.66], ['Davao del Sur', 0.48]].forEach(([n, f], k) => { const by = cy + 50 + k * 30; g += T(bx + 14, by, n, { size: 10, w: 600 }) + bar(bx + 14, by + 7, rw - 28, 7, f, k === 0 ? BLUE : '#a9c1e4'); });
    const oy = cy + ch + G0;
    g += R(x + P0, oy, w - 2 * P0, 50, { r: 8, f: AMBERW }) + T(x + P0 + 14, oy + 21, 'Outside data', { size: 10.5, w: 800, c: ORANGEI }) + T(x + P0 + 14, oy + 38, 'News today says a rival chain plans two new stores in Mati.', { size: 11, w: 600, c: SOFT });
    return g;
  });
  return wrap(600, 392, 'A made-up executive information system: the SariMart executive dashboard for 2026. Four key numbers are at the top: sales this year of 418 million pesos, up 21 percent; a profit margin of 6.8 percent, up from 6.4 percent; 12 stores in Mindanao; and 21,400 customers a day, up 9 percent. A line chart shows yearly sales rising from 210 million pesos in 2022 to 418 million in 2026. A bar chart compares sales by area, and Davao Oriental is highest. A box of outside data says a rival chain plans two new stores in Mati.', b);
}

/** Enterprise resource planning (ERP): one student record that every office sees (600 x 384). */
export function erpMock() {
  const b = browser(12, 8, 576, 384, 'erp.univ.edu.ph', (x, y, w, h) => {
    const SW = 150;
    let g = R(x, y, SW, h, { f: '#24344f' }) + T(x + 18, y + 30, 'University ERP', { size: 13, w: 800, c: '#fff' });
    ['Cashier', 'Registrar', 'Accounting', 'Human resources', 'Library', 'Supplies'].forEach((t, k) => { const ny = y + 52 + k * 34; g += (k === 1 ? R(x + 10, ny, SW - 20, 28, { r: 7, f: '#3d5a86' }) : '') + T(x + 22, ny + 18.5, t, { size: 11.5, w: k === 1 ? 700 : 500, c: k === 1 ? '#fff' : '#b9c8de' }); });
    g += T(x + 18, y + h - 18, 'Signed in at the Registrar', { size: 9.5, w: 500, c: '#8fa3c4' });
    const mx = x + SW + 20, mw = w - SW - 40;
    g += T(mx, y + 28, 'Student record', { size: 10.5, w: 600, c: MUTED }) + T(mx, y + 50, 'Cruz, Ana · 2026-0142', { size: 15, w: 800 }) + T(mx, y + 68, 'BSIT 1A · 1st semester 2026', { size: 11, w: 500, c: SOFT });
    const rows = [['Fees', 'Paid ₱12,450', 'Cashier · today, 9:05 AM', GREEN], ['Grades', 'All complete', 'Registrar · June 2026', GREEN], ['Library', 'No books due', 'Library · today', GREEN], ['Scholarship', 'Approved', 'Accounting · Nov 2026', BLUE]];
    rows.forEach(([a, v, src, c], k) => {
      const ry = y + 84 + k * 50, bw = v.length * 6.4 + 18;
      g += card(mx, ry, mw, 42) + T(mx + 14, ry + 25.5, a, { size: 11.5, w: 700, c: SOFT }) + R(mx + 104, ry + 12, bw, 18, { r: 9, f: c }) + T(mx + 104 + bw / 2, ry + 24.5, v, { size: 10, w: 700, c: '#fff', a: 'middle' }) + T(mx + mw - 14, ry + 25.5, 'from ' + src, { size: 9.5, w: 500, c: MUTED, a: 'end' });
    });
    const fy = y + 84 + 4 * 50 + 6;
    g += btn(mx, fy, 150, 32, 'Print class schedule', BLUE, '#fff', 11) + R(mx + 162, fy, mw - 162, 32, { r: 8, f: GREENW }) + T(mx + 176, fy + 20.5, 'All offices use one shared database.', { size: 10.5, w: 700, c: GREENI });
    return g;
  });
  return wrap(600, 404, 'A made-up enterprise resource planning system for a university. The left menu has Cashier, Registrar, Accounting, Human resources, Library, and Supplies, and the user is signed in at the Registrar. The student record of Ana Cruz, 2026-0142, BSIT 1A, shows fees paid, 12,450 pesos, from the Cashier today at 9:05 AM; grades complete, from the Registrar; no library books due, from the Library; and a scholarship approved, from Accounting. A button prints the class schedule. A note says all offices use one shared database.', b);
}

/* ================= definition pictures for Part 1 (200 x 150), detailed ================= */
export function isDefDet(kind) {
  let b = '', alt = '';
  if (kind === 'data') {
    // loose enrollment slips on a desk: single facts, not yet organized
    b = R(4, 106, 192, 40, { r: 10, f: '#e9dccb' }) + R(4, 20, 192, 96, { r: 10, f: '#f1ebe2' });
    const slip = (x, y, rot, t1, t2) => `<g transform="rotate(${rot} ${x + 40} ${y + 22})">` + R(x + 2, y + 3, 80, 44, { r: 3, f: 'rgba(0,0,0,0.08)' }) + R(x, y, 80, 44, { r: 3, f: '#fff', s: INK, sw: 1.3 }) + R(x, y, 80, 9, { r: 3, f: '#f6c9a8' }) + R(x, y + 6, 80, 3, { f: '#f6c9a8' }) + T(x + 6, y + 22, t1, { size: 7.5, w: 600, c: MUTED }) + T(x + 6, y + 37, t2, { size: 11.5, w: 700, c: '#2b4c86', mono: true }) + '</g>';
    b += slip(10, 30, -7, 'Student no.', '2026-0142') + slip(104, 22, 6, 'Program', 'BSIT') + slip(22, 78, 4, 'Name', 'Cruz, Ana') + slip(112, 76, -5, 'Section', '1A');
    b += P('M152 18 L160 14 Q166 12 167 18 L170 40 Q171 46 165 47 L162 26', 'none', '#8a96a8', 2);
    b += G(14, 142, 1, P('M0 0 L44 -10 L46 -6 L2 4 Z', '#2f4f7d', INK, 1.1) + P('M44 -10 L52 -11 L46 -6 Z', '#e9c46a', INK, 1));
    alt = 'Loose paper slips on a desk. Each slip has one fact: student number 2026-0142, program BSIT, name Cruz, Ana, and section 1A. The facts are not organized yet, so they are data.';
  } else if (kind === 'info') {
    // a phone (normal phone shape) that shows an organized, useful message: BSIT 1A is almost full
    b = E(100, 184, 62, 7, 'rgba(24,35,58,0.10)') + C(100, 96, 72, '#dcefe2');
    b += phone(54, 4, 92, 174, (x, y, w) => {
      let g = T(x + 2, y + 12, 'Sections', { size: 10, w: 800 });
      g += R(x, y + 20, w, 74, { r: 7, f: '#fff8ec', s: AMBER, sw: 1.3 }) + T(x + 7, y + 37, 'BSIT 1A', { size: 11, w: 800 }) + T(x + 7, y + 51, '44 of 45 filled', { size: 8, w: 600, c: SOFT }) + bar(x + 7, y + 58, w - 14, 5, 0.97, AMBER) + T(x + 7, y + 80, '1 slot left', { size: 10, w: 800, c: ORANGEI });
      g += R(x, y + 98, w, 24, { r: 6, f: '#fff', s: LINE, sw: 1 }) + T(x + 6, y + 114, 'BSIT 1B', { size: 8.5, w: 700 }) + T(x + w - 6, y + 114, '16 left', { size: 8, w: 700, c: GREENI, a: 'end' });
      g += R(x, y + 126, w, 24, { r: 6, f: '#fff', s: LINE, sw: 1 }) + T(x + 6, y + 142, 'BSCS 1B', { size: 8.5, w: 700 }) + T(x + w - 6, y + 142, 'Full', { size: 8, w: 700, c: RED, a: 'end' });
      return g;
    });
    b += checkMark(154, 34, 11);
    alt = 'A phone shows a list of sections. The card for BSIT 1A says 44 of 45 slots are filled and only 1 slot is left. BSIT 1B has 16 slots left, and BSCS 1B is full. The facts are organized and useful, so they are information.';
  } else {
    // people + hardware + software + network + data working together
    b = R(4, 112, 192, 34, { r: 10, f: '#e4e8ee' }) + R(4, 8, 192, 110, { r: 10, f: '#eef3f9' });
    b += cloud(70, 12, 62) + L(102, 44, 102, 58, '#7d97bd', 1.6) + L(58, 86, 88, 50, '#7d97bd', 1.6) + L(124, 44, 150, 56, '#7d97bd', 1.6);
    b += G(38, 52, 0.48, legs({ pants: '#4a5468' }) + person({ shirt: ORANGE, hairStyle: 'long', top: 'tee', arms: 'hold' })) + R(32, 96, 12, 20, { r: 2.5, f: '#1d2533', s: INK, sw: 1 }) + R(34, 98, 8, 15, { r: 1.5, f: '#dfe9f6' });
    b += rack(146, 50, 40, 82, 3);
    b += counter(74, 113, 64, 26, { panels: 1 }) + laptop(84, 83, 44, (x, y, w) => R(x, y, w, 5, { f: '#2f4f7d' }) + L(x + 3, y + 10, x + w - 6, y + 10, '#c9d2df', 2) + L(x + 3, y + 15, x + w - 12, y + 15, '#c9d2df', 2));
    alt = 'A student with a phone, a laptop that runs the enrollment system, and a school server, all connected through the Internet. People, hardware, software, data, and a network work together.';
  }
  return wrap(200, kind === 'info' ? 194 : 150, alt, b).replace('class="clean det"', 'class="clean def-pic det"');
}

/* ================= PART 3 (chat 79, round 2) ================= */
// one office desk: a clerk, a monitor with Ana's fee status, and (optional) its own small server
const office = (cx, y, name, paid, own, shirt, hs) => {
  let g = who(cx - 46, y + 14, 0.58, { shirt, hairStyle: hs, top: 'collar', mood: paid ? 'smile' : 'flat' });
  g += monitor(cx - 22, y + 8, 80, 54, (x, yy, w) => R(x, yy, w, 10, { f: '#2f4f7d' }) + T(x + w / 2, yy + 8, name, { size: 7.5, w: 700, c: '#fff', a: 'middle' }) + T(x + 4, yy + 22, 'Ana Cruz', { size: 8.5, w: 800 }) + T(x + 4, yy + 35, 'Fees', { size: 7.5, w: 600, c: MUTED }) + R(x + 24, yy + 26, paid ? 30 : 38, 13, { r: 6.5, f: paid ? GREEN : RED }) + T(x + 24 + (paid ? 15 : 19), yy + 35.5, paid ? 'Paid' : 'Unpaid', { size: 7.5, w: 700, c: '#fff', a: 'middle' }));
  if (own) g += rack(cx + 62, y + 30, 22, 56, 2);
  g += counter(cx - 84, y + 86, 172, 36, { panels: 2 });
  return g + T(cx, y + 142, name + ' office', { size: 12.5, w: 800, a: 'middle' });
};
/** Before and after ERP at a university (600 x 690). */
export function erpStoryPic() {
  let b = R(0, 0, 600, 330, { r: 16, f: '#f6f1ea' });
  b += head(16, 14, 1, 'Before, each office keeps its own records');
  b += office(108, 64, 'Cashier', true, true, '#8a6fb0', 'short') + office(300, 64, 'Registrar', false, true, '#3f8a5a', 'long') + office(492, 64, 'Accounting', false, true, '#b8573a', 'bun');
  [204, 396].forEach((x) => { b += C(x, 100, 13, '#fff', RED, 2) + L(x - 6, 94, x + 6, 106, RED, 2.4) + L(x + 6, 94, x - 6, 106, RED, 2.4); });
  b += T(300, 236, 'Each office has its own server and its own copy of the data.', { size: 12, w: 600, c: SOFT, a: 'middle' });
  b += strip(16, 254, 568, ['The cashier\'s copy says Paid, but the other copies', 'still say Unpaid, because the records are not connected.'], 'warn');
  const Y = 344;
  b += R(0, Y, 600, 358, { r: 16, f: '#eef5f0' });
  b += head(16, Y + 14, 2, 'After, every office uses one shared database', GREEN);
  b += office(108, Y + 56, 'Cashier', true, false, '#8a6fb0', 'short') + office(300, Y + 56, 'Registrar', true, false, '#3f8a5a', 'long') + office(492, Y + 56, 'Accounting', true, false, '#b8573a', 'bun');
  b += P(`M108 ${Y + 206} Q108 ${Y + 240} 262 ${Y + 244}`, 'none', '#7d97bd', 2) + P(`M492 ${Y + 206} Q492 ${Y + 240} 338 ${Y + 244}`, 'none', '#7d97bd', 2) + L(300, Y + 206, 300, Y + 224, '#7d97bd', 2);
  [108, 300, 492].forEach((x) => { b += C(x, Y + 206, 3, '#7d97bd'); });
  b += rack(266, Y + 222, 68, 60, 3) + T(300, Y + 298, 'one shared database', { size: 12.5, w: 800, a: 'middle', c: GREENI });
  b += strip(16, Y + 310, 568, 'When Ana pays at the cashier, every office sees it at once.', 'ok');
  return wrap(600, 702, 'Two panels about a student, Ana Cruz, who paid her fees. 1, before: the cashier, registrar, and accounting offices each have their own server and their own copy of the data. The cashier screen says Paid, but the registrar and accounting screens still say Unpaid, because the records are not connected. 2, after: the three offices are connected to one shared database, and all three screens say Paid. When Ana pays at the cashier, every office sees it at once.', b);
}

// a 3D printer (x, y top-left, about 150 x 170)
const printer3d = (x, y) => {
  let g = R(x, y, 150, 164, { r: 6, f: '#e9edf2', s: INK, sw: 1.6 }) + R(x + 10, y + 10, 130, 122, { r: 3, f: '#fbfcfd', s: INK, sw: 1.2 });
  g += R(x + 14, y + 26, 122, 7, { r: 2, f: '#8792a4', s: INK, sw: 1 }) + R(x + 62, y + 22, 26, 22, { r: 3, f: ORANGE, s: INK, sw: 1.2 }) + P(`M${x + 72} ${y + 44} L${x + 78} ${y + 44} L${x + 75} ${y + 52} Z`, INK, 'none', 0);
  g += L(x + 18, y + 33, x + 18, y + 128, '#aab3c0', 3) + L(x + 132, y + 33, x + 132, y + 128, '#aab3c0', 3);
  g += R(x + 26, y + 112, 98, 8, { r: 2, f: '#4a5468', s: INK, sw: 1 });
  g += R(x, y + 136, 150, 28, { r: 6, f: '#2f3747', s: INK, sw: 1.4 }) + R(x + 12, y + 143, 46, 14, { r: 2, f: '#9fd3b0' }) + T(x + 35, y + 153.5, '62%', { size: 9, w: 800, c: '#1d4d2f', a: 'middle' }) + C(x + 132, y + 150, 6, '#55607a', INK, 1);
  g += C(x + 168, y + 40, 18, '#4f88c8', INK, 1.4) + C(x + 168, y + 40, 6, '#e9edf2', INK, 1.2) + P(`M${x + 152} ${y + 46} Q${x + 120} ${y + 6} ${x + 86} ${y + 22}`, 'none', '#4f88c8', 1.6);
  return g;
};
// an L-shaped bracket in 3D (x, y = front-bottom-left corner)
const bracket = (x, y, s = 1, f = '#7fa8d8', line = INK) => G(x, y, s, P('M0 0 L60 0 L78 -12 L18 -12 Z', shadeOf(f, 1.08), line, 1.3) + P('M0 0 L0 -8 L60 -8 L60 0 Z', f, line, 1.3) + P('M60 0 L78 -12 L78 -20 L60 -8 Z', shadeOf(f, 0.85), line, 1.3) + P('M0 -8 L0 -46 L10 -46 L10 -8 Z', f, line, 1.3) + P('M0 -46 L18 -58 L28 -58 L10 -46 Z', shadeOf(f, 1.08), line, 1.3) + P('M10 -46 L28 -58 L28 -20 L10 -8 Z', shadeOf(f, 0.85), line, 1.3) + E(40, -6, 7, 3, '#fff', line, 1.1));
/** CAD and CAM: design a part on a computer, then a 3D printer makes it (600 x 380). */
export function cadPic() {
  let b = R(0, 0, 600, 380, { r: 16, f: WASH });
  b += head(16, 14, 1, 'Design it (CAD)') + head(372, 14, 2, 'Make it (CAM)');
  b += monitor(96, 54, 236, 150, (x, y, w, h) => {
    let g = R(x, y, w, h, { f: '#1e2633' }) + R(x, y, w, 14, { f: '#2b3446' }) + T(x + 6, y + 10, 'CAD · bracket.dwg', { size: 8, w: 700, c: '#cfd8e6' });
    g += R(x, y + 14, 22, h - 14, { f: '#262f3e' }) + [0, 1, 2, 3, 4].map((k) => R(x + 5, y + 20 + k * 18, 12, 12, { r: 2, f: k === 1 ? '#4f88c8' : '#3a4458' })).join('');
    for (let gx = x + 30; gx < x + w; gx += 16) g += L(gx, y + 16, gx, y + h, '#28313f', 1);
    for (let gy = y + 22; gy < y + h; gy += 16) g += L(x + 24, gy, x + w, gy, '#28313f', 1);
    g += bracket(x + 70, y + 108, 1.25, '#2a4566', '#7fb4f0');
    g += L(x + 70, y + 118, x + 145, y + 118, '#f2c14e', 1.2) + T(x + 108, y + 128, '60 mm', { size: 8.5, w: 700, c: '#f2c14e', a: 'middle' });
    return g;
  });
  b += who(52, 128, 0.72, { shirt: '#3f8a5a', hairStyle: 'short', top: 'polo', glasses: true });
  b += counter(14, 218, 336, 70, { panels: 2 }) + keyboard(150, 204, 90, 13) + mouse(258, 211);
  b += P('M344 136 L374 136', 'none', BLUE, 2.4) + ARR(366, 136, 382, 136, BLUE, 2.4) + T(362, 124, 'same file', { size: 10.5, w: 700, c: BLUE, a: 'middle' });
  b += printer3d(394, 62) + bracket(450, 172, 0.9);
  b += R(380, 230, 210, 6, { r: 2, f: '#cfd6df', s: INK, sw: 1.2 });
  b += strip(16, 304, 568, ['The machine follows the same design file,', 'so the part comes out the same as the drawing.'], 'note');
  return wrap(600, 380, 'Two steps. 1, design it with CAD: an engineering student at a desk draws a metal bracket that is 60 millimeters long in a CAD program, on a dark grid. 2, make it with CAM: the same design file goes to a 3D printer, which prints the same bracket. A note says the machine follows the same design file, so the part comes out the same as the drawing.', b);
}

/** Two AI systems on phones: a recommendation system and a chatbot (600 x 430). Redrawn chat 82. */
export function aiPic() {
  let b = R(0, 0, 600, 430, { r: 16, f: WASH });
  const PW = 214, PH = 372, PY = 10;
  const screen = (id, px, body) => clip(id, px + 3.5, PY + 3.5, PW - 7, PH - 7, PW * 0.12, body);
  /* ---------- LEFT: ShopKo, a recommendation system ---------- */
  const lx = 50, sx = lx + 3.5, sw = PW - 7, pad = 12, y0 = PY;
  let L1 = R(sx, y0 + 20, sw, 34, { f: ORANGE });
  L1 += T(sx + pad + 2, y0 + 42, 'ShopKo', { size: 13.5, w: 800, c: '#fff' });
  // cart icon with a count
  const cx = sx + sw - 30, cy = y0 + 30;
  L1 += P(`M${cx - 6} ${cy} L${cx - 2} ${cy} L${cx + 1} ${cy + 11} L${cx + 11} ${cy + 11} L${cx + 13} ${cy + 4} L${cx - 1} ${cy + 4}`, 'none', '#fff', 1.6) + C(cx + 2.5, cy + 14.5, 1.6, '#fff') + C(cx + 9.5, cy + 14.5, 1.6, '#fff');
  L1 += C(cx + 15, cy - 1, 6, '#fff') + T(cx + 15, cy + 2.3, '1', { size: 8, w: 800, c: ORANGEI, a: 'middle' });
  // what the shopper bought
  L1 += T(sx + pad, y0 + 74, 'Your last order', { size: 10, w: 700, c: SOFT });
  L1 += R(sx + pad, y0 + 82, sw - 2 * pad, 54, { r: 9, f: '#fff', s: LINE, sw: 1.1 });
  L1 += riceSack(sx + pad + 10, y0 + 87, 0.72);
  L1 += T(sx + pad + 54, y0 + 104, 'Rice, 5 kg', { size: 12, w: 800 }) + T(sx + pad + 54, y0 + 121, '₱320', { size: 10, w: 600, c: SOFT });
  L1 += C(sx + pad + 93, y0 + 117.5, 5.5, '#e3f3e8') + P(`M${sx + pad + 90.5} ${y0 + 117.5} l2 2 l3.5 -4`, 'none', GREEN, 1.3) + T(sx + pad + 102, y0 + 121, 'Delivered', { size: 9.5, w: 600, c: GREEN });
  // recommendations
  L1 += T(sx + pad, y0 + 160, 'Recommended for you', { size: 11.5, w: 800, c: ORANGEI });
  L1 += T(sx + pad, y0 + 174, 'Shoppers who bought rice often', { size: 9, w: 500, c: MUTED }) + T(sx + pad, y0 + 186, 'bought these too.', { size: 9, w: 500, c: MUTED });
  const cw = (sw - 20 - 10) / 3, ctop = y0 + 194, ch = 120;
  const items = [['Soy sauce', '1 liter', '₱58', '#f1e7da'], ['Eggs', '12 pieces', '₱96', '#f6efe2'], ['Cooking oil', '1 liter', '₱145', '#fbf2d6']];
  items.forEach(([n, size, price, bg], k) => {
    const ix = sx + 10 + k * (cw + 5), mid = ix + cw / 2;
    L1 += R(ix, ctop, cw, ch, { r: 8, f: '#fff', s: LINE, sw: 1.1 }) + R(ix + 5, ctop + 5, cw - 10, 54, { r: 6, f: bg });
    const by = ctop + 5;
    if (k === 0) { // soy sauce bottle: neck, red cap, label
      L1 += P(`M${mid - 3} ${by + 9} L${mid + 3} ${by + 9} L${mid + 3} ${by + 17} Q${mid + 9} ${by + 21} ${mid + 9} ${by + 28} L${mid + 9} ${by + 48} Q${mid + 9} ${by + 51} ${mid + 6} ${by + 51} L${mid - 6} ${by + 51} Q${mid - 9} ${by + 51} ${mid - 9} ${by + 48} L${mid - 9} ${by + 28} Q${mid - 9} ${by + 21} ${mid - 3} ${by + 17} Z`, '#4a2416', INK, 1.1);
      L1 += R(mid - 4, by + 4, 8, 6, { r: 1.5, f: RED, s: INK, sw: 0.9 }) + R(mid - 8, by + 31, 16, 12, { r: 1.5, f: '#f7efe3', s: INK, sw: 0.7 }) + L(mid - 5, by + 35.5, mid + 5, by + 35.5, '#b0362b', 1.3) + L(mid - 4, by + 39.5, mid + 4, by + 39.5, '#8a7a66', 0.8);
    } else if (k === 1) { // open egg tray, 2 rows of 3 eggs
      L1 += P(`M${mid - 21} ${by + 30} L${mid + 21} ${by + 30} L${mid + 18} ${by + 46} L${mid - 18} ${by + 46} Z`, '#d9c4a3', INK, 1.1);
      L1 += [0, 1, 2].map((j) => E(mid - 12 + j * 12, by + 25, 5.4, 6.8, '#fbf4e6', INK, 1)).join('');
      L1 += [0, 1, 2].map((j) => E(mid - 12 + j * 12, by + 33, 5.6, 7, '#fff8ec', INK, 1)).join('');
      L1 += P(`M${mid - 21} ${by + 30} L${mid + 21} ${by + 30}`, 'none', INK, 1.1) + [0, 1].map((j) => L(mid - 6 + j * 12, by + 34, mid - 6 + j * 12, by + 45, '#b79f7c', 0.8)).join('');
    } else { // plastic oil bottle with a handle, green cap, label
      L1 += P(`M${mid - 3} ${by + 10} L${mid + 4} ${by + 10} L${mid + 4} ${by + 15} Q${mid + 11} ${by + 18} ${mid + 11} ${by + 25} L${mid + 11} ${by + 48} Q${mid + 11} ${by + 51} ${mid + 8} ${by + 51} L${mid - 8} ${by + 51} Q${mid - 11} ${by + 51} ${mid - 11} ${by + 48} L${mid - 11} ${by + 25} Q${mid - 11} ${by + 18} ${mid - 3} ${by + 15} Z`, '#f2c14e', INK, 1.1);
      L1 += P(`M${mid + 4} ${by + 17} Q${mid + 9} ${by + 19} ${mid + 7} ${by + 25}`, 'none', '#c9971f', 1);
      L1 += R(mid - 4, by + 5, 9, 6, { r: 1.5, f: GREEN, s: INK, sw: 0.9 }) + R(mid - 9, by + 30, 18, 12, { r: 1.5, f: '#fffaf0', s: INK, sw: 0.7 }) + L(mid - 6, by + 34.5, mid + 6, by + 34.5, GREEN, 1.3) + L(mid - 5, by + 38.5, mid + 5, by + 38.5, '#8a7a66', 0.8);
      L1 += P(`M${mid - 9} ${by + 46} L${mid + 9} ${by + 46}`, 'none', '#e0ad33', 1);
    }
    L1 += T(ix + 6, ctop + 75, n, { size: 9.2, w: 700 }) + T(ix + 6, ctop + 87, size, { size: 8.5, w: 500, c: MUTED });
    L1 += T(ix + 6, ctop + 101, price, { size: 10, w: 800, c: INK });
    L1 += R(ix + 5, ctop + 104, cw - 10, 12, { r: 6, f: ORANGEW, s: ORANGE, sw: 0.8 }) + T(mid, ctop + 113, '+ Add', { size: 8, w: 800, c: ORANGEI, a: 'middle' });
  });
  // bottom tab bar
  const ny = y0 + PH - 46;
  L1 += L(sx, ny, sx + sw, ny, LINE, 1);
  const tabs = ['Home', 'Orders', 'Account'];
  tabs.forEach((t, k) => {
    const tx = sx + sw * (k + 0.5) / 3, on = k === 0, c = on ? ORANGE : '#9aa3af';
    if (k === 0) L1 += P(`M${tx - 6} ${ny + 15} L${tx} ${ny + 9} L${tx + 6} ${ny + 15} L${tx + 6} ${ny + 21} L${tx - 6} ${ny + 21} Z`, 'none', c, 1.4);
    if (k === 1) L1 += R(tx - 5, ny + 8, 10, 13, { r: 1.5, f: 'none', s: c, sw: 1.3 }) + L(tx - 2.5, ny + 12, tx + 2.5, ny + 12, c, 1.1) + L(tx - 2.5, ny + 15.5, tx + 2.5, ny + 15.5, c, 1.1);
    if (k === 2) L1 += C(tx, ny + 11.5, 3.2, 'none', c, 1.3) + P(`M${tx - 6} ${ny + 21} Q${tx} ${ny + 13} ${tx + 6} ${ny + 21}`, 'none', c, 1.3);
    L1 += T(tx, ny + 31, t, { size: 7.5, w: on ? 700 : 500, c, a: 'middle' });
  });
  b += phone(lx, PY, PW, PH) + screen('aiL', lx, L1);

  /* ---------- RIGHT: Campus Helper, an AI chatbot ---------- */
  const rx = 336, tx0 = rx + 3.5, tw = PW - 7, BLUEC = '#2f5d9e', BOTB = '#eef1f5';
  let R1 = R(tx0, y0 + 20, tw, 40, { f: '#24416b' });
  R1 += C(tx0 + 24, y0 + 40, 11, '#4f88c8') + P(`M${tx0 + 24} ${y0 + 33} L${tx0 + 26} ${y0 + 38} L${tx0 + 31} ${y0 + 40} L${tx0 + 26} ${y0 + 42} L${tx0 + 24} ${y0 + 47} L${tx0 + 22} ${y0 + 42} L${tx0 + 17} ${y0 + 40} L${tx0 + 22} ${y0 + 38} Z`, '#fff');
  R1 += T(tx0 + 42, y0 + 38, 'Campus Helper', { size: 12.5, w: 800, c: '#fff' }) + T(tx0 + 42, y0 + 51, 'AI assistant', { size: 8.5, w: 500, c: '#b9cbe6' });
  const lineH = 13.5, fs = 10;
  const bubble = (yy, lines, me, extraH = 0, fixW = 0) => {
    const bw = fixW || Math.max(...lines.map((t) => t.length)) * 5.55 + 22, bh = 12 + lines.length * lineH + extraH;
    const bx = me ? tx0 + tw - pad - bw : tx0 + pad + 22;
    let g = R(bx, yy, bw, bh, { r: 11, f: me ? BLUEC : BOTB });
    g += me ? R(bx + bw - 11, yy + bh - 11, 11, 11, { r: 3, f: BLUEC }) : R(bx, yy + bh - 11, 11, 11, { r: 3, f: BOTB });
    if (!me) g += C(tx0 + pad + 8, yy + bh - 8, 8, '#4f88c8') + P(`M${tx0 + pad + 8} ${yy + bh - 13} L${tx0 + pad + 9.4} ${yy + bh - 9.4} L${tx0 + pad + 13} ${yy + bh - 8} L${tx0 + pad + 9.4} ${yy + bh - 6.6} L${tx0 + pad + 8} ${yy + bh - 3} L${tx0 + pad + 6.6} ${yy + bh - 6.6} L${tx0 + pad + 3} ${yy + bh - 8} L${tx0 + pad + 6.6} ${yy + bh - 9.4} Z`, '#fff');
    g += lines.map((t, k) => T(bx + 11, yy + 18.5 + k * lineH, t, { size: fs, w: me ? 600 : 500, c: me ? '#fff' : INK })).join('');
    return { g, bx, bw, bh };
  };
  let yy = y0 + 70;
  let m = bubble(yy, ['When is the last day', 'to drop a subject?'], true); R1 += m.g; yy += m.bh + 8;
  m = bubble(yy, ['The last day to drop a', 'subject is October 10.', 'Do you want the form?'], false); R1 += m.g; yy += m.bh + 8;
  m = bubble(yy, ['Yes, please.'], true); R1 += m.g; yy += m.bh + 8;
  m = bubble(yy, ['Here is the drop form.'], false, 38, 148);
  R1 += m.g;
  const fx = m.bx + 8, fy = yy + 27, fw = m.bw - 16;
  R1 += R(fx, fy, fw, 30, { r: 7, f: '#fff', s: LINE, sw: 1 });
  R1 += P(`M${fx + 8} ${fy + 5} L${fx + 18} ${fy + 5} L${fx + 23} ${fy + 10} L${fx + 23} ${fy + 25} L${fx + 8} ${fy + 25} Z`, '#fff', '#c0392b', 1.1) + R(fx + 6, fy + 14, 15, 7, { r: 1.5, f: '#c0392b' }) + T(fx + 13.5, fy + 19.6, 'PDF', { size: 5, w: 800, c: '#fff', a: 'middle' });
  R1 += T(fx + 30, fy + 13, 'Drop-form.pdf', { size: 9, w: 700 }) + T(fx + 30, fy + 24, '1 page · 120 KB', { size: 7.5, w: 500, c: MUTED });
  yy += m.bh + 12;
  // disclaimer + input
  const iy = y0 + PH - 52;
  const ix0 = tx0 + pad + 6, iyy = iy - 25;
  R1 += C(ix0, iyy, 5, 'none', ORANGEI, 1.1) + L(ix0, iyy - 1, ix0, iyy + 2.5, ORANGEI, 1.2) + C(ix0, iyy - 2.8, 0.7, ORANGEI);
  R1 += T(ix0 + 11, iyy + 3, 'AI answers can be wrong. Check', { size: 8.5, w: 600, c: ORANGEI }) + T(ix0 + 11, iyy + 14, 'important dates with the registrar.', { size: 8.5, w: 600, c: ORANGEI });
  R1 += R(tx0 + pad, iy, tw - 2 * pad, 30, { r: 15, f: '#fff', s: LINE, sw: 1.2 }) + T(tx0 + pad + 13, iy + 19, 'Type a question...', { size: 10, w: 500, c: MUTED });
  R1 += C(tx0 + tw - pad - 15, iy + 15, 10.5, BLUEC) + P(`M${tx0 + tw - pad - 19.5} ${iy + 15} L${tx0 + tw - pad - 10.5} ${iy + 15} M${tx0 + tw - pad - 14.5} ${iy + 10.5} L${tx0 + tw - pad - 10.5} ${iy + 15} L${tx0 + tw - pad - 14.5} ${iy + 19.5}`, 'none', '#fff', 1.6);
  b += phone(rx, PY, PW, PH) + screen('aiR', rx, R1);

  b += T(lx + PW / 2, 410, 'Recommendation system', { size: 14, w: 800, a: 'middle' }) + T(rx + PW / 2, 410, 'AI chatbot', { size: 14, w: 800, a: 'middle' });
  return wrap(600, 430, 'Two phones. Left, a recommendation system: in the ShopKo shopping app, a shopper\'s last order was a 5-kilogram bag of rice, delivered. Under Recommended for you, the app shows soy sauce, eggs, and cooking oil with prices and Add buttons, because shoppers who bought rice often bought these too. Right, an AI chatbot: in the Campus Helper app, a student asks when the last day to drop a subject is. The chatbot answers October 10 and asks if the student wants the form. The student answers Yes, please, in the same blue color, and the chatbot sends the drop form as a PDF file. A note above the message box says AI answers can be wrong, so check important dates with the registrar.', b);
}

/* ================= PART 4 ================= */
// a speech bubble with a tail pointing down-left (x, y top-left)
const speech = (x, y, w, lines, tailX) => { const h = 14 + lines.length * 17; return P(`M${x + 10} ${y} L${x + w - 10} ${y} Q${x + w} ${y} ${x + w} ${y + 10} L${x + w} ${y + h - 10} Q${x + w} ${y + h} ${x + w - 10} ${y + h} L${tailX + 14} ${y + h} L${tailX} ${y + h + 14} L${tailX + 2} ${y + h} L${x + 10} ${y + h} Q${x} ${y + h} ${x} ${y + h - 10} L${x} ${y + 10} Q${x} ${y} ${x + 10} ${y} Z`, '#fff', INK, 1.5) + lines.map((t, k) => T(x + 12, y + 22 + k * 17, t, { size: 12, w: 600 })).join(''); };
/** The systems analyst links the users and the developers (600 x 420). */
export function analystPic() {
  let b = R(0, 0, 600, 420, { r: 16, f: WASH });
  b += T(100, 30, 'Users', { size: 16, w: 800, c: GREENI, a: 'middle' }) + T(300, 30, 'Systems analyst', { size: 16, w: 800, c: ORANGEI, a: 'middle' }) + T(500, 30, 'Developers', { size: 16, w: 800, c: BLUE, a: 'middle' });
  b += speech(14, 44, 172, ['Students wait too', 'long to buy lunch,', 'and some meals', 'run out.'], 60);
  b += stander(62, 152, 0.66, { shirt: '#d9d2c3', top: 'tee', hairStyle: 'bun', apron: '#fff', pants: '#3a4456', mood: 'flat' }) + stander(136, 156, 0.64, { shirt: '#3f6fa8', top: 'tee', hairStyle: 'short', pants: '#4a5468', mood: 'worried', skin: '#d9a77f' });
  // analyst with clipboard
  b += R(220, 46, 160, 126, { r: 6, f: '#fffaf0', s: INK, sw: 1.4 }) + T(300, 68, 'What the system', { size: 12, w: 800, a: 'middle' }) + T(300, 84, 'must do', { size: 12, w: 800, a: 'middle' });
  ['Order from a phone', 'Pick a pickup time', 'Show orders to staff'].forEach((t, k) => { b += C(234, 104 + k * 22, 3.5, ORANGE) + T(244, 108 + k * 22, t, { size: 11, w: 600, c: SOFT }); });
  b += stander(300, 190, 0.6, { shirt: ORANGE, top: 'collar', hairStyle: 'side', pants: '#3a4456', lanyard: '#2f4f7d' }) + G(284, 246, 1, R(0, 0, 32, 40, { r: 3, f: '#b0814f', s: INK, sw: 1.2 }) + R(4, 6, 24, 30, { r: 1, f: '#fff' }) + R(10, -3, 12, 7, { r: 2, f: '#8792a4', s: INK, sw: 1 }) + [12, 18, 24, 30].map((d) => L(8, d, 24, d, '#b8c2d1', 1.2)).join(''));
  // developers at laptops
  b += R(420, 46, 160, 110, { r: 6, f: '#fff', s: INK, sw: 1.4 }) + T(500, 68, 'Requirements', { size: 12.5, w: 800, c: BLUE, a: 'middle' });
  [0, 1, 2].forEach((k) => { b += checkMark(438, 90 + k * 22, 7) + R(452, 87 + k * 22, 108 - k * 18, 6, { r: 3, f: '#c9d2df' }); });
  b += who(462, 200, 0.6, { shirt: '#2b3446', top: 'tee', hairStyle: 'short', mood: 'smile' }) + who(540, 204, 0.6, { shirt: '#6e3f5a', top: 'tee', hairStyle: 'long', skin: '#d9a77f' });
  b += laptopBack(440, 254, 46) + laptopBack(518, 258, 46) + counter(420, 286, 170, 48, { panels: 2 });
  b += ARR(184, 282, 232, 282, SOFT, 2.4) + ARR(370, 282, 412, 282, SOFT, 2.4);
  b += strip(16, 352, 568, ['The analyst turns the problem of the users', 'into a clear plan for the developers.'], 'warn');
  return wrap(600, 420, 'Three groups. On the left, the users, a canteen staff member and a student, say that students wait too long to buy lunch and some meals run out. In the middle, the systems analyst holds a clipboard and writes what the system must do: order from a phone, pick a pickup time, and show orders to the staff. On the right, two developers at their laptops receive the list of requirements. A note says the analyst turns the problem of the users into a clear plan for the developers.', b);
}

/** The development team of the canteen pre-order app in a meeting room (600 x 430). */
export function teamPic() {
  let b = R(0, 0, 600, 430, { r: 16, f: WASH }) + R(0, 330, 600, 100, { r: 0, f: '#e4e8ee' }) + R(0, 410, 600, 20, { r: 16, f: '#e4e8ee' });
  // whiteboard with three sketched screens
  b += R(150, 20, 300, 132, { r: 4, f: '#fff', s: INK, sw: 1.8 }) + R(144, 150, 312, 7, { r: 2, f: '#c3cad5', s: INK, sw: 1.2 }) + T(300, 40, 'Canteen pre-order app', { size: 12.5, w: 800, a: 'middle' });
  ['Menu', 'Pickup time', 'Paid'].forEach((t, k) => { const sx = 170 + k * 92; b += R(sx, 50, 72, 92, { r: 8, f: '#f4f8fd', s: BLUE, sw: 1.5 }) + T(sx + 36, 66, t, { size: 10, w: 800, c: BLUE, a: 'middle' }) + [80, 92, 104].map((d) => L(sx + 10, d, sx + 62 - (d % 3) * 6, d, '#a9c1e4', 2.5)).join('') + (k === 2 ? checkMark(sx + 36, 124, 8) : R(sx + 14, 116, 44, 14, { r: 7, f: BLUE })); if (k < 2) b += ARR(sx + 74, 96, sx + 90, 96, BLUE, 1.6); });
  // seated people behind the table
  const seated = [[150, { shirt: ORANGE, top: 'collar', hairStyle: 'side' }], [238, { shirt: '#2b3446', top: 'tee', hairStyle: 'short', skin: '#d9a77f' }], [326, { shirt: '#6e3f5a', top: 'tee', hairStyle: 'long' }], [414, { shirt: '#3f8a5a', top: 'polo', hairStyle: 'bun', glasses: true }]];
  seated.forEach(([x, o]) => { b += who(x, 176, 0.62, { ...o, mood: 'smile' }); });
  b += counter(108, 252, 350, 78, { panels: 3, f: '#9fb0c4', top: '#dfe5ec' });
  // things on the table
  b += R(132, 238, 34, 14, { r: 1, f: '#fff', s: INK, sw: 1 }) + L(136, 243, 160, 243, '#b8c2d1', 1.2) + L(136, 247, 154, 247, '#b8c2d1', 1.2);
  b += laptop(218, 214, 40, (x, y, w) => R(x, y, w, 5, { f: '#1e2633' }) + L(x + 3, y + 10, x + 20, y + 10, '#7fd1a0', 2) + L(x + 3, y + 15, x + 28, y + 15, '#7fb4f0', 2));
  b += R(306, 234, 14, 22, { r: 3, f: '#1d2533', s: INK, sw: 1 }) + R(326, 236, 30, 16, { r: 1, f: '#fff', s: INK, sw: 1 }) + R(330, 239, 10, 10, { f: '#dfe9f6' });
  b += R(396, 234, 34, 18, { r: 1, f: '#fff', s: INK, sw: 1 }) + checkMark(404, 243, 4) + L(410, 243, 426, 243, '#b8c2d1', 1.2);
  // standing: project manager (left) and canteen staff (right)
  b += stander(60, 120, 0.82, { shirt: '#3f6fa8', top: 'blazer', hairStyle: 'short', pants: '#2f3747' }) + G(38, 206, 1, R(0, 0, 44, 30, { r: 3, f: '#fff', s: INK, sw: 1.2 }) + R(4, 6, 20, 5, { f: GREEN }) + R(10, 14, 26, 5, { f: AMBER }) + R(6, 22, 18, 5, { f: BLUE2 }));
  b += stander(536, 128, 0.8, { shirt: '#d9d2c3', top: 'tee', hairStyle: 'bun', apron: '#fff', pants: '#3a4456' });
  const labels = [[60, 'Project', 'manager'], [150, 'Systems', 'analyst'], [238, 'Software', 'developer'], [326, 'UX', 'designer'], [414, 'QA', 'tester'], [536, 'Users', '(canteen staff)']];
  labels.forEach(([x, a, c]) => { b += T(x, 360, a, { size: 12.5, w: 800, a: 'middle' }) + T(x, 377, c, { size: 12, w: 600, c: SOFT, a: 'middle' }); });
  return wrap(600, 430, 'A meeting room. On the whiteboard are three sketched screens of the canteen pre-order app: menu, pickup time, and paid. From left to right: the project manager stands with a schedule chart; seated at a table are the systems analyst with a notebook, a software developer with a laptop, a UX designer with a phone and a screen sketch, and a QA tester with a checklist; a canteen staff member, one of the users, stands at the right.', b);
}

/* definition pictures for Parts 3-4 (200 x 150), detailed (chat 79, round 2) */
const DEFD = {
  office: () => {
    let b = R(4, 112, 192, 34, { r: 10, f: '#e4e8ee' }) + R(4, 8, 192, 108, { r: 10, f: '#eef3f9' });
    b += laptop(36, 36, 116, (x, y, w, h) => {
      let g = R(x, y, 30, h, { f: '#f4f6f9' }) + [0, 1, 2, 3].map((k) => R(x + 6, y + 8 + k * 13, 18, 6, { r: 2, f: k === 0 ? '#a9c1e4' : '#d5dbe4' })).join('');
      g += T(x + 36, y + 13, 'Meeting moved', { size: 7.5, w: 800 }) + L(x + 36, y + 20, x + w - 8, y + 20, '#c9d2df', 2) + L(x + 36, y + 26, x + w - 20, y + 26, '#c9d2df', 2);
      g += R(x + 36, y + 32, 34, 22, { r: 3, f: '#fff', s: LINE, sw: 0.8 }) + R(x + 36, y + 32, 34, 6, { r: 2, f: RED }) + T(x + 53, y + 50, '4', { size: 9, w: 800, a: 'middle' });
      g += R(x + 74, y + 32, 30, 22, { r: 3, f: '#2f4f7d' }) + C(x + 89, y + 41, 4, '#e6bc98') + R(x + 82, y + 46, 14, 6, { r: 3, f: '#8fb0dc' });
      return g;
    });
    b += G(150, 18, 1, R(0, 0, 40, 28, { r: 3, f: '#fff', s: INK, sw: 1.3 }) + P('M0 0 L20 16 L40 0', 'none', INK, 1.3)) + badge(178, 10, '3', BLUE);
    return [b, 'A laptop shows an email about a meeting, a calendar date, and a video call, with a new-mail envelope beside it. Office systems help with everyday office work like this.'];
  },
  tps: () => {
    let b = R(4, 112, 192, 34, { r: 10, f: '#e4e8ee' }) + R(4, 8, 192, 108, { r: 10, f: '#fbefe6' });
    b += counter(10, 112, 180, 30, { panels: 2, f: '#9fb0c4', top: '#dfe5ec' });
    b += monitor(26, 30, 98, 66, (x, y, w) => R(x, y, w, 11, { f: ORANGE }) + T(x + 4, y + 8.5, 'POS', { size: 7.5, w: 800, c: '#fff' }) + T(x + 4, y + 23, 'Rice 5 kg', { size: 8, w: 600 }) + T(x + w - 4, y + 23, '₱320', { size: 8, w: 700, a: 'end' }) + T(x + 4, y + 35, 'Eggs', { size: 8, w: 600 }) + T(x + w - 4, y + 35, '₱96', { size: 8, w: 700, a: 'end' }) + R(x + 4, y + 40, w - 8, 9, { r: 3, f: GREEN }) + T(x + w / 2, y + 47, 'Saved', { size: 7, w: 800, c: '#fff', a: 'middle' }));
    b += G(136, 38, 1, P('M0 0 L50 0 L50 64 L45 60 L40 64 L35 60 L30 64 L25 60 L20 64 L15 60 L10 64 L5 60 L0 64 Z', '#fff', INK, 1.3) + T(25, 12, 'RECEIPT', { size: 6.5, w: 800, a: 'middle' }) + [20, 27, 34].map((d) => L(5, d, 45, d, '#b8c2d1', 1.3)).join('') + T(5, 50, 'Total', { size: 6.5, w: 800 }) + T(45, 50, '₱416', { size: 6.5, w: 800, a: 'end' }));
    return [b, 'A point-of-sale screen shows rice for 320 pesos and eggs for 96 pesos, marked Saved, next to a printed receipt with a total of 416 pesos. A transaction processing system records each sale like this.'];
  },
  mis: () => {
    let b = R(4, 8, 192, 138, { r: 10, f: '#eef3f9' });
    b += R(40, 16, 120, 126, { r: 4, f: '#b0814f', s: INK, sw: 1.4 }) + R(46, 24, 108, 112, { r: 1, f: '#fff' }) + R(80, 11, 40, 10, { r: 3, f: '#8792a4', s: INK, sw: 1.1 });
    b += T(52, 40, 'Weekly sales report', { size: 8.5, w: 800 }) + T(52, 51, 'Mati branch', { size: 7, w: 600, c: MUTED });
    [['Rice 5 kg', '448', false], ['Cooking oil', '336', false], ['Eggs', '820', false], ['Sugar', '12 left', true]].forEach(([a, v, low], k) => { const y = 62 + k * 17; b += (low ? R(48, y - 3, 104, 15, { r: 2, f: REDW }) : '') + T(52, y + 8, a, { size: 8, w: 600, c: low ? RED : INK }) + T(148, y + 8, v, { size: 8, w: 800, a: 'end', c: low ? RED : INK }) + L(50, y + 12, 150, y + 12, '#edf0f4', 1); });
    return [b, 'A weekly sales report on a clipboard lists rice, cooking oil, and eggs, and a red row says only 12 bags of sugar are left. A management information system gives managers regular reports like this.'];
  },
  dss: () => {
    let b = R(4, 112, 192, 34, { r: 10, f: '#e4e8ee' }) + R(4, 8, 192, 108, { r: 10, f: '#eef3f9' });
    b += monitor(24, 18, 152, 92, (x, y, w, h) => {
      let g = T(x + 6, y + 13, 'What if the price is ₱300?', { size: 8.5, w: 800 });
      g += R(x + 6, y + 21, 64, 4, { r: 2, f: '#d5dbe4' }) + R(x + 6, y + 21, 30, 4, { r: 2, f: BLUE }) + C(x + 36, y + 23, 4.5, '#fff', BLUE, 1.6);
      g += R(x + 84, y + 50, 20, 20, { f: '#8a96a8' }) + R(x + 110, y + 42, 20, 28, { f: BLUE }) + L(x + 78, y + 70, x + 136, y + 70, SOFT, 1) + T(x + 94, y + 46, 'now', { size: 6.5, w: 700, c: MUTED, a: 'middle' }) + T(x + 120, y + 38, 'what if', { size: 6.5, w: 700, c: BLUE, a: 'middle' });
      g += T(x + 6, y + 44, 'Predicted', { size: 7, w: 600, c: MUTED }) + T(x + 6, y + 60, '82 bags', { size: 11, w: 800 });
      return g;
    }, { noStand: true }) + R(92, 110, 16, 6, { f: '#3a4456' });
    return [b, 'A screen asks what if the price is 300 pesos. A slider sets the new price, and two bars compare the sales now with the predicted sales, 82 bags. A decision support system helps compare choices like this.'];
  },
  eis: () => {
    let b = R(4, 8, 192, 138, { r: 10, f: '#e8edf5' });
    b += R(18, 18, 164, 116, { r: 10, f: '#1d2533', s: INK, sw: 1.6 }) + R(24, 24, 152, 104, { r: 4, f: '#1f2a3d' });
    [['Sales', '▲ 12%', '#7fd1a0'], ['Stores', '12', '#fff'], ['Costs', '▼ 3%', '#7fd1a0']].forEach(([a, v, c], k) => { const x = 30 + k * 49; b += R(x, 30, 44, 34, { r: 4, f: '#2b3a55' }) + T(x + 5, 42, a, { size: 7, w: 600, c: '#9fb6d9' }) + T(x + 5, 57, v, { size: 10, w: 800, c }); });
    b += P('M34 116 L60 108 L86 104 L112 92 L138 84 L166 72', 'none', '#7fd1a0', 2.4) + [34, 60, 86, 112, 138, 166].map((x, k) => C(x, [116, 108, 104, 92, 84, 72][k], 2.4, '#7fd1a0')).join('') + L(30, 122, 170, 122, '#34425c', 1);
    return [b, 'A tablet shows a dark dashboard with three key numbers, sales up 12 percent, 12 stores, and costs down 3 percent, above a rising line. An executive information system shows the big picture like this.'];
  },
  erp: () => {
    let b = R(4, 8, 192, 138, { r: 10, f: '#eef5f0' });
    const deps = [[14, 16, 'Finance'], [128, 16, 'HR'], [14, 96, 'Sales'], [128, 96, 'Stock']];
    deps.forEach(([x, y, t]) => { b += L(x + 29, y + 20, 100, 76, '#7d97bd', 1.6) + monitor(x, y, 58, 36, (sx, sy, w) => R(sx, sy, w, 8, { f: '#2f4f7d' }) + T(sx + w / 2, sy + 6.5, t, { size: 6.5, w: 700, c: '#fff', a: 'middle' }) + L(sx + 3, sy + 14, sx + w - 8, sy + 14, '#c9d2df', 2) + L(sx + 3, sy + 19, sx + w - 14, sy + 19, '#c9d2df', 2), { noStand: true }); });
    b += rack(84, 54, 32, 48, 2);
    return [b, 'Four department computers, Finance, HR, Sales, and Stock, are all connected to one server with one shared database in the middle. This is the main idea of an enterprise resource planning system.'];
  },
  cad: () => {
    let b = R(4, 112, 192, 34, { r: 10, f: '#e4e8ee' }) + R(4, 8, 192, 108, { r: 10, f: '#eef3f9' });
    b += monitor(12, 20, 100, 70, (x, y, w, h) => { let g = R(x, y, w, h, { f: '#1e2633' }); for (let gx = x + 6; gx < x + w; gx += 10) g += L(gx, y, gx, y + h, '#28313f', 1); return g + bracket(x + 22, y + 46, 0.6, '#2a4566', '#7fb4f0'); });
    b += G(124, 30, 0.42, R(0, 0, 150, 164, { r: 6, f: '#e9edf2', s: INK, sw: 2.6 }) + R(10, 10, 130, 122, { r: 3, f: '#fbfcfd', s: INK, sw: 2 }) + R(14, 26, 122, 7, { r: 2, f: '#8792a4' }) + R(62, 22, 26, 22, { r: 3, f: ORANGE, s: INK, sw: 2 }) + R(26, 112, 98, 8, { r: 2, f: '#4a5468' }) + R(0, 136, 150, 28, { r: 6, f: '#2f3747', s: INK, sw: 2 })) + bracket(140, 80, 0.5);
    b += ARR(116, 56, 126, 56, BLUE, 1.8);
    return [b, 'A computer screen shows a 3D drawing of a metal bracket, and a 3D printer next to it prints the same bracket. These are computer-aided design and computer-aided manufacturing.'];
  },
  ai: () => {
    let b = C(100, 76, 62, '#e6eefb') + E(100, 140, 60, 7, 'rgba(24,35,58,0.1)');
    b += phone(54, 4, 92, 134, (x, y, w) => R(x, y, w, 14, { r: 4, f: '#2f4f7d' }) + T(x + 5, y + 10, 'Campus Helper', { size: 7.5, w: 800, c: '#fff' }) + R(x + 24, y + 22, w - 24, 22, { r: 7, f: BLUE }) + T(x + 30, y + 31, 'When is the', { size: 7, w: 700, c: '#fff' }) + T(x + 30, y + 40, 'enrollment?', { size: 7, w: 700, c: '#fff' }) + R(x, y + 50, w - 14, 30, { r: 7, f: '#fff', s: LINE, sw: 1 }) + T(x + 6, y + 60, 'It starts on', { size: 7, w: 500 }) + T(x + 6, y + 70, 'June 15.', { size: 7, w: 500 }) + badge(x, y + 88, 'AI', '#4f88c8'));
    b += P('M160 30 L163 38 L171 41 L163 44 L160 52 L157 44 L149 41 L157 38 Z', '#f2c14e', INK, 1);
    return [b, 'A phone with a chat between a student and an AI assistant. The student asks when enrollment starts, and the assistant answers. AI systems can answer questions and give suggestions.'];
  },
  analyst: () => {
    let b = R(4, 112, 192, 34, { r: 10, f: '#e4e8ee' }) + R(4, 8, 192, 108, { r: 10, f: '#fbefe6' });
    b += R(96, 16, 94, 72, { r: 3, f: '#fff', s: INK, sw: 1.4 }) + R(104, 26, 28, 14, { r: 3, f: '#dfe9f6', s: BLUE, sw: 1.1 }) + R(152, 26, 28, 14, { r: 3, f: '#dfe9f6', s: BLUE, sw: 1.1 }) + R(128, 60, 28, 14, { r: 3, f: ORANGEW, s: ORANGE, sw: 1.1 }) + ARR(132, 33, 150, 33, BLUE, 1.3) + ARR(166, 40, 146, 58, BLUE, 1.3) + T(143, 102, 'Why?', { size: 11, w: 800, c: ORANGEI, a: 'middle' });
    b += G(52, 26, 0.46, legs({ pants: '#3a4456' }) + person({ shirt: ORANGE, top: 'collar', hairStyle: 'side', lanyard: '#2f4f7d', arms: 'hold' })) + G(44, 68, 0.5, R(0, 0, 32, 40, { r: 3, f: '#b0814f', s: INK, sw: 1.6 }) + R(4, 6, 24, 30, { r: 1, f: '#fff' }) + [12, 18, 24, 30].map((d) => L(8, d, 24, d, '#b8c2d1', 1.6)).join(''));
    return [b, 'A systems analyst with a clipboard stands beside a whiteboard with a small flowchart of a system and the question Why? Systems analysts study what users need and plan the system.'];
  },
};
export function isDefDet2(kind) { const [b, alt] = DEFD[kind](); return wrap(200, 150, alt, b).replace('class="clean det"', 'class="clean def-pic det"'); }
// DET_KINDS is exported at the end of the file (after the Lesson 2 pictures are added)

/* ================= LESSON 2 'System development' Parts 2-3 (chat 80): detailed redraws of the chat 75 pictures ================= */
const STG = ['Preliminary investigation', 'System analysis', 'System design', 'System acquisition', 'System implementation', 'System maintenance'];
const STG2 = [['Preliminary', 'investigation'], ['System', 'analysis'], ['System', 'design'], ['System', 'acquisition'], ['System', 'implementation'], ['System', 'maintenance']];
const ellP = (cx, cy, rx, ry, deg) => [cx + rx * Math.cos((deg * Math.PI) / 180), cy + ry * Math.sin((deg * Math.PI) / 180)];
const poly = (pts) => 'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L');
// a paper document card with a colored header band (x, y top-left)
const docCard = (x, y, w, h, title, f = '#2f4f7d') => shadow(x, y, w, h, 8) + R(x, y, w, h, { r: 8, f: '#fff', s: '#c3cbd6', sw: 1.2 }) + `<path d="M${x + 8} ${y} L${x + w - 8} ${y} Q${x + w} ${y} ${x + w} ${y + 8} L${x + w} ${y + 34} L${x} ${y + 34} L${x} ${y + 8} Q${x} ${y} ${x + 8} ${y} Z" fill="${f}"/>` + T(x + 14, y + 22.5, title, { size: 13.5, w: 800, c: '#fff' });
// a tablet (landscape); content(cx, cy, cw, ch)
const tabletD = (x, y, w, h, content = null) => R(x, y, w, h, { r: 9, f: '#1d2533', s: INK, sw: 1.6 }) + R(x + 7, y + 7, w - 14, h - 14, { r: 3, f: '#fff' }) + (content ? content(x + 7, y + 7, w - 14, h - 14) : '') + C(x + w - 3.5, y + h / 2, 1.3, '#55607a');
const stickyN = (x, y, w, h, t, f = '#fbe7a1', size = 10.5) => R(x + 1.5, y + 2.5, w, h, { r: 2, f: 'rgba(24,35,58,0.10)' }) + R(x, y, w, h, { r: 2, f, s: shadeOf(f, 0.8), sw: 0.8 }) + T(x + 8, y + h / 2 + size * 0.36, t, { size, w: 700 });
const scenePanel = (x, y, w, h, floor = 46) => R(x, y, w, h, { r: 12, f: '#f8f9fb', s: LINE, sw: 1.2 }) + clip('sp' + x + '_' + y, x, y, w, h, 12, R(x, y + h - floor, w, floor, { f: '#e4e8ee' }) + L(x, y + h - floor, x + w, y + h - floor, '#d3d9e1', 1.2));
const tray = (x, y) => R(x, y, 34, 7, { r: 2, f: '#d9dee6', s: INK, sw: 1 }) + E(x + 10, y - 2, 7, 4, '#f3ecdc', INK, 1) + E(x + 24, y - 2, 6, 4, '#d98b4a', INK, 1);

/* small icons for the stage cards (about 34 x 34, x y top-left) */
const ICONS = [
  (x, y) => R(x + 2, y + 2, 22, 28, { r: 2, f: '#fff', s: INK, sw: 1.2 }) + [9, 14, 19].map((d) => L(x + 6, y + d, x + 20, y + d, '#b8c2d1', 1.3)).join('') + C(x + 22, y + 21, 7.5, 'rgba(255,255,255,0.7)', INK, 1.8) + L(x + 27.5, y + 26.5, x + 33, y + 32, INK, 2.6),
  (x, y) => R(x + 4, y + 3, 24, 30, { r: 2.5, f: WOOD2, s: INK, sw: 1.2 }) + R(x + 7, y + 7, 18, 23, { r: 1, f: '#fff' }) + R(x + 11, y, 10, 6, { r: 2, f: '#8792a4', s: INK, sw: 1 }) + [12, 18, 24].map((d) => C(x + 10, y + d, 1.6, ORANGE) + L(x + 13, y + d, x + 22, y + d, '#b8c2d1', 1.3)).join(''),
  (x, y) => R(x + 1, y + 4, 32, 24, { r: 3, f: '#222a37', s: INK, sw: 1.2 }) + R(x + 4, y + 7, 26, 17, { r: 1, f: '#f4f8fd' }) + R(x + 6, y + 9, 9, 13, { r: 1, f: 'none', s: BLUE, sw: 1 }) + R(x + 18, y + 9, 10, 5, { r: 1, f: 'none', s: BLUE, sw: 1 }) + R(x + 18, y + 16, 10, 6, { r: 1, f: '#a9c1e4' }) + R(x + 13, y + 28, 8, 4, { f: '#3a4456' }),
  (x, y) => P(`M${x + 3} ${y + 12} L${x + 17} ${y + 6} L${x + 31} ${y + 12} L${x + 31} ${y + 28} L${x + 17} ${y + 34} L${x + 3} ${y + 28} Z`, '#d9b07a', INK, 1.2) + P(`M${x + 3} ${y + 12} L${x + 17} ${y + 18} L${x + 31} ${y + 12} M${x + 17} ${y + 18} L${x + 17} ${y + 34}`, 'none', INK, 1.2) + P(`M${x + 10} ${y + 9} L${x + 24} ${y + 15}`, 'none', '#b0814f', 2.4),
  (x, y) => R(x + 2, y + 2, 26, 30, { r: 2, f: '#fff', s: INK, sw: 1.2 }) + [10, 18, 26].map((d) => checkMark(x + 8, y + d - 1, 3.4) + L(x + 14, y + d - 1, x + 24, y + d - 1, '#b8c2d1', 1.3)).join('') + C(x + 28, y + 27, 7, GREEN, INK, 1) + P(`M${x + 25} ${y + 27} L${x + 27.5} ${y + 29.5} L${x + 31.5} ${y + 24.5}`, 'none', '#fff', 1.8),
  (x, y) => { let g = ''; for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4; g += L(x + 13 + Math.cos(a) * 8, y + 13 + Math.sin(a) * 8, x + 13 + Math.cos(a) * 12, y + 13 + Math.sin(a) * 12, '#8792a4', 3.4); } return g + C(x + 13, y + 13, 9, '#aab3c0', INK, 1.2) + C(x + 13, y + 13, 3.5, '#fff', INK, 1) + `<g transform="rotate(45 ${x + 22} ${y + 23})">` + R(x + 19, y + 13, 6, 22, { r: 2, f: '#5a6578', s: INK, sw: 1 }) + P(`M${x + 16} ${y + 13} L${x + 16} ${y + 7} Q${x + 22} ${y + 3} ${x + 28} ${y + 7} L${x + 28} ${y + 13} L${x + 25} ${y + 13} L${x + 25} ${y + 9} L${x + 19} ${y + 9} L${x + 19} ${y + 13} Z`, '#5a6578', INK, 1) + '</g>'; },
];

/** The six stages of the SDLC as a cycle (620 x 500). */
export function sdlcCyclePic() {
  let b = R(0, 0, 620, 500, { r: 16, f: WASH });
  b += T(310, 32, 'The six stages of the system development life cycle', { size: 15, w: 800, a: 'middle' });
  const cx = 310, cy = 268, rx = 206, ry = 168, angs = [-90, -30, 30, 90, 150, 210], cw = 196, ch = 64;
  const inside = angs.map((a) => { const [x, y] = ellP(cx, cy, rx, ry, a); return (px, py) => Math.abs(px - x) < cw / 2 + 10 && Math.abs(py - y) < ch / 2 + 10; });
  angs.forEach((a, k) => {
    const c = k === 5 ? ORANGE : BLUE2, open = [];
    for (let d = a; d <= a + 60; d += 0.5) { const [px, py] = ellP(cx, cy, rx, ry, d); if (!inside.some((f) => f(px, py))) open.push(d); }
    if (!open.length) return;
    const pts = []; for (let d = open[0]; d <= open[open.length - 1]; d += 1) pts.push(ellP(cx, cy, rx, ry, d));
    b += P(poly(pts), 'none', c, 2.6);
    const [x1, y1] = pts[pts.length - 2], [x2, y2] = pts[pts.length - 1];
    b += ARR(x1, y1, x2, y2, c, 2.6);
  });
  angs.forEach((a, k) => {
    const [x0, y0] = ellP(cx, cy, rx, ry, a), x = Math.round(x0 - cw / 2), y = Math.round(y0 - ch / 2);
    b += shadow(x, y, cw, ch, 12) + R(x, y, cw, ch, { r: 12, f: '#fff', s: k === 5 ? ORANGE : '#b9c6d8', sw: 1.4 });
    b += C(x + 22, y + ch / 2, 13, k === 5 ? ORANGE : BLUE) + T(x + 22, y + ch / 2 + 5, String(k + 1), { size: 14, w: 800, c: '#fff', a: 'middle' });
    b += T(x + 43, y + 28, STG2[k][0], { size: 13.5, w: 700 }) + T(x + 43, y + 46, STG2[k][1], { size: 13.5, w: 700 });
    b += ICONS[k](x + cw - 42, y + 15);
  });
  b += C(cx, cy, 70, '#fff', '#b9c6d8', 1.4) + C(cx, cy, 62, BLUEW) + T(cx, cy - 6, 'SDLC', { size: 24, w: 800, c: BLUE, a: 'middle' }) + T(cx, cy + 16, 'The cycle', { size: 12.5, w: 700, c: SOFT, a: 'middle' }) + T(cx, cy + 32, 'repeats.', { size: 12.5, w: 700, c: SOFT, a: 'middle' });
  return wrap(620, 500, 'A cycle of six stages with arrows going clockwise: 1 preliminary investigation, with a magnifying glass on a report; 2 system analysis, with a clipboard; 3 system design, with a screen sketch; 4 system acquisition, with a box; 5 system implementation, with a checklist; and 6 system maintenance, with a gear and a wrench. An orange arrow goes from stage 6 back to stage 1. The center says SDLC, the cycle repeats.', b);
}

/* ---------- the canteen project through the six stages (StepShow, 620 x 410, all panels the same size) ---------- */
const STUDENTS = [
  { shirt: '#3d73b8', top: 'polo', hairStyle: 'long', pants: '#2f3747' },
  { shirt: '#3f8a5a', top: 'tee', hairStyle: 'short', pants: '#3a4456', skin: '#d9a77f' },
  { shirt: '#b8473f', top: 'tee', hairStyle: 'bun', pants: '#2f3747' },
  { shirt: '#6e3f5a', top: 'polo', hairStyle: 'short', pants: '#3a4456', skin: '#c99272' },
];
const MANAGER = { shirt: '#d9d2c3', top: 'tee', hairStyle: 'bun', apron: '#fff', pants: '#3a4456' };
const ANALYST = { shirt: ORANGE, top: 'collar', hairStyle: 'side', lanyard: '#2f4f7d', pants: '#3a4456' };
const clipboard = (x, y, s = 1) => G(x, y, s, R(0, 0, 32, 40, { r: 3, f: WOOD2, s: INK, sw: 1.2 }) + R(4, 6, 24, 30, { r: 1, f: '#fff' }) + R(10, -3, 12, 7, { r: 2, f: '#8792a4', s: INK, sw: 1 }) + [12, 18, 24, 30].map((d) => L(8, d, 24, d, '#b8c2d1', 1.2)).join(''));
const bulletRow = (x, y, t, c = ORANGE, tc = SOFT) => C(x, y - 4, 3.6, c) + T(x + 11, y, t, { size: 12.5, w: 600, c: tc });
const checkRow = (x, y, t) => checkMark(x, y - 4, 7.5) + T(x + 14, y, t, { size: 12.5, w: 600, c: SOFT });

export function canteenStep(i) {
  const W = 620, H = 410;
  let b = R(0, 0, W, H, { r: 16, f: WASH }) + head(18, 14, i + 1, STG[i]);
  const SX = 16, SY = 52, SW = 344, SH = 282, RX = 376, RW = 228;
  b += scenePanel(SX, SY, SW, SH);
  const floor = SY + SH - 46;
  const notes = [
    'The result is a feasibility report, and the president approves it.',
    'The result is the requirements, the list of what the system must do.',
    'The result is the design specifications.',
    'The team decides to build its own app, and it buys a tablet.',
    'One class uses the app for a week first. Then everyone does.',
    'When the app is too old, a new cycle starts.',
  ];
  if (i === 0) {
    b += wallClock(60, 98, 22, 0.33, 4) + T(60, 138, '12:20', { size: 12, w: 800, c: SOFT, a: 'middle' });
    // the line of students, facing the counter
    [[48, 0], [104, 1], [160, 2]].forEach(([x, k]) => { b += stander(x, floor - 116, 0.46, { ...STUDENTS[k], arms: 'side', mood: k === 2 ? 'worried' : 'flat' }); });
    b += who(298, 176, 0.58, { ...MANAGER, mood: 'worried' }) + counter(228, 240, 126, floor - 240, { panels: 2 }) + tray(240, 240) + tray(296, 240);
    b += speech(196, 70, 152, ['The lines are', 'too long.'], 280);
    b += docCard(RX, SY, RW, SH, 'Feasibility report');
    ['Technical', 'Economic', 'Legal', 'Operational', 'Schedule'].forEach((t, k) => { b += checkRow(RX + 26, SY + 70 + k * 30, t); });
    b += `<g transform="rotate(-9 ${RX + 150} ${SY + 238})">` + R(RX + 88, SY + 220, 124, 36, { r: 6, f: 'rgba(255,255,255,0.8)', s: GREEN, sw: 2.4 }) + R(RX + 92, SY + 224, 116, 28, { r: 4, f: 'none', s: GREEN, sw: 1 }) + T(RX + 150, SY + 244, 'APPROVED', { size: 15, w: 800, c: GREEN, a: 'middle' }) + '</g>';
  } else if (i === 1) {
    // interview at a small table
    b += who(84, 120, 0.6, { ...ANALYST, arms: 'hold' }) + who(214, 120, 0.6, { ...MANAGER, arms: 'desk' }) + counter(36, 208, 236, floor - 208, { panels: 2, f: '#9fb0c4', top: '#dfe5ec' });
    b += clipboard(70, 172, 0.9) + speech(118, 62, 150, ['Most students', 'come at 12:00.'], 196);
    // a student answers the online survey
    b += phone(282, 98, 66, 128, (x, y, w) => R(x, y, w, 15, { r: 3, f: BLUE }) + T(x + w / 2, y + 11, 'Survey', { size: 8.5, w: 800, c: '#fff', a: 'middle' }) + T(x + 3, y + 28, 'How long do', { size: 7.5, w: 700 }) + T(x + 3, y + 37, 'you wait?', { size: 7.5, w: 700 }) + ['5 minutes', '10 minutes', '20 or more'].map((t, k) => C(x + 7, y + 49 + k * 13, 3.6, k === 2 ? BLUE : '#fff', INK, 1) + T(x + 14, y + 52 + k * 13, t, { size: 7, w: 600, c: SOFT })).join('') + btn(x + 3, y + 88, w - 6, 13, 'Send', BLUE, '#fff', 7.5));
    b += T(315, 244, 'online survey', { size: 11.5, w: 700, c: SOFT, a: 'middle' });
    b += docCard(RX, SY, RW, SH, 'Requirements');
    ['Order from a phone', 'Choose a pickup time', 'Pay online or at pickup', 'Show the orders to staff'].forEach((t, k) => { b += bulletRow(RX + 24, SY + 72 + k * 32, t); });
    b += T(RX + 24, SY + 220, 'The system must do', { size: 11.5, w: 600, c: MUTED }) + T(RX + 24, SY + 236, 'all of these.', { size: 11.5, w: 600, c: MUTED });
  } else if (i === 2) {
    // UX designer at a monitor with screen sketches; database administrator at a laptop
    b += who(78, 132, 0.56, { shirt: '#6e3f5a', top: 'tee', hairStyle: 'long', mood: 'smile' }) + who(262, 132, 0.56, { shirt: '#2b3446', top: 'tee', hairStyle: 'short', glasses: true, skin: '#d9a77f' });
    b += counter(24, 222, 328, floor - 222, { panels: 3 });
    b += monitor(104, 124, 112, 76, (x, y, w, h) => [0, 1, 2].map((k) => { const sx = x + 6 + k * 33; return R(sx, y + 6, 28, h - 12, { r: 3, f: '#f4f8fd', s: BLUE, sw: 1 }) + R(sx + 4, y + 11, 20, 5, { r: 1, f: '#a9c1e4' }) + L(sx + 4, y + 23, sx + 23, y + 23, '#c9d2df', 2) + L(sx + 4, y + 29, sx + 18, y + 29, '#c9d2df', 2) + R(sx + 5, y + h - 24, 18, 7, { r: 3, f: BLUE }); }).join(''));
    b += laptop(278, 176, 66, (x, y, w) => R(x + 4, y + 4, 24, 26, { r: 2, f: '#fff', s: BLUE, sw: 1 }) + R(x + 4, y + 4, 24, 6, { r: 1, f: BLUE }) + R(x + 34, y + 10, 18, 20, { r: 2, f: '#fff', s: BLUE, sw: 1 }) + R(x + 34, y + 10, 18, 6, { r: 1, f: BLUE }) + L(x + 28, y + 17, x + 34, y + 20, INK, 1));
    b += T(160, floor + 26, 'screen sketches', { size: 11.5, w: 700, c: SOFT, a: 'middle' }) + T(300, floor + 26, 'database tables', { size: 11.5, w: 700, c: SOFT, a: 'middle' });
    b += docCard(RX, SY, RW, SH, 'Design specifications');
    b += dataCard(RX + 18, SY + 50, RW - 36, 'orders table', [['Field', 104], ['Type', 80]], [['order_no', 'number'], ['student_no', 'text'], ['meal', 'text'], ['pickup_time', 'time']], { mono: true, size: 10.5, rh: 20 });
    [0, 1, 2].forEach((k) => { const sx = RX + 22 + k * 64; b += R(sx, SY + 200, 52, 62, { r: 5, f: '#f4f8fd', s: BLUE, sw: 1 }) + R(sx + 6, SY + 207, 40, 6, { r: 1, f: '#a9c1e4' }) + L(sx + 6, SY + 222, sx + 44, SY + 222, '#c9d2df', 2) + L(sx + 6, SY + 230, sx + 36, SY + 230, '#c9d2df', 2) + R(sx + 8, SY + 244, 36, 10, { r: 4, f: BLUE }); });
  } else if (i === 3) {
    // whiteboard with the three choices, the project manager points at the chosen one
    b += R(116, 70, 226, 166, { r: 4, f: '#fff', s: INK, sw: 1.6 }) + R(110, 234, 238, 6, { r: 2, f: '#c3cad5', s: INK, sw: 1 }) + T(229, 92, 'How do we get the app?', { size: 12.5, w: 800, a: 'middle' });
    [['Buy a ready-made app', false], ['Pay for an online service', false], ['Build our own app', true]].forEach(([t, on], k) => { const y = 106 + k * 40; b += R(128, y, 202, 32, { r: 8, f: on ? GREENW : '#f6f8fb', s: on ? GREEN : '#c9d2df', sw: on ? 1.8 : 1 }) + T(140, y + 21, t, { size: 12, w: 700, c: on ? GREENI : SOFT }) + (on ? checkMark(314, y + 16, 8) : ''); });
    b += stander(60, floor - 160, 0.62, { shirt: '#3f6fa8', top: 'blazer', hairStyle: 'short', pants: '#2f3747', arms: 'side' });
    b += L(86, 207, 132, 198, '#5a4632', 2.6);
    b += T(229, floor + 22, 'The app must use the student', { size: 11.5, w: 700, c: SOFT, a: 'middle' }) + T(229, floor + 37, 'numbers of the university.', { size: 11.5, w: 700, c: SOFT, a: 'middle' });
    b += docCard(RX, SY, RW, SH, 'Bought for the canteen');
    b += tabletD(RX + 34, SY + 66, 160, 108, (x, y, w, h) => R(x, y, w, 16, { f: ORANGE }) + T(x + 6, y + 11.5, 'Canteen orders', { size: 9, w: 800, c: '#fff' }) + [0, 1, 2].map((k) => R(x + 5, y + 22 + k * 22, w - 10, 18, { r: 3, f: '#fff', s: LINE, sw: 1 }) + T(x + 10, y + 34 + k * 22, ['#1042 · Adobo rice', '#1043 · Pancit', '#1044 · Tapsilog'][k], { size: 8.5, w: 600 }) + ((t, f, ry) => { const pw = t.length * 4.1 + 10; return R(x + w - 9 - pw, ry + 4, pw, 10, { r: 5, f }) + T(x + w - 9 - pw / 2, ry + 11.4, t, { size: 6.6, w: 700, c: '#fff', a: 'middle' }); })(k === 0 ? 'Ready' : 'New', k === 0 ? GREEN : BLUE2, y + 22 + k * 22)).join(''));
    b += T(RX + RW / 2, SY + 200, 'A tablet for the counter,', { size: 12.5, w: 700, c: SOFT, a: 'middle' }) + T(RX + RW / 2, SY + 218, 'where the staff see', { size: 12.5, w: 700, c: SOFT, a: 'middle' }) + T(RX + RW / 2, SY + 236, 'the orders', { size: 12.5, w: 700, c: SOFT, a: 'middle' });
  } else if (i === 4) {
    const cols = [[22, ['Test']], [134, ['Train']], [246, ['One class', 'first']]];
    // one-line labels sit at the middle of the two-line label, so all three line up with the arrows
    cols.forEach(([x, ls]) => { ls.forEach((t, k) => { b += T(x + 54, SY + (ls.length === 1 ? 24 : 16.5 + k * 15), t, { size: 13, w: 800, c: BLUE, a: 'middle' }); }); });
    b += ARR(122, SY + 20, 140, SY + 20, SOFT, 1.8) + ARR(227.5, SY + 20, 245.5, SY + 20, SOFT, 1.8); // each arrow centered in the gap between labels
    // QA tester with a checklist on a laptop
    b += who(76, 130, 0.46, { shirt: '#3f8a5a', top: 'polo', hairStyle: 'bun', glasses: true }) + counter(26, 206, 104, floor - 206, { panels: 1, f: '#9fb0c4', top: '#dfe5ec' });
    b += laptop(50, 160, 52, (x, y, w) => [0, 1, 2].map((k) => checkMark(x + 6, y + 6 + k * 9, 3.2) + L(x + 12, y + 6 + k * 9, x + w - 6, y + 6 + k * 9, '#c9d2df', 2)).join(''));
    // canteen staff learn the tablet
    b += who(188, 130, 0.46, MANAGER) + counter(140, 206, 104, floor - 206, { panels: 1 }) + tabletD(162, 178, 52, 32, (x, y, w) => R(x, y, w, 5, { f: ORANGE }) + L(x + 3, y + 10, x + w - 4, y + 10, '#c9d2df', 2) + L(x + 3, y + 15, x + w - 10, y + 15, '#c9d2df', 2));
    // one class goes first
    [[268, 0], [300, 1], [332, 3]].forEach(([x, k]) => { b += stander(x, floor - 100, 0.4, { ...STUDENTS[k], arms: 'hold' }) + appPhone(x - 6, floor - 100 + 34, 12, 20, 2, ORANGE); });
    b += T(76, floor + 26, 'Every part', { size: 11.5, w: 700, c: SOFT, a: 'middle' }) + T(76, floor + 40, 'is tested.', { size: 11.5, w: 700, c: SOFT, a: 'middle' }) + T(190, floor + 26, 'The staff learn', { size: 11.5, w: 700, c: SOFT, a: 'middle' }) + T(190, floor + 40, 'the tablet.', { size: 11.5, w: 700, c: SOFT, a: 'middle' }) + T(300, floor + 26, 'One class uses it', { size: 11.5, w: 700, c: SOFT, a: 'middle' }) + T(300, floor + 40, 'for one week.', { size: 11.5, w: 700, c: SOFT, a: 'middle' });
    b += docCard(RX, SY, RW, SH, 'Then everyone');
    [0, 1, 2, 3].forEach((k) => { const x = RX + 34 + k * 54; b += who(x, SY + 70, 0.36, { ...STUDENTS[k], arms: 'hold' }) + appPhone(x - 6, SY + 98, 12, 20, 2, ORANGE); });
    [0, 1, 2, 3].forEach((k) => { const x = RX + 34 + k * 54; b += who(x, SY + 144, 0.36, { ...STUDENTS[(k + 2) % 4], arms: 'hold' }) + appPhone(x - 6, SY + 172, 12, 20, 2, ORANGE); });
    b += T(RX + RW / 2, SY + 244, 'The whole university', { size: 12.5, w: 700, c: SOFT, a: 'middle' }) + T(RX + RW / 2, SY + 262, 'uses the app.', { size: 12.5, w: 700, c: SOFT, a: 'middle' });
  } else {
    // IT staff fix a reported error; the app gets a new feature
    b += who(70, 116, 0.58, { shirt: '#2b3446', top: 'polo', hairStyle: 'short', skin: '#d9a77f' }) + counter(24, 208, 214, floor - 208, { panels: 2, f: '#9fb0c4', top: '#dfe5ec' });
    b += monitor(104, 112, 150, 82, (x, y, w) => R(x, y, w, 13, { f: '#2f4f7d' }) + T(x + 5, y + 9.5, 'Reported errors', { size: 8, w: 800, c: '#fff' }) + [['Wrong pickup time', true], ['App closes on login', true], ['Slow menu photos', false]].map(([t, ok], k) => T(x + 5, y + 28 + k * 16, t, { size: 8.5, w: 600 }) + ((t, f) => { const pw = t.length * 4.3 + 10; return R(x + w - 6 - pw, y + 19.5 + k * 16, pw, 11, { r: 5.5, f }) + T(x + w - 6 - pw / 2, y + 27.5 + k * 16, t, { size: 7, w: 700, c: f === AMBER ? '#4a3200' : '#fff', a: 'middle' }); })(ok ? 'Fixed' : 'Open', ok ? GREEN : AMBER)).join(''));
    b += phone(270, 92, 74, 142, (x, y, w) => R(x, y, w, 15, { r: 3, f: ORANGE }) + T(x + 4, y + 11, 'Canteen app', { size: 8, w: 800, c: '#fff' }) + R(x + 3, y + 24, w - 6, 42, { r: 6, f: 'rgba(29,37,51,0.10)' }) + R(x + 2, y + 22, w - 4, 42, { r: 6, f: '#fff', s: '#d3d9e1', sw: 0.9 }) + R(x + 6, y + 27, 21, 9, { r: 4.5, f: GREEN }) + T(x + 16.5, y + 33.6, 'New', { size: 6.2, w: 800, c: '#fff', a: 'middle' }) + T(x + w - 6, y + 33.6, 'now', { size: 5.8, w: 600, c: MUTED, a: 'end' }) + T(x + 6, y + 48, 'Pay with', { size: 8, w: 700, c: INK }) + T(x + 6, y + 58, 'an e-wallet', { size: 8, w: 700, c: INK }) + L(x + 4, y + 77, x + w - 6, y + 77, '#c9d2df', 2) + L(x + 4, y + 85, x + w - 16, y + 85, '#c9d2df', 2) + btn(x + 4, y + 96, w - 8, 14, 'Update', GREEN, '#fff', 7.5));
    b += T(130, floor + 26, 'Errors that users find', { size: 11.5, w: 700, c: SOFT, a: 'middle' }) + T(130, floor + 40, 'are fixed.', { size: 11.5, w: 700, c: SOFT, a: 'middle' }) + T(307, floor + 26, 'Version 1.1 adds', { size: 11.5, w: 700, c: SOFT, a: 'middle' }) + T(307, floor + 40, 'e-wallet payment.', { size: 11.5, w: 700, c: SOFT, a: 'middle' });
    b += docCard(RX, SY, RW, SH, 'Updates');
    const ups = [['Version 1.0', 'August', true], ['Version 1.1', 'October', true], ['Security update', 'November', true], ['Version 1.2', 'next year', false]];
    b += L(RX + 30, SY + 66, RX + 30, SY + 66 + 3 * 46, '#c9d2df', 2);
    ups.forEach(([a, d, done], k) => { const y = SY + 66 + k * 46; b += C(RX + 30, y, 7, done ? GREEN : '#fff', done ? GREEN : '#9aa6b8', 2) + T(RX + 48, y + 1, a, { size: 13, w: 700, c: done ? INK : MUTED }) + T(RX + 48, y + 18, d, { size: 11.5, w: 600, c: MUTED }); });
  }
  b += strip(16, 348, 588, notes[i], 'warn');
  const alts = [
    'Stage 1, preliminary investigation. Three students wait in a long lunch line at 12:20. The canteen manager behind the counter says the lines are too long. A feasibility report checks technical, economic, legal, operational, and schedule feasibility, and it is stamped approved.',
    'Stage 2, system analysis. The systems analyst, with a clipboard, interviews the canteen manager, who says most students come at 12:00. A phone shows an online survey that asks students how long they wait. The requirements list says order from a phone, choose a pickup time, pay online or at pickup, and show the orders to staff.',
    'Stage 3, system design. The UX designer works on screen sketches on a monitor, and the database administrator plans the database tables on a laptop. The design specifications show the orders table with order number, student number, meal, and pickup time, and three screen sketches.',
    'Stage 4, system acquisition. A whiteboard asks how to get the app, with three choices: buy a ready-made app, pay for an online service, or build our own app. Build our own app is checked, because the app must use the student numbers of the university. The project manager points at it. The team also buys a tablet for the counter, where the staff see the orders.',
    'Stage 5, system implementation. A QA tester checks every part on a laptop, the canteen staff learn to use the tablet, and one class uses the app for one week first. Then the whole university uses the app.',
    'Stage 6, system maintenance. An IT staff member fixes the errors that users reported, and a phone shows version 1.1 with a new e-wallet payment feature. A list of updates shows version 1.0 in August, version 1.1 in October, a security update in November, and version 1.2 next year.',
  ];
  return wrap(W, H, alts[i], b);
}

/** Four conversion methods as a go-live plan screen (620 x 430). */
export function conversionPic() {
  const W = 620, H = 430;
  let b = R(0, 0, W, H, { r: 16, f: WASH });
  b += appWin(16, 16, 588, 398, 'Go-live plan · Canteen app', (x, y, w, h) => {
    const X0 = x + 170, X1 = x + w - 18, OLDC = '#b5bfcc', NEWC = BLUE2, wk = (X1 - X0) / 8;
    let g = R(x, y, w, h, { f: '#fff' });
    g += R(x + 18, y + 14, 18, 12, { r: 3, f: OLDC }) + T(x + 42, y + 24.5, 'Old system', { size: 12, w: 600, c: SOFT }) + R(x + 140, y + 14, 18, 12, { r: 3, f: NEWC }) + T(x + 164, y + 24.5, 'New system', { size: 12, w: 600, c: SOFT });
    for (let k = 0; k < 8; k++) g += T(X0 + wk * k + wk / 2, y + 52, 'Week ' + (k + 1), { size: 10, w: 600, c: MUTED, a: 'middle' }) + (k ? L(X0 + wk * k, y + 60, X0 + wk * k, y + h - 12, '#eef1f5', 1) : '');
    g += L(x + 12, y + 60, x + w - 12, y + 60, LINE, 1);
    const bar = (a, z, yy, f, hh = 16, t = '') => R(X0 + wk * a + 1, yy, wk * (z - a) - 2, hh, { r: 4, f }) + (t ? T(X0 + wk * a + 8, yy + hh - 4.5, t, { size: 10, w: 700, c: f === NEWC ? '#fff' : INK }) : '');
    const row = (yy, name, sub) => T(x + 18, yy + 22, name, { size: 14, w: 800 }) + T(x + 18, yy + 40, sub, { size: 11.5, w: 600, c: SOFT });
    let yy = y + 70;
    g += row(yy, 'Direct', 'one switch day') + bar(0, 4, yy + 16, OLDC) + bar(4, 8, yy + 16, NEWC) + L(X0 + wk * 4, yy + 6, X0 + wk * 4, yy + 44, RED, 2) + T(X0 + wk * 4 + 6, yy + 56, 'switch day', { size: 10.5, w: 700, c: RED });
    g += L(x + 12, yy + 70, x + w - 12, yy + 70, '#eef1f5', 1);
    yy += 76;
    g += row(yy, 'Parallel', 'both run for a while') + R(X0 + wk * 3, yy + 2, wk * 3, 46, { r: 4, f: AMBERW }) + bar(0, 6, yy + 6, OLDC) + bar(3, 8, yy + 26, NEWC) + T(X0 + wk * 4.5, yy + 62, 'both run', { size: 10.5, w: 700, c: '#8a5a00', a: 'middle' });
    g += L(x + 12, yy + 70, x + w - 12, yy + 70, '#eef1f5', 1);
    yy += 76;
    g += row(yy, 'Phased', 'one part at a time');
    [['Ordering', 2], ['Payment', 4], ['Reports', 6]].forEach(([t, s], k) => { const ry = yy + 4 + k * 19; g += bar(0, s, ry, OLDC, 15) + bar(s, 8, ry, NEWC, 15, t); });
    g += L(x + 12, yy + 70, x + w - 12, yy + 70, '#eef1f5', 1);
    yy += 76;
    g += row(yy, 'Pilot', 'one group goes first') + bar(0, 2, yy + 6, OLDC) + bar(2, 8, yy + 6, NEWC, 16, 'One class') + bar(0, 5, yy + 28, OLDC) + bar(5, 8, yy + 28, NEWC, 16, 'Everyone');
    return g;
  });
  return wrap(W, H, 'A go-live plan screen for the canteen app with four time lines over eight weeks. The old system is gray and the new system is blue. Direct: the old system stops and the new one starts on one switch day. Parallel: the old and new systems both run for a few weeks, then the old one stops. Phased: ordering, then payment, then reports move to the new system at different times. Pilot: one class moves to the new system first, and everyone else moves later.', b);
}

/** Canada's Phoenix pay system: a wrong pay stub and a time line (620 x 560). */
export function phoenixPic() {
  const W = 620, H = 560;
  let b = R(0, 0, W, H, { r: 16, f: WASH });
  b += scenePanel(16, 16, 588, 180, 40);
  b += who(92, 50, 0.58, { shirt: '#3f6fa8', top: 'collar', hairStyle: 'short', mood: 'worried', glasses: true }) + counter(30, 128, 220, 28, { panels: 2 });
  b += laptop(130, 70, 92, (x, y, w, h) => R(x, y, w, 10, { f: RED }) + T(x + 4, y + 8, 'Pay', { size: 6.5, w: 800, c: '#fff' }) + T(x + 4, y + 24, 'Net pay', { size: 7.5, w: 600, c: MUTED }) + T(x + 4, y + 38, '$0.00', { size: 13, w: 800, c: RED }));
  b += `<g transform="rotate(-4 330 104)">` + shadow(270, 36, 130, 132, 6) + R(270, 36, 130, 132, { r: 6, f: '#fff', s: '#c3cbd6', sw: 1.2 }) + R(270, 36, 130, 24, { r: 6, f: '#e4e9f1' }) + R(271, 52, 128, 8, { f: '#e4e9f1' }) + T(335, 53, 'Pay stub', { size: 12, w: 800, a: 'middle' })
    + T(282, 82, 'Pay period', { size: 10.5, w: 600, c: MUTED }) + T(388, 82, '2 weeks', { size: 10.5, w: 700, a: 'end' })
    + T(282, 102, 'Hours worked', { size: 10.5, w: 600, c: MUTED }) + T(388, 102, '75', { size: 10.5, w: 700, a: 'end' })
    + L(280, 112, 390, 112, LINE, 1) + T(282, 130, 'Net pay', { size: 11, w: 700 }) + T(388, 130, '$0.00', { size: 12, w: 800, c: RED, a: 'end' })
    + R(300, 140, 70, 20, { r: 4, f: 'none', s: RED, sw: 1.8 }) + T(335, 154.5, 'ERROR', { size: 11, w: 800, c: RED, a: 'middle' }) + '</g>';
  b += T(504, 78, 'Many workers', { size: 14, w: 800, a: 'middle' }) + T(504, 100, 'were paid too much,', { size: 12.5, w: 600, c: SOFT, a: 'middle' }) + T(504, 118, 'too little,', { size: 12.5, w: 600, c: SOFT, a: 'middle' }) + T(504, 136, 'or nothing.', { size: 12.5, w: 600, c: SOFT, a: 'middle' });
  // vertical time line
  const ev = [
    ['2009', 'Canada starts a project to replace its old pay system.', BLUE],
    ['June 2015', 'The pilot is cancelled.', RED],
    ['Feb. 2016', '34 departments start using Phoenix.', ORANGE],
    ['Apr. 2016', '67 more departments start using it.', ORANGE],
    ['Apr. 2017', 'About 51% of the workers get pay errors.', RED],
    ['2025–2026', 'The new Dayforce system is tested.', GREEN],
  ];
  const Y0 = 236, DY = 46, LX = 150;
  b += R(16, 212, 588, DY * 6 + 8, { r: 12, f: '#fff', s: LINE, sw: 1.2 }) + L(LX, Y0 - 4, LX, Y0 + DY * 5 + 4, '#c9d2df', 3);
  ev.forEach(([d, t, c], k) => { const y = Y0 + k * DY; b += T(LX - 22, y + 5, d, { size: 13, w: 800, c, a: 'end' }) + C(LX, y, 8, c, '#fff', 2.5) + T(LX + 22, y + 5, t, { size: 13, w: 600 }); });
  b += strip(16, 506, 588, 'Testing was cut short, the pilot was cancelled, and the plans to go back were weak.', 'warn');
  return wrap(W, H, 'At the top, a worried government worker sits at a laptop that shows net pay of 0 dollars. A pay stub beside him shows 75 hours worked, net pay of 0 dollars, and the word ERROR. Many workers were paid too much, too little, or nothing. Below, a time line of the Phoenix pay system. 2009, Canada starts a project to replace its old pay system. June 2015, the pilot is cancelled. February 2016, 34 departments start using Phoenix. April 2016, 67 more departments start using it. April 2017, about 51 percent of the workers get pay errors. 2025 to 2026, the new Dayforce system is tested. A note says testing was cut short, the pilot was cancelled, and the plans to go back were weak.', b);
}

// a small phone that shows the canteen app with n screens built (n = 0..6)
const tint = (hex, k = 0.55) => { const n = parseInt(hex.slice(1), 16); const f = (v) => Math.round(v + (255 - v) * k).toString(16).padStart(2, '0'); return '#' + f(n >> 16) + f((n >> 8) & 255) + f(n & 255); };
const appPhone = (x, y, w, h, n, c) => {
  let g = R(x, y, w, h, { r: w * 0.16, f: '#1d2533', s: INK, sw: 1.5 }) + R(x + 3, y + 3, w - 6, h - 6, { r: w * 0.12, f: '#fff' }) + R(x + w / 2 - w * 0.14, y + 5.5, w * 0.28, 3.5, { r: 1.8, f: '#1d2533' });
  const px = x + w * 0.14, pw = w - w * 0.28, top = y + 12, rows = Math.floor((h - 28) / 9);
  g += R(px, top, pw, Math.min(8, h * 0.1), { r: 2, f: n ? c : '#d5dbe4' });
  for (let k = 0; k < Math.min(n, rows); k++) g += R(px + 1, top + 13 + k * 9, pw - 2 - (k % 2) * pw * 0.22, 5, { r: 2.5, f: tint(c) });
  return g + R(x + w / 2 - w * 0.2, y + h - 6, w * 0.4, 2, { r: 1, f: '#aab3c0' });
};

/** Waterfall vs Agile delivery for the canteen app (620 x 460). */
export function approachesPic() {
  const W = 620, H = 460;
  let b = R(0, 0, W, H, { r: 16, f: WASH });
  // traditional (waterfall)
  b += R(16, 16, 588, 196, { r: 12, f: '#fff', s: LINE, sw: 1.2 }) + T(34, 44, 'Traditional (waterfall)', { size: 15, w: 800, c: BLUE });
  ['Analysis', 'Design', 'Build', 'Test'].forEach((t, k) => {
    const x = 34 + k * 104, y = 62 + k * 32;
    b += R(x, y, 92, 28, { r: 7, f: BLUEW, s: BLUE2, sw: 1.3 }) + T(x + 46, y + 18.5, t, { size: 12.5, w: 700, c: BLUE, a: 'middle' });
    if (k < 3) b += P(`M${x + 92} ${y + 14} L${x + 116} ${y + 14} L${x + 116} ${y + 30}`, 'none', BLUE2, 1.8) + ARR(x + 116, y + 24, x + 116, y + 31, BLUE2, 1.8);
  });
  b += ARR(464, 172, 494, 150, SOFT, 2) + appPhone(500, 52, 56, 104, 6, BLUE2) + T(528, 176, 'Users get the whole', { size: 11.5, w: 700, c: SOFT, a: 'middle' }) + T(528, 192, 'app at the end.', { size: 11.5, w: 700, c: SOFT, a: 'middle' });
  // agile
  b += R(16, 226, 588, 218, { r: 12, f: '#fff', s: LINE, sw: 1.2 }) + T(34, 254, 'Agile', { size: 15, w: 800, c: GREENI });
  b += ARR(110, 249, 586, 249, '#9aa6b8', 1.5) + T(584, 241, 'Time', { size: 10.5, w: 700, c: MUTED, a: 'end' });
  ['Menu', 'Ordering', 'Pickup', 'Payment', 'Photos', 'E-wallet'].forEach((t, k) => {
    const x = 34 + k * 94;
    b += R(x, 266, 84, 24, { r: 12, f: GREENW, s: GREEN, sw: 1.2 }) + T(x + 42, 282.5, 'Sprint ' + (k + 1), { size: 11.5, w: 700, c: GREENI, a: 'middle' });
    b += appPhone(x + 20, 300, 44, 82, k + 1, GREEN);
    b += T(x + 42, 404, t, { size: 12, w: 700, a: 'middle' }) + T(x + 42, 420, 'is added', { size: 11, w: 600, c: MUTED, a: 'middle' });
  });
  return wrap(W, H, 'Two ways to build the canteen app. Traditional, or waterfall: analysis, design, build, and test happen one after another like steps, and users get the whole app at the end. Agile: six short Sprints along a time line. After each Sprint, users get a working app with one more part: menu, ordering, pickup, payment, photos, and e-wallet.', b);
}

/** One Scrum Sprint, step i highlighted (620 x 540). Redrawn chat 82: clockwise loop + new scenes. */
export function scrumStep(i) {
  const W = 620, H = 540, ACT = ORANGE, ACTW = '#fdf1e8', OFF = '#c9d2df', OFFT = MUTED, LINEC = '#9aa6b8';
  const on = (k) => (Array.isArray(k) ? k.includes(i) : k === i);
  const box = (x, y, w, h, k) => R(x, y, w, h, { r: 12, f: on(k) ? ACTW : '#fff', s: on(k) ? ACT : OFF, sw: on(k) ? 2.4 : 1.3 });
  const ttl = (x, y, t, k, size = 13.5) => T(x, y, t, { size, w: 800, c: on(k) ? ORANGEI : OFFT, a: 'middle' });
  const NEWI = 'Sold-out alert';
  let b = R(0, 0, W, H, { r: 16, f: WASH });
  /* ---------- product backlog ---------- */
  b += box(16, 18, 150, 254, 0) + ttl(91, 42, 'Product Backlog', 0, 13);
  const items = ['Menu screen', 'Ordering', 'Pickup time', 'Payment', 'E-wallet'];
  if (i >= 3) items.splice(2, 0, NEWI);
  items.forEach((t, k) => {
    const gap = 168 / items.length, y = 54 + k * gap, top = k < 2 && i >= 1, isNew = t === NEWI;
    b += R(28, y, 126, 24, { r: 5, f: top ? GREENW : isNew ? '#fff4d6' : '#f6f8fb', s: isNew ? ACT : top ? GREEN : '#d5dbe4', sw: isNew ? 1.8 : 1 }) + T(37, y + 16.3, (k + 1) + '. ' + t, { size: 11, w: 700, c: on(0) || isNew || top ? INK : SOFT });
  });
  // priority note at the bottom of the box
  const ny = 236;
  b += ARR(34, ny + 24, 34, ny, on(0) ? ORANGEI : LINEC, 1.6) + T(44, ny + 9, 'Most important', { size: 9.5, w: 700, c: on(0) ? ORANGEI : OFFT }) + T(44, ny + 21, 'at the top', { size: 9.5, w: 700, c: on(0) ? ORANGEI : OFFT });
  /* ---------- top row: planning -> sprint -> increment ---------- */
  const RY = 112;
  b += ARR(168, RY, 192, RY, LINEC, 2) + box(194, RY - 32, 104, 64, 1) + ttl(246, RY - 3, 'Sprint', 1) + ttl(246, RY + 15, 'Planning', 1);
  const cx = 398, cy = RY, r = 56;
  b += ARR(300, RY, 338, RY, LINEC, 2);
  b += C(cx, cy, r, on(2) ? ACTW : '#fff', on(2) ? ACT : OFF, on(2) ? 2.4 : 1.4);
  const arc = []; for (let d = 130; d <= 410; d += 4) arc.push(ellP(cx, cy, r - 11, r - 11, d));
  b += P(poly(arc), 'none', on(2) ? ACT : '#b7c0cd', 2.2) + ARR(...arc[arc.length - 2], ...arc[arc.length - 1], on(2) ? ACT : '#b7c0cd', 2.2);
  b += T(cx, cy + 2, 'Sprint', { size: 15, w: 800, c: on(2) ? ORANGEI : SOFT, a: 'middle' }) + T(cx, cy + 19, '2 weeks', { size: 11.5, w: 700, c: on(2) ? ORANGEI : OFFT, a: 'middle' });
  b += C(cx, cy - r, 21, on(2) ? ACT : '#e7ebf1', on(2) ? '#fff' : OFF, 2) + T(cx, cy - r - 2, 'Daily', { size: 9.5, w: 800, c: on(2) ? '#fff' : SOFT, a: 'middle' }) + T(cx, cy - r + 9.5, 'Scrum', { size: 9.5, w: 800, c: on(2) ? '#fff' : SOFT, a: 'middle' });
  // increment: a phone with the working canteen screens (grey until it is shown at the review)
  b += ARR(456, RY, 486, RY, LINEC, 2);
  const px = 498, py = 54, pw = 60, ph = 108, built = i >= 3, fc = built ? ORANGE : '#c3cad5';
  b += R(px, py, pw, ph, { r: 10, f: '#1d2533', s: INK, sw: 1.5 }) + R(px + 3, py + 3, pw - 6, ph - 6, { r: 8, f: '#fff' }) + R(px + pw / 2 - 8, py + 6, 16, 3.5, { r: 1.8, f: '#1d2533' });
  b += R(px + 7, py + 14, pw - 14, 11, { r: 2.5, f: fc }) + T(px + 11, py + 22.4, 'Menu', { size: 6.5, w: 800, c: '#fff' });
  [0, 1, 2].forEach((k) => { const yy = py + 31 + k * 17; b += R(px + 7, yy, pw - 14, 13, { r: 3, f: built ? '#fff' : '#f3f5f8', s: built ? '#d5dbe4' : '#e3e7ec', sw: 0.8 }) + C(px + 13, yy + 6.5, 3.4, built ? ['#e0a458', '#c9b27c', '#d98b4a'][k] : '#dde2e9') + R(px + 20, yy + 4.5, 18 - (k % 2) * 5, 4, { r: 2, f: built ? '#9aa6b8' : '#dde2e9' }); });
  b += R(px + 7, py + 84, pw - 14, 11, { r: 5.5, f: built ? GREEN : '#dde2e9' }) + T(px + pw / 2, py + 92, 'Order', { size: 6.5, w: 800, c: '#fff', a: 'middle' });
  b += T(px + pw / 2, py + ph + 17, 'Increment', { size: 12.5, w: 800, c: on(3) ? ORANGEI : OFFT, a: 'middle' });
  /* ---------- bottom row (right to left): review -> retrospective -> next sprint ---------- */
  const BY = 216, BH = 44, bm = BY + BH / 2;
  b += ARR(528, py + ph + 24, 528, BY - 3, LINEC, 2);
  b += box(436, BY, 168, BH, 3) + ttl(520, bm + 5, 'Sprint Review', 3);
  b += ARR(434, bm, 408, bm, LINEC, 2);
  b += box(238, BY, 168, BH, 4) + ttl(322, bm + 5, 'Sprint Retrospective', 4, 13);
  b += ARR(235, bm, 170, bm, on(4) ? ORANGEI : LINEC, 2) + T(203, bm - 7, 'Next Sprint', { size: 9.5, w: 800, c: on(4) ? ORANGEI : OFFT, a: 'middle' });
  /* ---------- the real-life scene ---------- */
  const SY = 286, SH = 196;
  b += scenePanel(16, SY, 588, SH, 40);
  const fl = SY + SH - 40, name = (x, t, c = SOFT) => T(x, fl + 26, t, { size: 12, w: 700, c, a: 'middle' });
  const wallBoard = (x, y, w, h) => R(x + 2, y + 3, w, h, { r: 3, f: 'rgba(24,35,58,0.07)' }) + R(x, y, w, h, { r: 3, f: '#fff', s: '#aeb7c4', sw: 3.2 }) + R(x + 2.5, y + 2.5, w - 5, h - 5, { r: 1.5, f: 'none', s: '#e6eaf0', sw: 1 })
    + R(x + 4, y + h + 1.5, w - 8, 5, { r: 1.5, f: '#d3d9e1', s: '#8a94a3', sw: 0.9 }) + R(x + w - 46, y + h - 1, 16, 3.6, { r: 1.5, f: '#2f5d9e' }) + R(x + w - 26, y + h - 1, 16, 3.6, { r: 1.5, f: '#b0362b' });
  const S = 0.44;
  const DEV = [
    { shirt: '#2b3446', top: 'tee', hairStyle: 'short', skin: '#d9a77f', pants: '#3a4456' },
    { shirt: '#6e3f5a', top: 'tee', hairStyle: 'long', pants: '#2f3747' },
    { shirt: '#3f8a5a', top: 'polo', hairStyle: 'bun', glasses: true, pants: '#3a4456' },
    { shirt: '#b8473f', top: 'collar', hairStyle: 'side', pants: '#2f3747' },
  ];
  if (i === 0) {
    // the Product Owner and a wall board with the items in order, most important on top
    b += stander(166, fl - 112, S, { ...MANAGER, arms: 'side' }) + name(166, 'Product Owner', ORANGEI);
    b += wallBoard(206, SY + 16, 220, 122);
    ['1. Menu screen', '2. Ordering', '3. Pickup time', '4. Payment'].forEach((t, k) => { b += stickyN(238, SY + 26 + k * 27, 170, 22, t, ['#f9dd85', '#fbe6a3', '#fcefc4', '#fdf6dd'][k], 10.5); });
    b += ARR(222, SY + 128, 222, SY + 30, '#b0362b', 1.8);
    b += T(450, SY + 42, 'Most important', { size: 12, w: 800, c: ORANGEI }) + T(450, SY + 124, 'Less important', { size: 12, w: 700, c: MUTED });
    b += ARR(444, SY + 38, 432, SY + 38, ORANGEI, 1.4) + ARR(444, SY + 120, 432, SY + 120, MUTED, 1.4);
  } else if (i === 1) {
    // a board with two columns: the backlog and this Sprint; the whole team
    b += wallBoard(32, SY + 16, 270, 128);
    b += T(44, SY + 36, 'Product Backlog', { size: 10.5, w: 800, c: SOFT }) + T(184, SY + 36, 'This Sprint', { size: 10.5, w: 800, c: ORANGEI }) + L(172, SY + 24, 172, SY + 136, '#d5dbe4', 1.4);
    ['Pickup time', 'Payment', 'E-wallet'].forEach((t, k) => { b += stickyN(44, SY + 46 + k * 30, 116, 22, t, '#fdf3cf', 10); });
    ['Menu screen', 'Ordering'].forEach((t, k) => { b += stickyN(184, SY + 46 + k * 30, 106, 22, t, GREENW, 10); });
    b += T(237, SY + 126, '2 weeks', { size: 10, w: 700, c: ORANGEI, a: 'middle' });
    [[350, MANAGER], ...DEV.map((o, k) => [406 + k * 52, o])].forEach(([x, o]) => { b += stander(x, fl - 112, 0.42, { ...o, arms: 'side' }); });
    b += name(454, 'The whole Scrum Team');
  } else if (i === 2) {
    // the Developers stand at the task board for a short daily meeting
    const BX0 = 162;
    b += wallBoard(BX0, SY + 16, 220, 116);
    ['To Do', 'In Progress', 'Done'].forEach((t, k) => { const cx2 = BX0 + 36 + k * 73; b += T(cx2, SY + 34, t, { size: 10, w: 800, c: SOFT, a: 'middle' }); if (k) b += L(BX0 + k * 73, SY + 24, BX0 + k * 73, SY + 124, '#e3e7ec', 1.2); });
    [[0, 0], [0, 1], [1, 0], [2, 0], [2, 1], [2, 2]].forEach(([c, r2]) => { const nx = BX0 + 10 + c * 73, ny = SY + 44 + r2 * 26; b += stickyN(nx, ny, 53, 20, '', c === 2 ? GREENW : c === 1 ? '#fbe6a3' : '#fdf3cf') + L(nx + 6, ny + 8, nx + 40, ny + 8, '#b9a77e', 1.4) + L(nx + 6, ny + 13, nx + 30, ny + 13, '#cdbd97', 1.2); });
    [[62, DEV[0]], [118, DEV[1]], [424, DEV[2]], [480, DEV[3]]].forEach(([x, o]) => { b += stander(x, fl - 112, S, { ...o, arms: 'side' }); });
    b += name(272, 'Developers');
    b += wallClock(560, SY + 44, 20, 9, 3) + T(560, SY + 82, '15 minutes', { size: 10.5, w: 800, c: ORANGEI, a: 'middle' });
  } else if (i === 3) {
    // the team shows the working app on a monitor; users react
    b += stander(70, fl - 112, S, { ...DEV[0], arms: 'side' }) + stander(128, fl - 112, S, { ...DEV[1], arms: 'side' });
    b += counter(170, fl - 52, 130, 52, { panels: 1, f: '#9fb0c4', top: '#dfe5ec' });
    b += monitor(178, fl - 134, 114, 74, (x, y, w) => R(x, y, w, 12, { f: ORANGE }) + T(x + 5, y + 9, 'Canteen app', { size: 7, w: 800, c: '#fff' }) + [['Adobo rice', '₱60'], ['Pancit', '₱45'], ['Tapsilog', '₱65']].map(([n, p], k) => T(x + 6, y + 25 + k * 12, n, { size: 7.5, w: 600 }) + T(x + w - 6, y + 25 + k * 12, p, { size: 7.5, w: 700, c: SOFT, a: 'end' })).join(''));
    b += name(110, 'Scrum Team');
    [[382, MANAGER], [440, STUDENTS[1]], [498, STUDENTS[0]]].forEach(([x, o]) => { b += stander(x, fl - 112, S, { ...o, arms: 'side' }); });
    b += speech(330, SY + 8, 268, ['Can we see when a meal is sold out?'], 498) + name(440, 'Canteen staff and students');
  } else {
    // the team sits together; a board shows what went well and what to do better
    b += wallBoard(34, SY + 18, 170, 112);
    b += T(76, SY + 36, 'Went well', { size: 10, w: 800, c: GREENI, a: 'middle' }) + T(162, SY + 36, 'Do better', { size: 10, w: 800, c: ORANGEI, a: 'middle' }) + L(119, SY + 26, 119, SY + 124, '#e3e7ec', 1.2);
    [0, 1, 2].forEach((k) => { b += stickyN(46, SY + 46 + k * 26, 62, 20, '', GREENW) + L(52, SY + 55 + k * 26, 96, SY + 55 + k * 26, '#8fbf9f', 1.4); });
    [0, 1].forEach((k) => { b += stickyN(130, SY + 46 + k * 26, 62, 20, '', '#fbe6a3') + L(136, SY + 55 + k * 26, 180, SY + 55 + k * 26, '#cdb36f', 1.4); });
    [[262, DEV[0]], [324, DEV[1]], [386, DEV[2]], [448, MANAGER]].forEach(([x, o]) => { b += who(x, SY + 50, 0.48, { ...o, arms: 'desk' }); });
    b += counter(228, SY + 108, 256, fl - SY - 108, { panels: 3, f: '#9fb0c4', top: '#dfe5ec' });
    b += speech(470, SY + 14, 128, ['What can we do', 'better next time?'], 470) + name(356, 'The whole Scrum Team');
  }
  const notes = ['The Product Owner keeps the ordered list of work.', 'The team picks the top items for this Sprint.', 'The Developers meet for 15 minutes every day.', 'Users see the working part and ask for a sold-out alert.', 'The team talks about how to work better.'];
  b += strip(16, 492, 588, notes[i], 'warn');
  const loop = 'A Scrum diagram drawn as a clockwise loop: Product Backlog, then Sprint Planning, then the two-week Sprint with a Daily Scrum, then the Increment (a phone with the canteen app), then the Sprint Review, then the Sprint Retrospective, and an arrow labeled Next Sprint back to the Product Backlog. ';
  const alts = [
    loop + 'The Product Backlog is highlighted. It lists menu screen, ordering, pickup time, payment, and e-wallet, with the most important items at the top. Below, the Product Owner, the canteen manager in an apron, stands next to a wall board with four notes in order, from most important at the top to less important at the bottom.',
    loop + 'Sprint Planning is highlighted. The top two backlog items, menu screen and ordering, are picked for the two-week Sprint. Below, a wall board has two columns, Product Backlog and This Sprint; menu screen and ordering are in This Sprint. The whole Scrum Team of five stands beside it.',
    loop + 'The Sprint circle and the Daily Scrum are highlighted. Below, four developers stand at a task board with the columns To Do, In Progress, and Done, next to a clock, because the meeting lasts 15 minutes.',
    loop + 'The Sprint Review and the Increment are highlighted; the phone now shows the working menu and order button. A new item, sold-out alert, is in the Product Backlog. Below, two team members show the canteen app on a monitor to the canteen manager and two students, and a student asks whether they can see when a meal is sold out.',
    loop + 'The Sprint Retrospective is highlighted, and the Next Sprint arrow leads back to the Product Backlog. Below, the whole Scrum Team sits at a table next to a board with the columns Went well and Do better, and someone asks what they can do better next time.',
  ];
  return wrap(W, H, alts[i], b);
}


/** The DevOps loop and one team (620 x 530). */
export function devopsPic() {
  const W = 620, H = 530;
  let b = R(0, 0, W, H, { r: 16, f: WASH });
  b += R(16, 16, 588, 236, { r: 12, f: '#fff', s: LINE, sw: 1.2 });
  const cx = 310, cy = 132, a = 200;
  const pt = (t) => { const s = Math.sin(t), c = Math.cos(t), d = 1 + s * s; return [cx + (a * c) / d, cy + ((a * s * c) / d) * 1.2]; };
  const pts = []; for (let k = 0; k <= 160; k++) pts.push(pt((k / 160) * 2 * Math.PI));
  b += P(poly(pts) + ' Z', 'none', '#e8eef7', 22);
  const seg = (f, t, c) => P(poly(pts.slice(f, t + 1)), 'none', c, 3.4);
  b += seg(40, 120, GREEN) + seg(120, 160, BLUE2) + seg(0, 40, BLUE2);
  [[60, GREEN], [100, GREEN], [140, BLUE2], [20, BLUE2]].forEach(([k, c]) => { b += ARR(...pts[k], ...pts[k + 3], c, 3.2); });
  b += T(cx + a * 0.6, cy + 6, 'Operations', { size: 15, w: 800, c: BLUE, a: 'middle' }) + T(cx - a * 0.6, cy + 6, 'Development', { size: 15, w: 800, c: GREENI, a: 'middle' });
  [[cx + 132, 40, 'Release'], [cx + 222, 80, 'Deploy'], [cx + 222, 192, 'Operate'], [cx + 132, 232, 'Monitor']].forEach(([x, y, t]) => { b += T(x, y, t, { size: 13, w: 700, c: BLUE, a: 'middle' }); });
  [[cx - 132, 40, 'Plan'], [cx - 222, 80, 'Code'], [cx - 222, 192, 'Build'], [cx - 132, 232, 'Test']].forEach(([x, y, t]) => { b += T(x, y, t, { size: 13, w: 700, c: GREENI, a: 'middle' }); });
  // one team: a developer and an operations worker
  const SY = 266, SH = 190;
  b += scenePanel(16, SY, 588, SH, 40);
  const fl = SY + SH - 40;
  b += who(96, SY + 30, 0.5, { shirt: '#3f8a5a', top: 'polo', hairStyle: 'short', skin: '#d9a77f' }) + counter(30, SY + 102, 220, fl - SY - 102, { panels: 2, f: '#9fb0c4', top: '#dfe5ec' });
  b += laptop(124, SY + 58, 84, (x, y, w) => R(x, y, w, 46, { f: '#1e2633' }) + [['#7fd1a0', 30], ['#7fb4f0', 46], ['#f2c14e', 22], ['#7fd1a0', 38]].map(([c, l], k) => L(x + 5 + (k % 2) * 6, y + 7 + k * 9, x + 5 + (k % 2) * 6 + l, y + 7 + k * 9, c, 2.2)).join(''));
  b += T(140, fl + 26, 'Developer', { size: 12.5, w: 800, c: GREENI, a: 'middle' });
  b += who(372, SY + 30, 0.5, { shirt: '#3f6fa8', top: 'collar', hairStyle: 'long' }) + counter(320, SY + 102, 200, fl - SY - 102, { panels: 2, f: '#9fb0c4', top: '#dfe5ec' });
  b += monitor(404, SY + 30, 100, 64, (x, y, w, h) => R(x, y, w, 10, { f: '#2f4f7d' }) + T(x + 4, y + 8, 'Monitoring', { size: 7, w: 800, c: '#fff' }) + T(x + 4, y + 21, 'Errors', { size: 7, w: 600, c: MUTED }) + P(`M${x + 6} ${y + h - 8} L${x + 24} ${y + h - 10} L${x + 42} ${y + h - 9} L${x + 56} ${y + h - 30} L${x + 66} ${y + h - 12} L${x + 88} ${y + h - 10}`, 'none', RED, 1.8) + badge(x + w - 42, y + 13, '12:00', RED), { noStand: true }) + R(450, SY + 94, 8, 8, { f: '#3a4456' });
  b += rack(536, SY + 22, 52, fl - SY - 22, 4) + T(430, fl + 26, 'Operations worker', { size: 12.5, w: 800, c: BLUE, a: 'middle' });
  b += ARR(258, SY + 70, 230, SY + 70, SOFT, 2) + ARR(282, SY + 70, 310, SY + 70, SOFT, 2) + T(270, SY + 58, 'one team', { size: 12, w: 700, c: SOFT, a: 'middle' });
  b += strip(16, 466, 588, ['At 12 noon, the monitoring tool finds errors in the canteen app.', 'A fix is coded, tested automatically, and released the same day.'], 'note');
  return wrap(W, H, 'A loop shaped like the number 8 lying on its side. The left half is development: plan, code, build, and test. The right half is operations: release, deploy, operate, and monitor. Arrows show the work going around and around. Below, a developer at a laptop and an operations worker at a monitoring screen and a server rack work as one team. The monitoring screen shows a jump in errors at 12:00. A note says that at 12 noon the monitoring tool finds errors in the canteen app, and a fix is coded, tested automatically, and released the same day.', b);
}

/* definition pictures for Lesson 2 Parts 2-3 (200 x 150), detailed */
const DEFD3 = {
  sdlc: () => {
    let b = R(4, 8, 192, 138, { r: 10, f: '#eef3f9' });
    const cx = 100, cy = 78;
    for (let k = 0; k < 6; k++) { const a = -90 + k * 60, [x1, y1] = ellP(cx, cy, 52, 52, a + 14), [x2, y2] = ellP(cx, cy, 52, 52, a + 46); const arc = []; for (let d = a + 14; d <= a + 46; d += 4) arc.push(ellP(cx, cy, 52, 52, d)); b += P(poly(arc), 'none', k === 5 ? ORANGE : BLUE2, 2.2) + ARR(...arc[arc.length - 2], ...arc[arc.length - 1], k === 5 ? ORANGE : BLUE2, 2.2); }
    for (let k = 0; k < 6; k++) { const [x, y] = ellP(cx, cy, 52, 52, -90 + k * 60); b += C(x, y, 11, k === 5 ? ORANGE : BLUE) + T(x, y + 4.5, String(k + 1), { size: 12, w: 800, c: '#fff', a: 'middle' }); }
    b += appPhone(84, 50, 32, 56, 3, ORANGE);
    return [b, 'Six numbered stages go around a phone app in a circle, and an orange arrow leads from stage 6 back to stage 1. The work goes around and around.'];
  },
  conv: () => {
    let b = R(4, 112, 192, 34, { r: 10, f: '#e4e8ee' }) + R(4, 8, 192, 108, { r: 10, f: '#eef3f9' });
    b += R(14, 40, 70, 54, { r: 4, f: '#d5d9df', s: INK, sw: 1.5 }) + R(20, 46, 58, 38, { r: 2, f: '#eef0f3' }) + T(49, 60, 'OLD', { size: 9, w: 800, c: MUTED, a: 'middle' }) + L(30, 66, 68, 80, RED, 2.4) + L(68, 66, 30, 80, RED, 2.4) + R(38, 94, 22, 10, { r: 2, f: '#b9c2cf', s: INK, sw: 1.2 }) + R(28, 104, 42, 6, { r: 2, f: '#aab3c0', s: INK, sw: 1.1 });
    b += ARR(90, 70, 112, 70, BLUE, 3);
    b += laptop(124, 52, 60, (x, y, w) => R(x, y, w, 7, { f: BLUE }) + T(x + 3, y + 5.6, 'NEW', { size: 5.5, w: 800, c: '#fff' }) + L(x + 3, y + 13, x + w - 8, y + 13, '#a9c1e4', 2) + L(x + 3, y + 19, x + w - 14, y + 19, '#a9c1e4', 2) + L(x + 3, y + 25, x + w - 10, y + 25, '#a9c1e4', 2)) + checkMark(180, 46, 9);
    return [b, 'An old gray computer with a red X on its screen, an arrow, and a new laptop with a check mark. The work moves from the old system to the new one.'];
  },
  waterfall: () => {
    let b = R(4, 8, 192, 138, { r: 10, f: '#eef3f9' });
    ['Analysis', 'Design', 'Build', 'Test'].forEach((t, k) => { const x = 12 + k * 38, y = 18 + k * 28; b += R(x, y, 56, 22, { r: 5, f: k === 3 ? GREENW : BLUEW, s: k === 3 ? GREEN : BLUE2, sw: 1.3 }) + T(x + 28, y + 15, t, { size: 9.5, w: 700, c: k === 3 ? GREENI : BLUE, a: 'middle' }); if (k < 3) b += P(`M${x + 56} ${y + 11} Q${x + 66} ${y + 11} ${x + 66} ${y + 22}`, 'none', BLUE2, 1.8) + ARR(x + 66, y + 22, x + 66, y + 28, BLUE2, 1.8); });
    return [b, 'Four boxes like steps going down from left to right, analysis, design, build, and test, with arrows flowing down from each step to the next, like water.'];
  },
  proto: () => {
    let b = R(4, 112, 192, 34, { r: 10, f: '#e4e8ee' }) + R(4, 8, 192, 108, { r: 10, f: '#fbefe6' });
    b += `<g transform="rotate(-5 74 70)">` + R(36, 16, 76, 112, { r: 3, f: '#fff', s: INK, sw: 1.3 }) + R(48, 24, 52, 94, { r: 8, f: 'none', s: '#55607a', sw: 1.4 }) + R(54, 34, 40, 8, { r: 1, f: 'none', s: '#55607a', sw: 1.1 }) + R(54, 48, 40, 26, { r: 1, f: 'none', s: '#55607a', sw: 1.1 }) + L(54, 48, 94, 74, '#9aa6b8', 1) + L(94, 48, 54, 74, '#9aa6b8', 1) + R(54, 82, 40, 6, { r: 1, f: 'none', s: '#55607a', sw: 1 }) + R(58, 98, 32, 12, { r: 6, f: 'none', s: '#55607a', sw: 1.2 }) + '</g>';
    b += stickyN(122, 22, 62, 48, '', '#fbe7a1') + L(130, 36, 172, 36, '#b98d2a', 1.6) + L(130, 46, 166, 46, '#b98d2a', 1.6) + L(130, 56, 170, 56, '#b98d2a', 1.6);
    b += `<g transform="rotate(32 150 100)">` + R(118, 96, 60, 9, { r: 2, f: AMBER, s: INK, sw: 1.2 }) + R(118, 96, 9, 9, { r: 1, f: '#e8a0a0', s: INK, sw: 1 }) + P('M178 96 L188 100.5 L178 105 Z', '#f4e1c1', INK, 1.1) + '</g>';
    return [b, 'A phone screen drawn by hand on paper, a yellow sticky note with comments, and a pencil. It is a simple early model of an app.'];
  },
  agile: () => {
    let b = R(4, 112, 192, 34, { r: 10, f: '#e4e8ee' }) + R(4, 8, 192, 108, { r: 10, f: '#eef5f0' });
    [0, 1, 2].forEach((k) => { const x = 40 + k * 60; const arc = []; for (let d = -60; d <= 230; d += 6) arc.push(ellP(x, 32, 17, 14, d)); b += P(poly(arc), 'none', GREEN, 2.2) + ARR(...arc[arc.length - 2], ...arc[arc.length - 1], GREEN, 2.2) + T(x, 36, String(k + 1), { size: 11, w: 800, c: GREENI, a: 'middle' }); b += appPhone(x - 15, 58, 30, 56, k + 1, GREEN); });
    return [b, 'Three small loop arrows numbered 1, 2, and 3, each above a phone. Each phone shows a little more of the app than the one before.'];
  },
  devops: () => {
    let b = R(4, 8, 192, 138, { r: 10, f: '#eef3f9' });
    const pt = (t) => { const s = Math.sin(t), c = Math.cos(t), d = 1 + s * s; return [100 + (78 * c) / d, 52 + ((78 * s * c) / d) * 1.2]; };
    const pts = []; for (let k = 0; k <= 80; k++) pts.push(pt((k / 80) * 2 * Math.PI));
    b += P(poly(pts.slice(20, 61)), 'none', GREEN, 4) + P(poly(pts.slice(60, 81)), 'none', BLUE2, 4) + P(poly(pts.slice(0, 21)), 'none', BLUE2, 4);
    [[30, GREEN], [70, BLUE2]].forEach(([k, c]) => { b += ARR(...pts[k], ...pts[k + 2], c, 3); });
    b += laptop(22, 100, 44, (x, y, w) => R(x, y, w, 21, { f: '#1e2633' }) + L(x + 3, y + 5, x + 20, y + 5, '#7fd1a0', 1.8) + L(x + 6, y + 10, x + 28, y + 10, '#7fb4f0', 1.8)) + T(76, 124, 'Dev', { size: 11, w: 800, c: GREENI });
    b += rack(154, 94, 30, 46, 3) + T(144, 124, 'Ops', { size: 11, w: 800, c: BLUE, a: 'end' });
    return [b, 'A loop shaped like the number 8 lying on its side, green on the development side and blue on the operations side. A developer laptop sits below the green side, and a server rack below the blue side.'];
  },
};
Object.assign(DEFD, DEFD3);
export const DET_KINDS = Object.keys(DEFD);

/* ================= LESSON 2, Part 1 (chat 81): version control, DARK MODE (her request: less amateur) ================= */
/** A made-up code-hosting site in dark mode with the commit history of the canteen app (780 x ~650; shown full column width via figure class fig-wide). */
export function versionControlPic() {
  const X = 12, Y = 8, W = 756, H = 506;
  const BG = '#16191f', BG2 = '#1c2027', BG3 = '#232830', BD = '#30363f', TX = '#e6e9ee', TM = '#9aa3af', TL = '#6e7783';
  const BL = '#6cb0ff', AMB = '#f0b429', GR = '#3fb950', GRB = '#12301c', RD = '#f85149', RDB = '#3a1a1d';
  const mono = (x, y, s, c = TX, size = 11, w = 500, a = 'start') => T(x, y, s, { size, w, c, a, mono: true });
  const byline = (x, y, who, rest) => `<text x="${x}" y="${y}" font-family="${FONT}" font-size="10.5" xml:space="preserve"><tspan font-weight="700" fill="#c3cad3">${who}</tspan><tspan font-weight="500" fill="${TM}"> ${rest}</tspan></text>`;
  const mark = (x, y, n) => C(x, y, 9.5, AMB, '#ffffff', 2) + T(x, y + 4, String(n), { size: 11, w: 800, c: '#1a1d22', a: 'middle' });
  let g = shadow(X, Y, W, H, 12) + R(X, Y, W, H, { r: 12, f: BG, s: '#0b0d10', sw: 1.2 });
  const body = (() => {
    let b = '';
    // title bar + address bar
    b += R(X, Y, W, 40, { f: BG3 }) + L(X, Y + 40, X + W, Y + 40, '#0f1216', 1);
    b += [0, 1, 2].map((k) => C(X + 20 + k * 14, Y + 20, 4.5, ['#ec6a5e', '#f4bf4f', '#61c554'][k])).join('');
    b += R(X + 70, Y + 9, W - 86, 22, { r: 11, f: BG, s: BD, sw: 1 });
    b += P(`M${X + 84} ${Y + 20} l0 -2.5 a3 3 0 0 1 6 0 l0 2.5`, 'none', TM, 1.2) + R(X + 82.5, Y + 19, 9, 6.5, { r: 1.5, f: TM });
    b += T(X + 98, Y + 24.5, 'code.univ.edu.ph/it-dept/canteen-preorder', { size: 11, w: 500, c: TM });
    // repository header
    const hy = Y + 40;
    b += R(X, hy, W, 78, { f: BG2 }) + L(X, hy + 78, X + W, hy + 78, BD, 1);
    b += R(X + 18, hy + 13, 13, 16, { r: 2, f: 'none', s: TM, sw: 1.3 }) + L(X + 21, hy + 13, X + 21, hy + 29, TM, 1.3);
    b += T(X + 40, hy + 26, 'it-dept', { size: 13, w: 500, c: BL }) + T(X + 88, hy + 26, '/', { size: 13, w: 500, c: TL }) + T(X + 99, hy + 26, 'canteen-preorder', { size: 13, w: 800, c: BL });
    b += R(X + 224, hy + 13, 52, 18, { r: 9, f: 'none', s: BD, sw: 1 }) + T(X + 250, hy + 25.5, 'Private', { size: 9.5, w: 600, c: TM, a: 'middle' });
    const tabs = [['Code', 0, null], ['Issues', 1, '3'], ['Pull requests', 2, '1'], ['Commits', 3, null]];
    let tx = X + 18;
    tabs.forEach(([t, k, n]) => {
      const on = k === 3, cw = t.length * 6.25, tw = cw + (n ? 24 : 0);
      b += T(tx, hy + 60, t, { size: 11.5, w: on ? 700 : 500, c: on ? TX : TM });
      if (n) b += R(tx + cw + 6, hy + 49, 17, 15, { r: 7.5, f: BG3 }) + T(tx + cw + 14.5, hy + 60, n, { size: 9.5, w: 700, c: TM, a: 'middle' });
      if (on) b += R(tx - 6, hy + 74, tw + 12, 3, { r: 1.5, f: '#f0883e' });
      tx += tw + 28;
    });
    // toolbar
    const ty = hy + 78;
    b += R(X + 18, ty + 9, 86, 22, { r: 6, f: BG3, s: BD, sw: 1 });
    b += C(X + 30, ty + 15, 2.2, 'none', TM, 1.2) + C(X + 30, ty + 25, 2.2, 'none', TM, 1.2) + C(X + 38, ty + 17, 2.2, 'none', TM, 1.2) + L(X + 30, ty + 17.2, X + 30, ty + 22.8, TM, 1.2) + P(`M${X + 38} ${ty + 19.2} Q${X + 38} ${ty + 23} ${X + 31.6} ${ty + 24}`, 'none', TM, 1.2);
    b += T(X + 46, ty + 24, 'main', { size: 11, w: 700, c: TX }) + P(`M${X + 88} ${ty + 18} l3.5 3.5 l3.5 -3.5`, 'none', TM, 1.3);
    b += T(X + W - 18, ty + 24, '128 commits', { size: 11, w: 600, c: TM, a: 'end' });
    b += L(X, ty + 40, X + W, ty + 40, BD, 1);
    // LEFT: commit list, grouped by date
    const top = ty + 40, LW = 372;
    b += L(X + LW, top, X + LW, Y + H, BD, 1);
    const people = { 'joy-reyes': '#c7743c', 'mia-santos': '#7b68c8', 'ben-cruz': '#3d8a5a' };
    const groups = [
      ['Commits on Dec 2, 2026', [['Add e-wallet payment', 'joy-reyes', '10:42 AM', 'a3f9c21', false, true]]],
      ['Commits on Dec 1, 2026', [['Show sold-out meals', 'mia-santos', '4:15 PM', '7b2e0d4', true], ['Fix pickup time on receipt', 'ben-cruz', '9:30 AM', '1c88a5f', true]]],
      ['Commits on Nov 28, 2026', [['Add the order screen', 'mia-santos', '2:05 PM', '9e41b37', true]]],
    ];
    let yy = top;
    groups.forEach(([hd, rows]) => {
      b += C(X + 22, yy + 17, 3.5, 'none', TL, 1.4) + T(X + 32, yy + 21, hd, { size: 10.5, w: 600, c: TM });
      yy += 32;
      rows.forEach(([msg, who, at, id, ok, sel]) => {
        if (sel) b += R(X + 1, yy, LW - 1, 60, { f: '#1d2a3a' }) + R(X + 1, yy, 3, 60, { f: '#4493f8' });
        b += T(X + 20, yy + 25, msg, { size: 12.5, w: 700, c: TX });
        b += C(X + 27, yy + 43, 7, people[who]) + T(X + 27, yy + 46.2, who[0].toUpperCase(), { size: 8.5, w: 800, c: '#fff', a: 'middle' });
        b += byline(X + 40, yy + 47, who, 'committed ' + at);
        b += R(X + LW - 80, yy + 12, 60, 19, { r: 5, f: BG3, s: BD, sw: 1 }) + mono(X + LW - 50, yy + 25.5, id, TM, 10, 500, 'middle');
        b += ok ? P(`M${X + LW - 41} ${yy + 43} l3.5 3.5 l7 -7`, 'none', GR, 2) : (L(X + LW - 40, yy + 39, X + LW - 33, yy + 46, RD, 2) + L(X + LW - 33, yy + 39, X + LW - 40, yy + 46, RD, 2));
        yy += 60;
        b += L(X + 1, yy, X + LW - 1, yy, '#262b33', 1);
      });
    });
    // RIGHT: the selected commit
    const rx = X + LW + 24, rw = W - LW - 48;
    let ry = top + 28;
    b += T(rx, ry, 'Add e-wallet payment', { size: 14, w: 800, c: TX });
    b += C(rx + 7, ry + 17, 7, people['joy-reyes']) + T(rx + 7, ry + 20.2, 'J', { size: 8.5, w: 800, c: '#fff', a: 'middle' }) + byline(rx + 20, ry + 21, 'joy-reyes', 'committed today at 10:42 AM');
    b += T(rx, ry + 42, '1 file changed', { size: 10.5, w: 600, c: TM }) + T(rx + 86, ry + 42, '+1', { size: 10.5, w: 800, c: GR }) + T(rx + 104, ry + 42, '−1', { size: 10.5, w: 800, c: RD });
    // diff box
    const dy = ry + 60, dh = 150;
    b += R(rx, dy, rw, dh, { r: 7, f: BG, s: BD, sw: 1 });
    b += clip('vcd', rx, dy, rw, dh, 7,
      R(rx, dy, rw, 28, { f: BG2 }) + L(rx, dy + 28, rx + rw, dy + 28, BD, 1) +
      mono(rx + 12, dy + 18.5, 'order-page.js', TX, 11, 600) + T(rx + rw - 30, dy + 18.5, '+1', { size: 10, w: 800, c: GR, a: 'end' }) + T(rx + rw - 12, dy + 18.5, '−1', { size: 10, w: 800, c: RD, a: 'end' }) +
      R(rx, dy + 28, rw, 22, { f: '#172235' }) + mono(rx + 12, dy + 43, '@@ -12,4 +12,4 @@', '#79a6d6', 10) +
      [
        ['12', '12', ' ', [['total', TX], [' = ', '#ff7b72'], ['price', TX], [' * ', '#ff7b72'], ['quantity', TX]], null],
        ['13', '', '−', [['pay', '#d2a8ff'], ['(total, ', TX], ['"cash"', '#a5d6ff'], [')', TX]], 'del'],
        ['', '13', '+', [['pay', '#d2a8ff'], ['(total, wallet)', TX]], 'add'],
        ['14', '14', ' ', [['showReceipt', '#d2a8ff'], ['(total)', TX]], null],
      ].map(([o, n, sg, toks, kind], k) => {
        const ly = dy + 50 + k * 25;
        let s = kind ? R(rx, ly, rw, 25, { f: kind === 'del' ? RDB : GRB }) : '';
        s += mono(rx + 22, ly + 17, o, TL, 10.5, 500, 'end') + mono(rx + 48, ly + 17, n, TL, 10.5, 500, 'end');
        s += mono(rx + 60, ly + 17, sg, kind === 'del' ? RD : kind === 'add' ? GR : TL, 11, 700);
        let cx = rx + 76;
        toks.forEach(([t, c]) => { s += `<text x="${cx}" y="${ly + 17}" font-family="IBM Plex Mono, Menlo, monospace" font-size="11" font-weight="500" fill="${c}" xml:space="preserve">${esc(t)}</text>`; cx += t.length * 6.6; });
        return s;
      }).join(''));
    // failed check + revert
    const cy = dy + dh + 18;
    b += R(rx, cy, rw, 82, { r: 7, f: RDB, s: '#6e2a2c', sw: 1 });
    b += C(rx + 16, cy + 17, 6.5, 'none', RD, 1.6) + L(rx + 13.5, cy + 14.5, rx + 18.5, cy + 19.5, RD, 1.5) + L(rx + 18.5, cy + 14.5, rx + 13.5, cy + 19.5, RD, 1.5);
    b += T(rx + 30, cy + 21, '1 check failed', { size: 11, w: 700, c: '#ffa198' });
    b += T(rx + 30, cy + 37, 'Tests failed. Orders cannot be paid.', { size: 10.5, w: 500, c: '#d5d9de' });
    b += R(rx + 30, cy + 50, 146, 24, { r: 6, f: BG3, s: '#4a525d', sw: 1 });
    b += P(`M${rx + 47} ${cy + 58} l-4 3.5 l4 3.5 M${rx + 43} ${cy + 61.5} l7 0 q4 0 4 4 l0 1`, 'none', TX, 1.4);
    b += T(rx + 60, cy + 66, 'Revert this commit', { size: 11, w: 700, c: TX });
    return b;
  })();
  g += clip('vcwin', X, Y, W, H, 12, body) + R(X, Y, W, H, { r: 12, f: 'none', s: '#0b0d10', sw: 1.2 });
  // markers at the edges (they do not cover the screen)
  const top = Y + 158;
  g += mark(X, top + 32 + 30, 1);                  // the selected commit row
  g += mark(X + 226, top + 32 + 43, 2);           // who + when
  g += mark(X + W - 24, top + 28 + 60 + 87, 3);    // the diff
  g += mark(X + 372 + 24, top + 28 + 60 + 150 + 18 + 62, 4); // revert
  // legend
  const ly = Y + H + 32;
  const leg = [
    'Each row is a commit, which is one saved change to the code with a short note.',
    'The system records who made each change, and when.',
    'Red lines show the code that was removed. Green lines show the new code.',
    'The newest commit broke the app, so the team can revert (undo) it.',
  ];
  leg.forEach((t, k) => { const y2 = ly + k * 30; g += mark(X + 12, y2 - 4, k + 1) + T(X + 30, y2, t, { size: 13, w: 500, c: INK }); });
  const ALT = 'A made-up code-hosting website in dark mode, showing the commit history of the canteen pre-order app on the main branch. Commits are grouped by date: Add e-wallet payment by joy-reyes on Dec 2 (its check failed); Show sold-out meals by mia-santos and Fix pickup time on receipt by ben-cruz on Dec 1; Add the order screen by mia-santos on Nov 28. The selected commit shows one changed file, order-page.js, with the line pay(total, "cash") removed in red and pay(total, wallet) added in green. A red box says 1 check failed because orders cannot be paid, with a Revert this commit button.';
  return wrap(780, ly + 3 * 30 + 16, ALT, g);
}

// chat 84: shared drawing helpers for the Databases lessons (it110-db-pics.js imports these)
export const KIT = { INK, SOFT, MUTED, LINE, WASH, BLUE, BLUE2, BLUEW, ORANGE, ORANGEW, ORANGEI, GREEN, GREENW, GREENI, RED, REDW, AMBER, AMBERW, WOOD, WOOD2, WOODT, FONT, STUDENTS, MANAGER, esc, T, R, L, C, E, P, G, clip, wrap, ARR, pill, pillW, lead, strip, head, shadeOf, person, who, stander, counter, wallClock, form, folderStack, cabinet, monitor, keyboard, mouse, laptop, phone, rack, dataCard, cloud, card, shadow, appWin, browser, btn, badge, bar, checkMark, smallTag, zoomLines, speech, docCard, tabletD, scenePanel, tray, clipboard };
