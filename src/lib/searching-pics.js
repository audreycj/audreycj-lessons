// Searching lesson pictures (chat 70). Same clean, realistic style as hashing-pics.js
// (flat colors, ink outlines, no gradients). Self-contained (no imports) so it renders in the cloud
// with node + rsvg-convert. Story: the registrar's staff look for Mia's enrollment form,
// first in a pile in no order (linear search), then in a drawer filed A to Z (binary search).
const TEAL = '#0e6b63', ORANGE = '#e8662e', INK = '#1b2a2e', SOFT = '#55605f', RED = '#b23a33', GREEN = '#2e7d4f';
const TW = '#d7ece9', OW = '#fbdccc', W = '#ffffff', PAPER = '#fbf9f4', LINE = '#dfe3e1', GRAY = '#eef1f0', GTXT = '#98a3a2';
const OD = '#b4461a', TD = '#0b544e', GD = '#1f5a38', MANILA = '#f3dfa8', MAND = '#d8bd75', METAL = '#8d9a9c';
const F = "font-family='Nunito, sans-serif'";
const M = "font-family='JetBrains Mono, Menlo, monospace'";
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const t = (x, y, s, q = {}) => `<text x="${x}" y="${y}" text-anchor="${q.a || 'middle'}" ${q.mono ? M : F} font-size="${q.size || 12}" font-weight="${q.w || 700}" fill="${q.c || INK}"${q.halo ? ` stroke="${W}" stroke-width="4" paint-order="stroke" stroke-linejoin="round"` : ''}>${esc(s)}</text>`;
const tl = (x, y, s, q = {}) => t(x, y, s, { ...q, a: 'start' });
const r1 = (s) => s.replace(/(\d+\.\d)\d+/g, '$1');
const marker = (id, c, sz = 12) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="${sz}" markerHeight="${sz}" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="${c}"/></marker>`;
const card = (x0, y0, w, h, title, c) => `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="14" fill="${W}" stroke="${LINE}" stroke-width="1.5"/><path d="M${x0} ${y0 + 14} A14 14 0 0 1 ${x0 + 14} ${y0} H${x0 + w - 14} A14 14 0 0 1 ${x0 + w} ${y0 + 14} V${y0 + 8} H${x0} Z" fill="${c}"/>` + (title ? tl(x0 + 16, y0 + 34, title, { size: 14.5, w: 800, c }) : '');
const frame = (VW, VH, bg = PAPER) => `<rect x="1" y="1" width="${VW - 2}" height="${VH - 2}" rx="14" fill="${bg}" stroke="#e4e0d6" stroke-width="1.5"/>`;
const svgOpen = (VW, VH, label, defs = '', cls = '') => `<svg class="objbox gi-pic${cls ? ' ' + cls : ''}" viewBox="0 0 ${VW} ${VH}" role="img" aria-label="${esc(label)}"><defs>${defs}</defs>`;
const arrowL = (x1, y1, x2, y2, id, c = SOFT, sw = 2.2) => `<path d="M${x1} ${y1} L${x2} ${y2}" fill="none" stroke="${c}" stroke-width="${sw}" marker-end="url(#${id})"/>`;
const badge = (x, y, s, fill) => `<circle cx="${x}" cy="${y}" r="13" fill="${fill}" stroke="${INK}" stroke-width="1.2"/>` + t(x, y + 5, s, { size: 13, w: 800, c: W });

/* an enrollment form lying on the counter: white sheet, teal header, photo box, text lines, the name */
function form(x, y, w, h, name, rot = 0, q = {}) {
  const cx = x + w / 2, cy = y + h / 2;
  let s = `<g transform="rotate(${rot} ${cx} ${cy})">`;
  s += `<rect x="${x + 3}" y="${y + 4}" width="${w}" height="${h}" rx="2" fill="#00000014"/>`;
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${q.fill || W}" stroke="${q.dim ? '#b9c3c1' : INK}" stroke-width="1.3"/>`;
  s += `<rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="11" fill="${q.dim ? '#b9d6d2' : TEAL}"/>`;
  s += `<rect x="${x + w - 24}" y="${y + 18}" width="16" height="19" fill="${GRAY}" stroke="#b9c3c1" stroke-width="1"/>`;
  s += t(x + (w - 24) / 2 + 2, y + 34, name, { size: 14, w: 800, c: q.dim ? GTXT : '#23396b' });
  for (let i = 0; i < 3; i++) s += `<line x1="${x + 8}" y1="${y + 48 + i * 9}" x2="${x + w - 8 - (i % 2) * 18}" y2="${y + 48 + i * 9}" stroke="#c6cecc" stroke-width="1.2"/>`;
  return s + '</g>';
}

