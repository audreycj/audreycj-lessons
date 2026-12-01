// Maps lesson pictures (chat 68). Same clean, realistic style as sets-pics.js (flat colors, 1.6 ink outlines,
// no gradients). Self-contained (no imports) so it renders in the cloud with node + rsvg-convert.
const TEAL = '#0e6b63', ORANGE = '#e8662e', INK = '#1b2a2e', SOFT = '#55605f', RED = '#b23a33', BLUE = '#2f6fa8', GREEN = '#3f8a4f';
const SKY = '#cfe3f3', BUT = '#f8dc95', TW = '#d7ece9', OW = '#fbdccc', W = '#ffffff', PAPER = '#fbf9f4', LINE = '#dfe3e1';
const OD = '#b4461a', TD = '#0b544e', WOOD = '#c48a52', WOODD = '#8d5a30';
const F = "font-family='Nunito, sans-serif'";
const M = "font-family='JetBrains Mono, Menlo, monospace'";
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const t = (x, y, s, q = {}) => `<text x="${x}" y="${y}" text-anchor="${q.a || 'middle'}" ${q.mono ? M : F} font-size="${q.size || 12}" font-weight="${q.w || 700}" fill="${q.c || INK}"${q.halo ? ` stroke="${W}" stroke-width="4" paint-order="stroke" stroke-linejoin="round"` : ''}>${esc(s)}</text>`;
const tl = (x, y, s, q = {}) => t(x, y, s, { ...q, a: 'start' });
const r1 = (s) => s.replace(/(\d+\.\d)\d+/g, '$1');
const marker = (id, c, sz = 12) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="${sz}" markerHeight="${sz}" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="${c}"/></marker>`;
const card = (x0, y0, w, h, title, c, q = {}) => `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="14" fill="${q.fill || W}" stroke="${q.stroke || LINE}" stroke-width="1.5"/><path d="M${x0} ${y0 + 14} A14 14 0 0 1 ${x0 + 14} ${y0} H${x0 + w - 14} A14 14 0 0 1 ${x0 + w} ${y0 + 14} V${y0 + 8} H${x0} Z" fill="${c}"/>` + (title ? tl(x0 + 16, y0 + 34, title, { size: 14.5, w: 800, c }) : '');
const frame = (VW, VH, bg = PAPER) => `<rect x="1" y="1" width="${VW - 2}" height="${VH - 2}" rx="14" fill="${bg}" stroke="#e4e0d6" stroke-width="1.5"/>`;
const svgOpen = (VW, VH, label, defs = '', cls = '') => `<svg class="objbox gi-pic${cls ? ' ' + cls : ''}" viewBox="0 0 ${VW} ${VH}" role="img" aria-label="${esc(label)}"><defs>${defs}</defs>`;
const chip = (x, y, s, q = {}) => { const w = q.w || Math.max(40, s.length * 8.2 + 20), h = q.h || 28;
  return `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="7" fill="${q.fill || W}" stroke="${q.stroke || INK}" stroke-width="${q.sw || 1.5}"/>` + t(x, y + (q.size || 13.5) * 0.36, s, { size: q.size || 13.5, w: 800, c: q.c || INK, mono: q.mono }); };
const arrowL = (x1, y1, x2, y2, id, c = SOFT, sw = 2.2) => `<path d="M${x1} ${y1} L${x2} ${y2}" fill="none" stroke="${c}" stroke-width="${sw}" marker-end="url(#${id})"/>`;
const n = (x) => x.toLocaleString('en-US');

function arm(sh, el, hd, skin, sleeve) {
  const o = `stroke-linecap="round" stroke-linejoin="round" fill="none"`;
  const sx = sh[0] + (el[0] - sh[0]) * 0.55, sy = sh[1] + (el[1] - sh[1]) * 0.55;
  return `<path d="M${sh[0]} ${sh[1]} L${el[0]} ${el[1]} L${hd[0]} ${hd[1]}" stroke="${INK}" stroke-width="14.5" ${o}/><path d="M${sh[0]} ${sh[1]} L${el[0]} ${el[1]} L${hd[0]} ${hd[1]}" stroke="${skin}" stroke-width="11.5" ${o}/>`
    + `<path d="M${sh[0]} ${sh[1]} L${sx} ${sy}" stroke="${INK}" stroke-width="19" ${o}/><path d="M${sh[0]} ${sh[1]} L${sx} ${sy}" stroke="${sleeve}" stroke-width="16" ${o}/>`;
}
const hand = (x, y, skin) => `<ellipse cx="${x}" cy="${y}" rx="7.5" ry="6.5" fill="${skin}" stroke="${INK}" stroke-width="1.5"/>`;
function face(x, hc, q) {
  let s = `<circle cx="${x - 22}" cy="${hc + 3}" r="5.5" fill="${q.skin}" stroke="${INK}" stroke-width="1.4"/><circle cx="${x + 22}" cy="${hc + 3}" r="5.5" fill="${q.skin}" stroke="${INK}" stroke-width="1.4"/>`;
  s += `<ellipse cx="${x}" cy="${hc}" rx="22" ry="24" fill="${q.skin}" stroke="${INK}" stroke-width="1.6"/>`;
  for (const d of [-8.5, 8.5]) s += `<ellipse cx="${x + d}" cy="${hc + 2}" rx="3.6" ry="4.3" fill="${W}" stroke="${INK}" stroke-width="1"/><circle cx="${x + d + (q.look || 0)}" cy="${hc + 2.6}" r="2.5" fill="#3a2418"/>`;
  s += `<path d="M${x - 12} ${hc - 6} q3.5 -2.5 7 -0.5 M${x + 5} ${hc - 6.5} q3.5 -2 7 0.5" fill="none" stroke="#3a2418" stroke-width="1.8" stroke-linecap="round"/>`;
  s += `<path d="M${x - 0.5} ${hc + 5} q-2.5 4 0.5 5.5" fill="none" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"/><path d="M${x - 6} ${hc + 13} q6 5 12 0" fill="none" stroke="#8a3b2e" stroke-width="1.7" stroke-linecap="round"/>`;
  return s;
}
/* upper body only (behind a counter or window) */
function bust(q) {
  const x = q.x, top = q.top, hc = top + 27, S = top + 64;
  let s = '';
  if (q.hair === 'bun') s += `<circle cx="${x}" cy="${hc - 30}" r="12" fill="${q.hairC}" stroke="${INK}" stroke-width="1.4"/>`;
  s += `<path d="M${x - 40} ${S + 120} L${x - 36} ${S + 16} Q${x - 34} ${S} ${x - 18} ${S} H${x + 18} Q${x + 34} ${S} ${x + 36} ${S + 16} L${x + 40} ${S + 120} Z" fill="${q.shirt}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
  s += `<rect x="${x - 7}" y="${top + 46}" width="14" height="${S - top - 44}" fill="${q.skin}" stroke="${INK}" stroke-width="1.3"/>`;
  if (q.apron) s += `<path d="M${x - 22} ${S + 30} H${x + 22} V${S + 120} H${x - 22} Z" fill="${q.apron}" stroke="${INK}" stroke-width="1.3"/><path d="M${x - 16} ${S + 4} L${x - 20} ${S + 30} M${x + 16} ${S + 4} L${x + 20} ${S + 30}" stroke="${INK}" stroke-width="1.6"/>`;
  s += face(x, hc, q);
  const hairPath = q.hair === 'short'
    ? `M${x - 23} ${hc - 2} Q${x - 25} ${hc - 30} ${x} ${hc - 29} Q${x + 25} ${hc - 30} ${x + 23} ${hc - 2} Q${x + 20} ${hc - 14} ${x + 8} ${hc - 15} Q${x - 6} ${hc - 18} ${x - 23} ${hc - 2} Z`
    : `M${x - 23} ${hc + 2} Q${x - 26} ${hc - 30} ${x} ${hc - 28} Q${x + 26} ${hc - 30} ${x + 23} ${hc + 2} Q${x + 18} ${hc - 12} ${x + 6} ${hc - 14} Q${x - 4} ${hc - 6} ${x - 16} ${hc - 10} Q${x - 20} ${hc - 6} ${x - 23} ${hc + 2} Z`;
  s += `<path d="${hairPath}" fill="${q.hairC}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>`;
  return s;
}
function phone(x, y, w, h, title, body) {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="#2a3336" stroke="${INK}" stroke-width="1.6"/><rect x="${x + 9}" y="${y + 14}" width="${w - 18}" height="${h - 28}" rx="12" fill="${W}"/>`;
  s += `<rect x="${x + w / 2 - 22}" y="${y + 5}" width="44" height="5" rx="2.5" fill="#55605f"/>`;
  s += `<path d="M${x + 9} ${y + 26} A12 12 0 0 1 ${x + 21} ${y + 14} H${x + w - 21} A12 12 0 0 1 ${x + w - 9} ${y + 26} V${y + 52} H${x + 9} Z" fill="${TEAL}"/>` + t(x + w / 2, y + 39, title, { size: 13, w: 800, c: W });
  return s + body;
}
/* an envelope (front, flap lines) */
function envelope(x, y, w, h, name, q = {}) {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${q.fill || W}" stroke="${INK}" stroke-width="1.4"/>`;
  s += `<path d="M${x} ${y + 1} L${x + w / 2} ${y + h * 0.42} L${x + w} ${y + 1}" fill="none" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/>`;
  s += `<rect x="${x + w - 15}" y="${y + 5}" width="10" height="12" fill="${q.stamp || OW}" stroke="${INK}" stroke-width="0.9"/>`;
  if (name) s += t(x + w / 2, y + h - 9, name, { size: q.size || 12, w: 800, c: '#23396b' });
  return s;
}
/* wooden pigeonhole cabinet, 4 x 4 slots numbered 0-15; fill(i, x, y, w, h) adds slot contents */
function cabinet(X, Y, SW, SH, hot, fill) {
  let s = `<rect x="${X - 12}" y="${Y - 12}" width="${SW * 4 + 24}" height="${SH * 4 + 24}" rx="6" fill="${WOOD}" stroke="${INK}" stroke-width="1.6"/>`;
  for (let i = 0; i < 16; i++) {
    const x = X + (i % 4) * SW, y = Y + Math.floor(i / 4) * SH, h = hot.includes(i);
    s += `<rect x="${x + 3}" y="${y + 3}" width="${SW - 6}" height="${SH - 6}" rx="2" fill="#5e3d22" stroke="${INK}" stroke-width="1.2"/>`;
    s += `<rect x="${x + 3}" y="${y + SH - 12}" width="${SW - 6}" height="9" fill="#7a5030"/>`;
    if (fill) s += fill(i, x + 3, y + 3, SW - 6, SH - 6);
    s += `<rect x="${x + SW / 2 - 13}" y="${y + SH - 2}" width="26" height="15" rx="3" fill="${h ? ORANGE : '#f4ead8'}" stroke="${INK}" stroke-width="1.1"/>` + t(x + SW / 2, y + SH + 9.5, String(i), { size: 11, w: 800, c: h ? W : INK });
  }
  return s;
}
/* wooden pigeonhole cabinet, 4 x 4 slots numbered 0-15; each slot = opening + a brass number plate under it */
function cabinet2(X, Y, SW, SH, hot, fill) {
  let s = `<rect x="${X - 12}" y="${Y - 12}" width="${SW * 4 + 24}" height="${SH * 4 + 16}" rx="6" fill="${WOOD}" stroke="${INK}" stroke-width="1.6"/>`;
  for (let i = 0; i < 16; i++) {
    const x = X + (i % 4) * SW, y = Y + Math.floor(i / 4) * SH, h = hot.includes(i), oh = SH - 26;
    s += `<rect x="${x + 4}" y="${y}" width="${SW - 8}" height="${oh}" rx="2" fill="#5e3d22" stroke="${INK}" stroke-width="1.2"/>`;
    s += `<rect x="${x + 4}" y="${y + oh - 8}" width="${SW - 8}" height="8" fill="#7a5030" stroke="${INK}" stroke-width="0.8"/>`;
    if (fill) s += fill(i, x + 4, y, SW - 8, oh - 8);
    s += `<rect x="${x + SW / 2 - 15}" y="${y + oh + 3}" width="30" height="17" rx="3" fill="${h ? ORANGE : '#f2d48a'}" stroke="${INK}" stroke-width="1.1"/>` + t(x + SW / 2, y + oh + 16, String(i), { size: 12.5, w: 800, c: h ? W : INK });
  }
  return s;
}

/** Part 1 story: the sari-sari store price board works like a map (item = key, price = value). */
export function priceBoard() {
  const VW = 640, VH = 420, SKIN = '#e0b48a';
  let s = svgOpen(VW, VH, 'A sari-sari store with a white square grill over its window. Snacks hang at the top and goods sit on shelves inside, and they can be seen through the squares. The owner stands behind a small opening in the grill, where goods and money are passed. Next to the window, a price list board hangs on the wall. It has two columns, Item (the key) and Price (the value). Coffee sachet has an old price of 10 pesos crossed out and a new price of 12 pesos written next to it. Pancit canton is 18 pesos. Egg is 9 pesos. Banana is also 9 pesos. Each item is written only once.');
  s += `<rect x="1" y="1" width="${VW - 2}" height="${VH - 2}" rx="14" fill="#cfe1c8" stroke="#e4e0d6" stroke-width="1.5"/>`;
  for (let y = 40; y < VH; y += 28) s += `<line x1="2" y1="${y}" x2="${VW - 2}" y2="${y}" stroke="#b9cfb1" stroke-width="1.2"/>`;
  // store sign
  s += `<rect x="34" y="22" width="300" height="40" rx="6" fill="${W}" stroke="${INK}" stroke-width="1.6"/>` + t(184, 49, 'Aling Rosa Store', { size: 18, w: 800, c: RED });
  // window: inside of the store, goods, owner; then a white square grill with a service hole; then the ledge
  const wx = 40, wy = 82, ww = 288, wh = 250, ox = 136, oy = 200, ow = 96, oh = 132;
  s += `<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="#4a5a56" stroke="${INK}" stroke-width="1.6"/>`;
  // hanging snack strips at the top
  const snack = [RED, BUT, ORANGE, '#5aa05a', SKY, '#e7a9b6'];
  for (let i = 0; i < 9; i++) { const x = wx + 12 + i * 31;
    s += `<line x1="${x + 10}" y1="${wy}" x2="${x + 10}" y2="${wy + 8}" stroke="${INK}" stroke-width="1"/>`;
    for (let j = 0; j < 3; j++) { const c = snack[(i + j * 2) % 6];
      s += `<rect x="${x}" y="${wy + 8 + j * 22}" width="20" height="20" rx="2" fill="${c}" stroke="${INK}" stroke-width="1"/><rect x="${x + 4}" y="${wy + 14 + j * 22}" width="12" height="6" rx="1" fill="${W}" opacity="0.85"/>`; } }
  // shelves with boxes and bottles (left and right of the owner)
  for (const sy of [196, 262, 322]) {
    s += `<rect x="${wx + 4}" y="${sy}" width="${ww - 8}" height="6" fill="${WOODD}" stroke="${INK}" stroke-width="1"/>`;
    for (let i = 0; i < 9; i++) { const bx = wx + 12 + i * 31; if (bx > 128 && bx < 232) continue;
      const c = [RED, BUT, SKY, ORANGE, TW, '#e7a9b6', '#5aa05a'][(i + sy) % 7];
      s += (i % 2) ? `<rect x="${bx}" y="${sy - 28}" width="22" height="28" rx="2" fill="${c}" stroke="${INK}" stroke-width="1"/><rect x="${bx + 3}" y="${sy - 20}" width="16" height="8" fill="${W}" opacity="0.85"/>`
        : `<rect x="${bx + 5}" y="${sy - 30}" width="12" height="30" rx="3" fill="${c}" stroke="${INK}" stroke-width="1"/><rect x="${bx + 8}" y="${sy - 36}" width="6" height="7" fill="${SOFT}" stroke="${INK}" stroke-width="0.8"/>`; } }
  // shadow over the goods, so they read as being inside the store (behind the grill)
  s += `<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="#1b2a2e" opacity="0.38"/>`;
  s += bust({ x: 184, top: 214, skin: SKIN, shirt: '#e7a9b6', apron: W, hair: 'bun', hairC: '#2b1d14' });
  // white square grill (bigger squares so the goods show), drawn around the service hole
  const cell = 36, grill = [];
  for (let x = wx + cell; x < wx + ww; x += cell) grill.push(`M${x} ${wy} V${oy}`, `M${x} ${oy + oh} V${wy + wh}`, ...(x < ox || x > ox + ow ? [`M${x} ${oy} V${oy + oh}`] : []));
  for (let y = wy + cell; y < wy + wh; y += cell) grill.push(`M${wx} ${y} H${ox}`, `M${ox + ow} ${y} H${wx + ww}`, ...(y < oy || y > oy + oh ? [`M${ox} ${y} H${ox + ow}`] : []));
  const gp = grill.join(' ');
  s += `<path d="${gp}" stroke="${INK}" stroke-width="4.2" fill="none"/><path d="${gp}" stroke="#f3f5f4" stroke-width="2.6" fill="none"/>`;
  const fr = `M${wx} ${wy + 4} H${wx + ww} M${ox - 4} ${wy} V${wy + wh} M${ox + ow + 4} ${wy} V${wy + wh} M${wx} ${oy - 4} H${wx + ww}`;
  s += `<path d="${fr}" stroke="${INK}" stroke-width="9" fill="none"/><path d="${fr}" stroke="#f3f5f4" stroke-width="6.5" fill="none"/>`;
  s += `<rect x="${ox - 4}" y="${oy - 4}" width="${ow + 8}" height="${oh + 8}" fill="none" stroke="${INK}" stroke-width="9"/><rect x="${ox - 4}" y="${oy - 4}" width="${ow + 8}" height="${oh + 8}" fill="none" stroke="#f3f5f4" stroke-width="6.5"/>`;
  s += `<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
  s += `<rect x="${wx - 12}" y="${wy + wh - 4}" width="${ww + 24}" height="20" rx="3" fill="#d9d6cf" stroke="${INK}" stroke-width="1.6"/>`;
  s += `<rect x="${wx - 4}" y="${wy + wh + 16}" width="${ww + 8}" height="${VH - wy - wh - 18}" fill="#c9c5bc" stroke="${INK}" stroke-width="1.4"/>`;
  // price board
  const bx = 360, by = 36, bw = 250, bh = 356;
  s += `<line x1="${bx + 60}" y1="${by - 18}" x2="${bx + bw / 2}" y2="${by - 30}" stroke="${INK}" stroke-width="1.4"/><line x1="${bx + bw - 60}" y1="${by - 18}" x2="${bx + bw / 2}" y2="${by - 30}" stroke="${INK}" stroke-width="1.4"/><circle cx="${bx + bw / 2}" cy="${by - 30}" r="4" fill="${SOFT}"/>`;
  s += `<rect x="${bx - 8}" y="${by - 20}" width="${bw + 16}" height="${bh + 28}" rx="8" fill="${WOODD}" stroke="${INK}" stroke-width="1.6"/>`;
  s += `<rect x="${bx}" y="${by - 12}" width="${bw}" height="${bh + 12}" rx="4" fill="${W}" stroke="${INK}" stroke-width="1.2"/>`;
  s += t(bx + bw / 2, by + 18, 'Price list', { size: 17, w: 800 });
  const c1 = bx + 16, c2 = bx + 150, hy = by + 36;
  s += `<rect x="${bx + 8}" y="${hy}" width="${c2 - bx - 14}" height="40" rx="6" fill="${TW}"/><rect x="${c2 - 2}" y="${hy}" width="${bx + bw - c2 - 6}" height="40" rx="6" fill="${OW}"/>`;
  s += tl(c1, hy + 17, 'Item', { size: 14, w: 800, c: TEAL }) + tl(c1, hy + 33, '(the key)', { size: 12.5, w: 700, c: TEAL });
  s += tl(c2 + 8, hy + 17, 'Price', { size: 14, w: 800, c: OD }) + tl(c2 + 8, hy + 33, '(the value)', { size: 12.5, w: 700, c: OD });
  const rows = [['Coffee sachet', null], ['Pancit canton', '₱18'], ['Egg', '₱9'], ['Banana', '₱9']];
  rows.forEach(([k, v], i) => { const y = hy + 86 + i * 58;
    s += `<line x1="${bx + 10}" y1="${y + 22}" x2="${bx + bw - 10}" y2="${y + 22}" stroke="${LINE}" stroke-width="1.4"/>`;
    s += tl(c1, y, k, { size: 15.5, w: 800 });
    if (v) s += tl(c2 + 10, y, v, { size: 16, w: 800 });
  });
  const cy = hy + 86;
  s += tl(c2 + 8, cy, '₱10', { size: 16, w: 700, c: '#8a9493' }) + `<line x1="${c2 + 4}" y1="${cy - 6}" x2="${c2 + 44}" y2="${cy - 6}" stroke="${RED}" stroke-width="2.4"/>`;
  s += tl(c2 + 54, cy, '₱12', { size: 16, w: 800, c: RED });
  s += t(bx + bw / 2, by + bh - 16, 'Each item is written once.', { size: 13, w: 800, c: SOFT });
  return r1(s + '</svg>');
}

/** Part 1 "Why we need maps": a printed list (check row by row) vs a grade-lookup app (type the key, get the value). */
export function listVsMap() {
  const VW = 640, VH = 430;
  let s = svgOpen(VW, VH, 'The question is where the grade of student 2025-0101 is. On the left is a printed class list with numbered rows. Each row has an index, a student ID, and a grade. A magnifying glass moves down from row 0 to row 2, checking the rows one by one, and finds 2025-0101 with grade 89 in row 2. On the right is a phone app called Grade lookup. The student ID 2025-0101 is typed in the search box, and the app shows grade 89 right away.', marker('lvmA', ORANGE, 13)) + frame(VW, VH);
  s += t(VW / 2, 34, 'Where is the grade of student 2025-0101?', { size: 16, w: 800 });
  // left: printed list on a clipboard
  const px = 40, py = 66, pw = 260, ph = 300;
  s += `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="10" fill="${WOOD}" stroke="${INK}" stroke-width="1.6"/><rect x="${px + 12}" y="${py + 22}" width="${pw - 24}" height="${ph - 34}" fill="${W}" stroke="${INK}" stroke-width="1.2"/>`;
  s += `<rect x="${px + pw / 2 - 34}" y="${py - 6}" width="68" height="22" rx="5" fill="#9aa5a4" stroke="${INK}" stroke-width="1.4"/>`;
  s += t(px + pw / 2, py + 48, 'IT 2C grades', { size: 14.5, w: 800 });
  s += tl(px + 26, py + 74, 'Index', { size: 12, w: 800, c: SOFT }) + tl(px + 82, py + 74, 'Student ID', { size: 12, w: 800, c: SOFT }) + tl(px + 192, py + 74, 'Grade', { size: 12, w: 800, c: SOFT });
  const ids = [['2025-0012', '89'], ['2025-0047', '92'], ['2025-0101', '89'], ['2025-0150', '85']];
  ids.forEach(([id, g], i) => { const y = py + 106 + i * 40, hit = i === 2;
    if (hit) s += `<rect x="${px + 18}" y="${y - 22}" width="${pw - 36}" height="32" rx="5" fill="${OW}"/>`;
    s += `<line x1="${px + 20}" y1="${y + 10}" x2="${px + pw - 20}" y2="${y + 10}" stroke="${LINE}" stroke-width="1.2"/>`;
    s += tl(px + 34, y, '[' + i + ']', { size: 13.5, w: 700, c: SOFT, mono: true }) + tl(px + 82, y, id, { size: 13.5, w: 700, mono: true }) + tl(px + 204, y, g, { size: 14, w: 800, mono: true, c: hit ? OD : INK }); });
  // magnifier path down the rows
  s += `<path d="M${px + pw + 10} ${py + 92} V${py + 168}" fill="none" stroke="${ORANGE}" stroke-width="2.4" stroke-dasharray="6 5" marker-end="url(#lvmA)"/>`;
  s += `<circle cx="${px + pw + 10}" cy="${py + 196}" r="15" fill="${W}" fill-opacity="0.6" stroke="${INK}" stroke-width="3"/><line x1="${px + pw + 21}" y1="${py + 207}" x2="${px + pw + 32}" y2="${py + 220}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  s += t(px + pw / 2, py + ph + 32, 'A list makes you check row by row', { size: 14, w: 800, c: OD });
  // right: phone app
  const fx = 418, fy = 62, fw = 190, fh = 308;
  let body = '';
  body += tl(fx + 22, fy + 80, 'Student ID', { size: 12, w: 800, c: SOFT });
  body += `<rect x="${fx + 20}" y="${fy + 88}" width="${fw - 40}" height="34" rx="8" fill="${W}" stroke="${TEAL}" stroke-width="2"/>` + tl(fx + 32, fy + 110, '2025-0101', { size: 14, w: 700, mono: true });
  body += `<circle cx="${fx + fw - 38}" cy="${fy + 103}" r="6" fill="none" stroke="${SOFT}" stroke-width="2"/><line x1="${fx + fw - 34}" y1="${fy + 107}" x2="${fx + fw - 29}" y2="${fy + 112}" stroke="${SOFT}" stroke-width="2.2" stroke-linecap="round"/>`;
  body += `<path d="M${fx + fw / 2} ${fy + 130} V${fy + 156}" stroke="${TEAL}" stroke-width="2.2" marker-end="url(#lvmT)"/>`;
  body += `<rect x="${fx + 20}" y="${fy + 166}" width="${fw - 40}" height="98" rx="10" fill="${TW}" stroke="${TEAL}" stroke-width="1.4"/>`;
  body += t(fx + fw / 2, fy + 190, 'Grade', { size: 13, w: 800, c: TD }) + t(fx + fw / 2, fy + 236, '89', { size: 38, w: 800, c: TD });
  s = s.replace('</defs>', marker('lvmT', TEAL, 13) + '</defs>');
  s += phone(fx, fy, fw, fh, 'Grade lookup', body);
  s += t(fx + fw / 2, py + ph + 32, 'A map lets you ask by the key', { size: 14, w: 800, c: TEAL });
  return r1(s + '</svg>');
}