/* Panel 1: the pile in no order. Checks 1-3 say no, check 4 finds Mia. */
function pilePanel(X, Y) {
  let s = card(X, Y, 300, 392, 'At first, a pile in no order', OD);
  s += `<rect x="${X + 16}" y="${Y + 52}" width="268" height="234" rx="8" fill="#ead7bd" stroke="${INK}" stroke-width="1.2"/>`; // counter top
  // the same 11 forms as the drawer, in a messy pile; the staff read from the top, so the checked ones lie on top
  const P = [['Noel', 26, 62, -7, 0], ['Eva', 152, 68, -4, 0], ['Kim', 22, 140, 6, 0], ['Liza', 156, 132, 8, 0], ['Joy', 216, 142, -5, 0],
    ['Ana', 118, 206, 6, 0], ['Dan', 192, 208, -8, 0],
    ['Cris', 90, 58, 5, 1, 'no'], ['Paz', 214, 62, 7, 2, 'no'], ['Ben', 88, 134, -6, 3, 'no'], ['Mia', 38, 206, -3, 4, 'yes']];
  P.forEach(([nm, dx, dy, rot, k, res]) => {
    s += form(X + dx, Y + dy, 62, 70, nm, rot, { fill: res === 'yes' ? '#e3f1e8' : W });
    if (k) s += badge(X + dx + 4, Y + dy + 2, String(k), res === 'yes' ? GREEN : ORANGE);
    if (res === 'no') s += t(X + dx + 54, Y + dy + 4, '✗', { size: 18, w: 800, c: RED, halo: true });
    if (res === 'yes') s += t(X + dx + 54, Y + dy + 4, '✓', { size: 19, w: 800, c: GREEN, halo: true });
  });
  s += tl(X + 20, Y + 322, 'The staff read one form at a time.', { size: 14, w: 800, c: SOFT });
  s += tl(X + 20, Y + 345, 'Cris, Paz, and Ben are not Mia.', { size: 14, w: 800, c: SOFT });
  s += tl(X + 20, Y + 368, "The 4th form is Mia's.", { size: 14, w: 800, c: OD });
  return s;
}