/** Part 2: put on a key that is already there replaces its value (same data as the Grades program). */
export function putReplace() {
  const VW = 640, VH = 330;
  let s = svgOpen(VW, VH, 'The code line grades.put of 2025-0012 and 95 runs on a map. Before, the map has 3 entries, 2025-0012 with 89, 2025-0047 with 92, and 2025-0101 with 89. After, 2025-0012 has 95 instead of 89, and the map still has 3 entries. There is no second 2025-0012. put returns 89, the old value.', marker('prA', ORANGE, 14)) + frame(VW, VH);
  s += `<rect x="${VW / 2 - 170}" y="20" width="340" height="38" rx="8" fill="#2a3336"/>` + t(VW / 2, 45, 'grades.put("2025-0012", 95)', { size: 15, w: 700, mono: true, c: W });
  const tbl = (x0, title, rows, hot, c) => {
    let o = card(x0, 78, 240, 196, title, c);
    o += tl(x0 + 22, 136, 'Key', { size: 12.5, w: 800, c: TEAL }) + tl(x0 + 160, 136, 'Value', { size: 12.5, w: 800, c: OD });
    rows.forEach(([k, v], i) => { const y = 170 + i * 36;
      if (i === hot) o += `<rect x="${x0 + 150}" y="${y - 23}" width="70" height="32" rx="6" fill="${OW}" stroke="${ORANGE}" stroke-width="1.6"/>`;
      o += `<line x1="${x0 + 16}" y1="${y + 12}" x2="${x0 + 224}" y2="${y + 12}" stroke="${LINE}" stroke-width="1.2"/>`;
      o += tl(x0 + 22, y, k, { size: 14, w: 700, mono: true }) + tl(x0 + 164, y, v, { size: 15, w: 800, mono: true, c: i === hot ? OD : INK }); });
    return o;
  };
  s += tbl(50, 'Before', [['2025-0012', '89'], ['2025-0047', '92'], ['2025-0101', '89']], -1, TD);
  s += tbl(350, 'After', [['2025-0012', '95'], ['2025-0047', '92'], ['2025-0101', '89']], 0, OD);
  s += arrowL(298, 176, 340, 176, 'prA', ORANGE, 3);
  s += t(170, 300, '3 entries', { size: 14, w: 800, c: SOFT });
  s += t(470, 300, 'Still 3 entries. put returns 89.', { size: 14, w: 800, c: OD });
  return r1(s + '</svg>');
}

/** Part 3 story: the faculty pigeonholes. A made-up office rule turns Tan into slot 3. */
function rulePanel(x, y, name, letters) {
  let s = card(x, y, 236, 200, "The office's rule", TD);
  s += tl(x + 16, y + 66, '1. Add the alphabet places', { size: 13, w: 800, c: SOFT }) + tl(x + 16, y + 84, 'of the letters.', { size: 13, w: 800, c: SOFT });
  s += tl(x + 16, y + 110, letters, { size: 13.5, w: 700, mono: true });
  s += tl(x + 16, y + 142, '2. Divide by 16. The remainder', { size: 13, w: 800, c: SOFT }) + tl(x + 16, y + 160, 'is the slot number.', { size: 13, w: 800, c: SOFT });
  s += tl(x + 16, y + 186, '35 ÷ 16 = 2 remainder 3', { size: 13.5, w: 700, mono: true, c: OD });
  return s;
}
export function pigeonWall() {
  const VW = 640, VH = 440;
  let s = svgOpen(VW, VH, "A letter addressed to Sir Tan arrives at the faculty office. The office's rule turns the name into a slot number. Step 1, add the alphabet places of the letters, T 20 plus A 1 plus N 14 equals 35. Step 2, divide by 16, and the remainder is the slot number. 35 divided by 16 is 2 remainder 3. The letter goes into slot 3 of a wooden cabinet with 16 pigeonholes, numbered 0 to 15. To find Sir Tan's mail later, the office uses the same rule and checks only slot 3.", marker('pwA', ORANGE, 14) + marker('pwS', SOFT, 12)) + frame(VW, VH);
  s += cabinet2(40, 34, 72, 86, [3], (i, x, y, w, h) => {
    if (i === 3) return envelope(x + 4, y + 10, w - 8, h - 12, 'Tan', { size: 13 });
    if ([5, 9, 14].includes(i)) return `<rect x="${x + 8}" y="${y + 18}" width="${w - 16}" height="${h - 22}" rx="2" fill="#eef1ef" stroke="${INK}" stroke-width="1"/>`;
    return '';
  });
  s += envelope(430, 24, 130, 78, 'Sir Tan', { size: 15 });
  s += arrowL(495, 108, 495, 128, 'pwS');
  s += rulePanel(380, 136, 'Tan', 'T 20 + A 1 + N 14 = 35');
  s += `<path d="M380 300 C340 300 330 160 ${40 + 3 * 72 + 40} 98" fill="none" stroke="${ORANGE}" stroke-width="2.6" marker-end="url(#pwA)"/>`;
  s += t(VW / 2, 418, "To find Sir Tan's mail, use the same rule and check only slot 3.", { size: 14, w: 800, c: TD });
  return r1(s + '</svg>');
}