/* Panel 2: the drawer filed A to Z, seen from above (back = top). Check 1 = Joy (middle), check 2 = Mia. */
function drawerPanel(X, Y) {
  let s = card(X, Y, 300, 392, 'The next day, filed from A to Z', TD);
  const names = ['Ana', 'Ben', 'Cris', 'Dan', 'Eva', 'Joy', 'Kim', 'Liza', 'Mia', 'Noel', 'Paz'];
  const bx = X + 20, by = Y + 52, bw = 132, rh = 21;
  s += `<rect x="${bx - 8}" y="${by - 6}" width="${bw + 16}" height="${names.length * rh + 18}" rx="5" fill="#c9d0d1" stroke="${INK}" stroke-width="1.5"/>`;
  s += `<rect x="${bx - 2}" y="${by}" width="${bw + 4}" height="${names.length * rh + 6}" rx="2" fill="${METAL}"/>`;
  names.forEach((nm, i) => {
    const y = by + 4 + i * rh, out = i < 5, hit = i === 8, mid = i === 5;
    const fill = hit ? '#cfe8d8' : mid ? OW : out ? '#ece6d6' : MANILA;
    s += `<rect x="${bx}" y="${y}" width="${bw}" height="${rh - 4}" rx="2" fill="${fill}" stroke="${out ? '#b5ab92' : MAND}" stroke-width="1"/>`;
    s += `<rect x="${bx + 8}" y="${y - 3}" width="58" height="${rh - 2}" rx="3" fill="${hit ? GREEN : mid ? ORANGE : out ? '#ece6d6' : W}" stroke="${out && !mid ? '#b5ab92' : INK}" stroke-width="1"/>`;
    s += tl(bx + 14, y + 11, nm, { size: 12.5, w: 800, c: hit || mid ? W : out ? GTXT : INK });
  });
  // labels to the right of the drawer
  const yJ = by + 4 + 5 * rh + 7, yM = by + 4 + 8 * rh + 7;
  s += badge(bx + bw + 30, yJ, '1', ORANGE) + tl(bx + bw + 50, yJ + 5, 'Check 1', { size: 13, w: 800, c: OD });
  s += badge(bx + bw + 30, yM, '2', GREEN) + tl(bx + bw + 50, yM + 5, 'Check 2', { size: 13, w: 800, c: GD });
  s += tl(bx + bw + 22, by + 30, 'Front half', { size: 12.5, w: 800, c: GTXT }) + tl(bx + bw + 22, by + 46, 'thrown away', { size: 12.5, w: 800, c: GTXT });
  s += tl(X + 20, Y + 322, 'The middle form is Joy. Mia comes', { size: 14, w: 800, c: SOFT });
  s += tl(X + 20, Y + 345, 'after Joy, so the front half is out.', { size: 14, w: 800, c: SOFT });
  s += tl(X + 20, Y + 368, 'The middle of the back half is Mia.', { size: 14, w: 800, c: TD });
  return s;
}

/** Part 1 story. which = 'pile' or 'drawer' draws one panel only (for the Peeks in Parts 2 and 3). */
export function formHunt(which = 'both') {
  const alt1 = 'A messy pile of 11 enrollment forms on a counter, in no order. The staff check them one at a time. Cris, Paz, and Ben are not Mia. The 4th form is Mia\'s.';
  const alt2 = 'Eleven forms filed in a drawer from A to Z, Ana, Ben, Cris, Dan, Eva, Joy, Kim, Liza, Mia, Noel, Paz. Check 1 is Joy, the middle. Mia comes after Joy, so the front half is thrown away. Check 2 is Mia, found.';
  if (which === 'pile') { const s = svgOpen(330, 422, alt1) + frame(330, 422); return r1(s + pilePanel(15, 15) + '</svg>'); }
  if (which === 'drawer') { const s = svgOpen(330, 422, alt2) + frame(330, 422); return r1(s + drawerPanel(15, 15) + '</svg>'); }
  const s = svgOpen(650, 422, 'Two ways to find Mia\'s form. ' + alt1 + ' ' + alt2) + frame(650, 422);
  return r1(s + pilePanel(16, 15) + drawerPanel(334, 15) + '</svg>');
}

/* a clean array row (same style as searchPic in search.js): fills, thin soft inner lines, ONE outer border.
   kinds: cur | out | found | miss (miss = a red ring inside the cell, for "the target was here") */
function arrayRow(x0, y, vals, kinds = {}, bw = 60) {
  const h = 48, n = vals.length;
  let s = '';
  vals.forEach((v, i) => {
    const k = kinds[i] || '', x = x0 + i * bw;
    const [f, tc] = k === 'cur' ? [ORANGE, W] : k === 'out' ? [GRAY, '#a3adac'] : k === 'found' ? [GREEN, W] : [W, INK];
    s += `<rect x="${x}" y="${y}" width="${bw}" height="${h}" fill="${f}"/>`;
    if (k === 'miss') s += `<rect x="${x + 5}" y="${y + 5}" width="${bw - 10}" height="${h - 10}" rx="5" fill="none" stroke="${RED}" stroke-width="2.4"/>`;
    s += t(x + bw / 2, y + 31, String(v), { size: 17, w: 600, mono: true, c: tc });
    s += t(x + bw / 2, y + h + 20, String(i), { size: 12.5, w: 500, mono: true, c: '#6b7877' });
  });
  for (let i = 1; i < n; i++) s += `<line x1="${x0 + i * bw}" y1="${y}" x2="${x0 + i * bw}" y2="${y + h}" stroke="#b9c3c1" stroke-width="1.2"/>`;
  return s + `<rect x="${x0}" y="${y}" width="${n * bw}" height="${h}" rx="3" fill="none" stroke="#37474a" stroke-width="1.6"/>`;
}
const chipT = (x, y, label) => `<rect x="${x}" y="${y}" width="${label.length * 8.4 + 24}" height="30" rx="8" fill="${OW}" stroke="${ORANGE}" stroke-width="1.4"/>` + tl(x + 12, y + 20, label, { size: 14, w: 600, mono: true });