/** Part 6 story: Tan and Nat give the same number, so both letters land in slot 3 (a collision). */
export function mailCollision() {
  const VW = 640, VH = 440;
  let s = svgOpen(VW, VH, "Letters for Sir Tan and Ma'am Nat arrive. With the office's rule, Tan is T 20 plus A 1 plus N 14 equals 35, and Nat is N 14 plus A 1 plus T 20, which is also 35. 35 divided by 16 leaves remainder 3, so both letters go into slot 3 of the cabinet. A close-up of slot 3 shows two letters, one for Sir Tan and one for Ma'am Nat. The office keeps both letters. To find Nat's mail, it checks the names on the letters in slot 3.", marker('mcA', ORANGE, 14)) + frame(VW, VH);
  s += cabinet2(36, 34, 62, 80, [3], (i, x, y, w, h) => {
    if (i === 3) return envelope(x + 4, y + 8, w - 12, h - 18, '', {}) + envelope(x + 8, y + 18, w - 12, h - 22, '', { stamp: SKY });
    if ([6, 9, 12].includes(i)) return `<rect x="${x + 8}" y="${y + 18}" width="${w - 16}" height="${h - 22}" rx="2" fill="#eef1ef" stroke="${INK}" stroke-width="1"/>`;
    return '';
  });
  // the two sums
  [['Sir Tan', 'T 20 + A 1 + N 14 = 35'], ["Ma'am Nat", 'N 14 + A 1 + T 20 = 35']].forEach(([nm, sum], i) => { const y = 34 + i * 58;
    s += tl(340, y + 14, nm, { size: 14, w: 800, c: '#23396b' }) + tl(340, y + 36, sum, { size: 13.5, w: 700, mono: true }); });
  s += tl(340, 172, 'Both remainders after ÷ 16 are 3.', { size: 13.5, w: 800, c: OD });
  // close-up of slot 3
  const zx = 340, zy = 196, zw = 270, zh = 186;
  s += `<path d="M${36 + 3 * 62 + 56} 66 L${zx} ${zy + 30}" stroke="${SOFT}" stroke-width="1.4" stroke-dasharray="5 4"/>`;
  s += `<rect x="${zx}" y="${zy}" width="${zw}" height="${zh}" rx="10" fill="#5e3d22" stroke="${INK}" stroke-width="1.6"/><rect x="${zx}" y="${zy + zh - 18}" width="${zw}" height="18" fill="#7a5030" stroke="${INK}" stroke-width="1"/>`;
  s += `<rect x="${zx + zw / 2 - 40}" y="${zy - 14}" width="80" height="26" rx="5" fill="${ORANGE}" stroke="${INK}" stroke-width="1.2"/>` + t(zx + zw / 2, zy + 5, 'Slot 3', { size: 13.5, w: 800, c: W });
  s += envelope(zx + 14, zy + 50, 116, 100, 'Sir Tan', { size: 13.5 }) + envelope(zx + 140, zy + 50, 116, 100, "Ma'am Nat", { size: 13.5, stamp: SKY });
  s += t(VW / 2, 418, 'Two different names, one slot. Both letters are kept.', { size: 14, w: 800, c: TD });
  return r1(s + '</svg>');
}