/** Part 2 trap: return -1 inside the loop gives up after the first check. */
export function earlyMiss() {
  const VW = 520, VH = 196, x0 = 80;
  let s = svgOpen(VW, VH, 'The array 42, 17, 8, 93, 25, 61, with the target 93. The buggy method checks index 0, which holds 42. 42 is not 93, so the else returns -1 at once. The value 93 at index 3 is never checked.', '', 'trap-pic');
  s += chipT(x0, 10, 'target = 93');
  s += arrayRow(x0, 58, [42, 17, 8, 93, 25, 61], { 0: 'cur', 1: 'out', 2: 'out', 3: 'miss', 4: 'out', 5: 'out' });
  s += t(x0 + 30, 156, 'Check 1,', { size: 13.5, w: 800, c: OD }) + t(x0 + 30, 174, 'then return -1', { size: 13.5, w: 800, c: OD });
  s += t(x0 + 210, 156, '93 is here, but it is', { size: 13.5, w: 800, c: RED }) + t(x0 + 210, 174, 'never checked.', { size: 13.5, w: 800, c: RED });
  return r1(s + '</svg>');
}

/** Part 3 trap: binary search on an unsorted array misses a value that is there. */
export function unsortedMiss() {
  const VW = 520, VH = 384, x0 = 110, arr = [30, 10, 50, 20, 40];
  let s = svgOpen(VW, VH, 'Binary search on the unsorted array 30, 10, 50, 20, 40, looking for 20. Check 1 is mid index 2, the value 50. 20 is less than 50, so indexes 2 to 4 are thrown away. Check 2 is mid index 0, the value 30. 20 is less than 30, so nothing is left and the search returns -1. But 20 was at index 3.', '', 'trap-pic');
  s += chipT(x0, 6, 'target = 20');
  s += tl(x0, 72, 'Check 1', { size: 14, w: 800, c: OD });
  s += arrayRow(x0, 84, arr, { 2: 'cur' });
  s += t(VW / 2, 180, '20 is less than 50, so it throws away indexes 2 to 4.', { size: 13.5, w: 800, c: SOFT });
  s += `<line x1="${x0 - 20}" y1="202" x2="${x0 + 320}" y2="202" stroke="${LINE}" stroke-width="1.5"/>`;
  s += tl(x0, 236, 'Check 2', { size: 14, w: 800, c: OD });
  s += arrayRow(x0, 248, arr, { 0: 'cur', 2: 'out', 3: 'miss', 4: 'out' });
  s += t(VW / 2, 344, '20 is less than 30, so nothing is left. It returns -1.', { size: 13.5, w: 800, c: SOFT });
  s += t(VW / 2, 370, 'But 20 was at index 3, in the part it threw away.', { size: 13.5, w: 800, c: RED });
  return r1(s + '</svg>');
}