/** Part 3: the two steps, key -> hash code -> bucket index (CAT -> 66,486 -> 6). */
export function hashFlow() {
  const VW = 640, VH = 340;
  let s = svgOpen(VW, VH, 'The key CAT goes through two steps. Step 1, hashCode, uses the rule h = 31 times h plus code and gives the hash code 66,486. Step 2, the bucket rule, and 15, keeps the last 4 bits and gives bucket index 6. A row of 16 buckets, numbered 0 to 15, is shown, and bucket 6 is marked. put and get both go straight to bucket 6.', marker('hfA', SOFT, 13)) + frame(VW, VH);
  const col = (x, top, label, val, fill, stroke) => `<rect x="${x - 70}" y="${top}" width="140" height="58" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="2"/>` + t(x, top - 10, label, { size: 13, w: 800, c: SOFT }) + t(x, top + 37, val, { size: 20, w: 800, mono: true });
  s += col(110, 46, 'Key', '"CAT"', TW, TEAL);
  s += col(530, 46, 'Hash code', '66,486', BUT, '#b8860b');
  s += arrowL(186, 75, 446, 75, 'hfA');
  s += `<rect x="226" y="52" width="180" height="46" rx="8" fill="${W}" stroke="${LINE}" stroke-width="1.4"/>` + t(316, 71, 'Step 1  hashCode()', { size: 13, w: 800, c: TD }) + t(316, 89, 'h = 31 × h + code', { size: 12.5, w: 700, mono: true, c: SOFT });
  s += `<path d="M500 108 L${46 + 6 * 34 + 20} 204" fill="none" stroke="${ORANGE}" stroke-width="2.4" marker-end="url(#hfO)"/>`;
  s = s.replace('</defs>', marker('hfO', ORANGE, 13) + '</defs>');
  s += `<rect x="432" y="138" width="196" height="46" rx="8" fill="${W}" stroke="${LINE}" stroke-width="1.4"/>` + t(530, 157, 'Step 2  hashCode & 15', { size: 13, w: 800, c: OD }) + t(530, 175, 'keep the last 4 bits', { size: 12.5, w: 700, c: SOFT });
  for (let i = 0; i < 16; i++) { const x = 46 + i * 34, hot = i === 6;
    s += `<rect x="${x}" y="212" width="32" height="44" rx="5" fill="${hot ? ORANGE : W}" stroke="${INK}" stroke-width="${hot ? 2 : 1.4}"/>` + t(x + 16, 240, String(i), { size: 14, w: 800, c: hot ? W : INK }); }
  s += t(VW / 2, 282, 'The hash table has 16 buckets, numbered 0 to 15.', { size: 13.5, w: 700, c: SOFT });
  s += t(VW / 2, 314, 'put and get both go straight to bucket 6.', { size: 15, w: 800, c: OD });
  return r1(s + '</svg>');
}

/** Part 4 review: the string "DOG" as characters in order, with index and character code. */
export function strChars() {
  const VW = 560, VH = 236;
  let s = svgOpen(VW, VH, 'The string DOG is three characters in order. D is at index 0, O is at index 1, and G is at index 2. The computer stores each character as a number, its character code. D is 68, O is 79, and G is 71.', marker('scA', OD, 12)) + frame(VW, VH);
  s += t(VW / 2, 30, 'The string "DOG"', { size: 15.5, w: 800 });
  s += tl(30, 62, 'Index', { size: 14, w: 800, c: SOFT }) + tl(30, 112, 'Character', { size: 14, w: 800, c: TD }) + tl(30, 196, 'Code', { size: 14, w: 800, c: OD });
  [['D', 68], ['O', 79], ['G', 71]].forEach(([c, k], i) => { const x = 220 + i * 110;
    s += t(x, 62, String(i), { size: 16, w: 800, mono: true, c: SOFT });
    s += `<rect x="${x - 40}" y="78" width="80" height="54" rx="8" fill="${TW}" stroke="${TEAL}" stroke-width="2"/>` + t(x, 114, `'${c}'`, { size: 22, w: 700, mono: true });
    s += arrowL(x, 136, x, 166, 'scA', OD, 2);
    s += `<rect x="${x - 36}" y="172" width="72" height="38" rx="8" fill="${OW}" stroke="${ORANGE}" stroke-width="1.6"/>` + t(x, 198, String(k), { size: 19, w: 800, mono: true, c: OD }); });
  return r1(s + '</svg>');
}