/** Part 6: how fast halving shrinks 1,000 values. One bar per check; bar length = values still possible. */
export function halvingPic() {
  const VW = 640, VH = 372, v = [1000, 500, 250, 125, 62, 31, 15, 7, 3, 1];
  const X = 128, FULL = 400, RH = 25, Y0 = 62;
  let s = svgOpen(VW, VH, 'Binary search on 1,000 sorted values, as shrinking bars. In the worst case, the values that are still possible go 1,000 at the start, then 500, 250, 125, 62, 31, 15, 7, 3, and 1 after 9 checks. The bars get short very fast. Binary search needs about 10 checks. Linear search could need all 1,000.') + frame(VW, VH);
  s += t(VW / 2, 36, 'Values still possible after each check', { size: 15, w: 800, c: INK });
  v.forEach((n, i) => {
    const y = Y0 + i * RH, w = Math.max(5, (FULL * n) / 1000), last = i === v.length - 1;
    s += `<text x="${X - 14}" y="${y + 13}" text-anchor="end" ${F} font-size="13" font-weight="700" fill="${SOFT}">${i === 0 ? 'start' : i === 1 ? 'after 1 check' : `after ${i} checks`}</text>`;
    s += `<rect x="${X}" y="${y}" width="${w}" height="18" rx="4" fill="${last ? GREEN : i === 0 ? '#9fcbc5' : TW}" stroke="${last ? GD : TEAL}" stroke-width="1.3"/>`;
    s += tl(X + w + 10, y + 14, n.toLocaleString('en-US'), { size: 14, w: 700, mono: true, c: last ? GD : INK });
  });
  s += `<line x1="${X}" y1="${Y0 - 8}" x2="${X}" y2="${Y0 + v.length * RH}" stroke="${LINE}" stroke-width="1.5"/>`;
  s += t(VW / 2, 334, 'Each check cuts the list in half, so binary search needs at most 10 checks.', { size: 14, w: 800, c: TD });
  s += t(VW / 2, 356, 'Linear search could need all 1,000 checks.', { size: 14, w: 800, c: OD });
  return r1(s + '</svg>');
}

/** Part 6: binary search needs a jump to the middle, so it needs an array, not a linked list. */
export function jumpPic() {
  const VW = 640, VH = 396;
  let s = svgOpen(VW, VH, 'Top, an array of 7 values. arr[3] is reached in one step, like any index. Bottom, a linked list. Reaching the 4th node takes three hops from head, so binary search loses its speed.', marker('jpA', INK, 11) + marker('jpO', ORANGE, 12)) + frame(VW, VH);
  s += card(20, 18, 600, 160, 'Array', TD);
  s += arrayRow(110, 90, [4, 9, 15, 21, 27, 34, 42], { 3: 'cur' });
  s += `<path d="M120 88 C150 46 270 46 296 86" fill="none" stroke="${ORANGE}" stroke-width="2.4" marker-end="url(#jpO)"/>`;
  s += tl(330, 58, 'arr[3] in one step', { size: 14, w: 800, c: OD });
  s += card(20, 196, 600, 182, 'Linked list', OD);
  s += tl(40, 290, 'head', { size: 14, w: 800, mono: true, c: SOFT }) + arrowL(84, 285, 112, 285, 'jpA', INK, 2);
  [4, 9, 15, 21].forEach((v, i) => {
    const x = 116 + i * 124;
    s += `<rect x="${x}" y="263" width="58" height="44" fill="${i === 3 ? ORANGE : W}" stroke="${INK}" stroke-width="1.8"/><rect x="${x + 58}" y="263" width="24" height="44" fill="${GRAY}" stroke="${INK}" stroke-width="1.8"/>` + t(x + 29, 292, String(v), { size: 17, w: 700, mono: true, c: i === 3 ? W : INK });
    s += `<circle cx="${x + 70}" cy="285" r="3.5" fill="${INK}"/>`;
    if (i < 3) s += arrowL(x + 72, 285, x + 122, 285, 'jpA', INK, 2) + t(x + 100, 326, `hop ${i + 1}`, { size: 13, w: 800, c: OD });
    else s += arrowL(x + 72, 285, x + 98, 285, 'jpA', INK, 2) + t(x + 112, 291, '…', { size: 18, w: 800, c: SOFT });
  });
  s += tl(40, 360, 'Three hops from head to reach the 4th node.', { size: 13.5, w: 800, c: SOFT });
  return r1(s + '</svg>');
}