/** Part 4: h as a running total for "CAT" (start 0; each row: 31 x h + code). */
export function hornerPic() {
  const VW = 560, VH = 380;
  let s = svgOpen(VW, VH, 'Building the hash code of CAT. Start with h = 0. For C, code 67, 31 times 0 plus 67 = 67. For A, code 65, 31 times 67 plus 65 = 2,142. For T, code 84, 31 times 2,142 plus 84 = 66,486. Each new h is carried down into the next row. No characters are left, so the hash code is 66,486.', marker('hpA', TEAL, 12)) + frame(VW, VH);
  s += `<rect x="40" y="20" width="200" height="30" rx="15" fill="${TW}"/>` + t(140, 40, 'h so far', { size: 13.5, w: 800, c: TD });
  s += `<rect x="260" y="20" width="260" height="30" rx="15" fill="${OW}"/>` + t(390, 40, "this character's code", { size: 13.5, w: 800, c: OD });
  s += t(330, 94, 'Start', { size: 15, w: 800, a: 'end' }) + `<rect x="350" y="70" width="160" height="38" rx="8" fill="${TW}" stroke="${TEAL}" stroke-width="2"/>` + t(430, 96, 'h = 0', { size: 17, w: 700, mono: true, c: TD });
  const rows = [['C', 67, 0, 67], ['A', 65, 67, 2142], ['T', 84, 2142, 66486]];
  rows.forEach(([c, k, b, a], i) => { const y = 136 + i * 70;
    s += `<path d="M390 ${y - 24} C390 ${y - 8} 250 ${y - 18} 220 ${y + 2}" fill="none" stroke="${TEAL}" stroke-width="1.8" marker-end="url(#hpA)"/>`;
    s += `<circle cx="64" cy="${y + 19}" r="22" fill="${OW}" stroke="${ORANGE}" stroke-width="2"/>` + t(64, y + 26, c, { size: 19, w: 700, mono: true });
    s += `<text x="104" y="${y + 26}" ${M} font-size="17" font-weight="700" fill="${INK}">31 × <tspan fill="${TD}">${n(b)}</tspan> + <tspan fill="${OD}">${k}</tspan></text>`;
    s += `<rect x="350" y="${y}" width="160" height="38" rx="8" fill="${TW}" stroke="${TEAL}" stroke-width="2"/>` + t(430, y + 26, '= ' + n(a), { size: 17, w: 700, mono: true, c: TD }); });
  s += t(VW / 2, 362, 'No characters are left, so the hash code is 66,486.', { size: 14.5, w: 800, c: OD });
  return r1(s + '</svg>');
}

/** Part 5: 67868 & 15 bit by bit; only the last 4 bits stay (1100 = 12). */
export function andBits() {
  const VW = 640, VH = 300, bits = (67868).toString(2), N = bits.length, BW = 26, x0 = VW - 40 - N * BW;
  let s = svgOpen(VW, VH, 'The number 67,868 in binary is 1 0000 1001 0001 1100. Under it is 15 in binary, which is all zeros except 1111 at the end. The bitwise AND puts a 1 only where both rows have a 1, so only the last 4 bits stay, 1100. Those places are worth 8, 4, 2, and 1, so 1100 is 8 plus 4, which is 12. The bucket is 12.') + frame(VW, VH);
  s += `<rect x="${x0 + (N - 4) * BW - 5}" y="24" width="${4 * BW + 10}" height="146" rx="8" fill="${OW}" stroke="${ORANGE}" stroke-width="1.8"/>`;
  const row = (y, label, str, dimLeft) => { let o = t(x0 - 14, y + 23, label, { size: 15, w: 700, mono: true, a: 'end' });
    [...str].forEach((c, i) => { const last = i >= N - 4, dim = dimLeft && !last;
      o += `<rect x="${x0 + i * BW + 2}" y="${y}" width="${BW - 4}" height="32" rx="4" fill="${W}" stroke="${dim ? '#c9d6d4' : INK}" stroke-width="1.2"/>` + t(x0 + i * BW + BW / 2, y + 22, c, { size: 16, w: last ? 800 : 600, mono: true, c: dim ? '#9aa8aa' : (last ? OD : INK) }); });
    return o; };
  s += row(32, '67,868', bits, false) + row(76, '& 15', '0'.repeat(N - 4) + '1111', true);
  s += `<line x1="${x0}" y1="120" x2="${x0 + N * BW}" y2="120" stroke="${INK}" stroke-width="2"/>`;
  s += row(130, '=', '0'.repeat(N - 4) + bits.slice(-4), true);
  ['8', '4', '2', '1'].forEach((p, i) => { s += t(x0 + (N - 4 + i) * BW + BW / 2, 194, p, { size: 14, w: 800, c: TD }); });
  s += t(x0 + (N - 4) * BW - 14, 194, 'Worth', { size: 13.5, w: 800, a: 'end', c: TD });
  s += t(VW / 2, 236, 'A 1 stays only where both rows have a 1.', { size: 14, w: 700, c: SOFT });
  s += t(VW / 2, 270, '1100 = 8 + 4 = 12, so the bucket is 12.', { size: 15.5, w: 800, c: OD });
  return r1(s + '</svg>');
}

/** Part 4 exam traps (1 = case, 2 = start at 0, 3 = wrap around). */
export function mapTrapPic(k) {
  const VW = 520;
  let s, VH;
  const box = (x, y, w, h, ok) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${ok ? TW : '#fbe4e1'}" stroke="${ok ? TEAL : RED}" stroke-width="1.8"/>`;
  if (k === 1) { VH = 170;
    s = svgOpen(VW, VH, 'CAT has the codes 67, 65, and 84, and hash code 66,486. cat has the codes 99, 97, and 116, and hash code 98,262. The hash codes are different.', '', 'trap-pic') + frame(VW, VH, W);
    [[24, 'CAT', '67  65  84', '66,486'], [292, 'cat', '99  97  116', '98,262']].forEach(([x, w, c, h]) => {
      s += box(x, 20, 204, 130, true) + t(x + 102, 52, `"${w}"`, { size: 20, w: 700, mono: true });
      s += t(x + 102, 80, 'codes ' + c, { size: 14, w: 700, mono: true, c: OD }) + t(x + 102, 104, 'hash code', { size: 13, w: 800, c: SOFT }) + t(x + 102, 132, h, { size: 19, w: 800, mono: true, c: TD }); });
    s += t(VW / 2, 98, '≠', { size: 36, w: 800, c: RED });
  } else if (k === 2) { VH = 170;
    s = svgOpen(VW, VH, 'The first character of DOG. Wrong, 31 times 68 = 2,108, because the first code was multiplied. Right, h starts at 0, so 31 times 0 plus 68 = 68.', '', 'trap-pic') + frame(VW, VH, W);
    s += box(24, 20, 220, 130, false) + t(134, 48, 'Wrong', { size: 15, w: 800, c: RED }) + t(134, 84, '31 × 68', { size: 19, w: 700, mono: true }) + t(134, 112, '= 2,108', { size: 19, w: 700, mono: true, c: RED }) + t(134, 138, 'The first code was multiplied.', { size: 12.5, w: 700, c: SOFT });
    s += box(276, 20, 220, 130, true) + t(386, 48, 'Right', { size: 15, w: 800, c: TD }) + t(386, 84, '31 × 0 + 68', { size: 19, w: 700, mono: true }) + t(386, 112, '= 68', { size: 19, w: 700, mono: true, c: TD }) + t(386, 138, 'h starts at 0.', { size: 12.5, w: 700, c: SOFT });
  } else { VH = 230;
    s = svgOpen(VW, VH, 'A car odometer at 99999 plus 1 rolls over to 00000. A Java int at 2,147,483,647, its largest value, plus 1 wraps around to minus 2,147,483,648, its most negative value.', marker('mt3', ORANGE, 13), 'trap-pic') + frame(VW, VH, W);
    const odo = (x, y, d, col) => [...d].map((c, i) => `<rect x="${x + i * 30}" y="${y}" width="27" height="38" rx="4" fill="${INK}"/>` + t(x + i * 30 + 13.5, y + 27, c, { size: 20, w: 700, mono: true, c: col })).join('');
    s += tl(24, 34, 'Car odometer', { size: 14, w: 800, c: SOFT });
    s += odo(24, 48, '99999', W) + arrowL(184, 67, 300, 67, 'mt3', ORANGE, 2.4) + t(242, 58, '+1', { size: 15, w: 800, c: OD }) + odo(330, 48, '00000', BUT);
    s += tl(24, 124, 'Java int', { size: 14, w: 800, c: SOFT });
    s += box(24, 136, 190, 42, true) + t(119, 164, '2,147,483,647', { size: 16, w: 700, mono: true });
    s += arrowL(222, 157, 290, 157, 'mt3', ORANGE, 2.4) + t(256, 148, '+1', { size: 15, w: 800, c: OD });
    s += box(298, 136, 198, 42, false) + t(397, 164, '−2,147,483,648', { size: 16, w: 700, mono: true, c: RED });
    s += t(119, 204, 'largest int', { size: 13, w: 700, c: SOFT }) + t(397, 204, 'most negative int', { size: 13, w: 700, c: SOFT });
  }
  return r1(s + '</svg>');
}

/** Part 6: chaining. Bucket 0 holds Aa -> BB; get("BB") checks the keys along the chain. */
export function chainPic() {
  const VW = 640, VH = 480;
  let s = svgOpen(VW, VH, 'The buckets of a HashMap with chaining. Bucket 0 holds a chain of two entries, Aa with first, then BB with second. Bucket 6 holds CAT with Puspin. Bucket 12 holds DOG with Aspin. The other buckets are empty. To get BB, Java goes to bucket 0 and checks the keys along the chain. The first key, Aa, is not BB. The second key is BB, so Java returns second. Aa and BB share bucket 0, which is a collision, and both entries are kept.', marker('cpA', SOFT, 12)) + frame(VW, VH);
  s += `<rect x="${VW / 2 - 110}" y="18" width="220" height="36" rx="8" fill="#2a3336"/>` + t(VW / 2, 42, 'map.get("BB")', { size: 15, w: 700, mono: true, c: W });
  const rows = [[0, [['Aa', 'first'], ['BB', 'second']]], [1, []], ['…'], [6, [['CAT', 'Puspin']]], ['…'], [12, [['DOG', 'Aspin']]], ['…'], [15, []]];
  const BX = 40, BW = 56, RH = 40, Y0 = 108, E1 = 160, E2 = 400, EW = 170;
  s += t(BX + BW / 2, Y0 - 16, 'Bucket', { size: 13, w: 800, c: SOFT });
  const ent = (x, y, k, v, c, f) => `<rect x="${x}" y="${y}" width="${EW}" height="32" rx="6" fill="${f}" stroke="${c}" stroke-width="1.8"/><line x1="${x + 68}" y1="${y}" x2="${x + 68}" y2="${y + 32}" stroke="${c}" stroke-width="1.4"/>` + t(x + 34, y + 22, k, { size: 15, w: 700, mono: true }) + t(x + 119, y + 22, v, { size: 14, w: 700, mono: true, c: SOFT });
  rows.forEach((r, i) => { const y = Y0 + i * RH;
    if (r[0] === '…') { s += `<rect x="${BX}" y="${y}" width="${BW}" height="${RH}" fill="${W}" stroke="#c9d6d4" stroke-width="1.4"/>` + t(BX + BW / 2, y + 26, '⋮', { size: 17, w: 800, c: '#8a9a9c' }); return; }
    const [k, chain] = r, hot = k === 0, cy = y + RH / 2;
    s += `<rect x="${BX}" y="${y}" width="${BW}" height="${RH}" fill="${hot ? ORANGE : W}" stroke="${INK}" stroke-width="1.6"/>` + t(BX + BW / 2, y + 26, String(k), { size: 15, w: 800, c: hot ? W : INK });
    if (!chain.length) s += tl(BX + BW + 18, cy + 5, 'empty', { size: 13, w: 700, c: '#8a9a9c' });
    chain.forEach(([kk, v], j) => { const x = j ? E2 : E1;
      s += arrowL(j ? E1 + EW + 4 : BX + BW + 4, cy, x - 6, cy, 'cpA');
      s += ent(x, cy - 16, kk, v, j && hot ? ORANGE : TEAL, j && hot ? OW : TW); }); });
  s += `<rect x="${E1}" y="68" width="${EW}" height="26" rx="13" fill="#eceeed"/>` + t(E1 + EW / 2, 86, 'Check 1. Aa is not BB.', { size: 12.5, w: 800, c: SOFT });
  s += `<rect x="${E2}" y="68" width="${EW}" height="26" rx="13" fill="${OW}"/>` + t(E2 + EW / 2, 86, 'Check 2. Found BB.', { size: 12.5, w: 800, c: OD });
  s += t(VW / 2, 460, 'Aa and BB share bucket 0. This is a collision, and both entries are kept.', { size: 14, w: 800, c: TD });
  return r1(s + '</svg>');
}
