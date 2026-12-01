// Basic sorting lesson pictures (chat 71). Same clean, realistic style as searching-pics.js
// (flat colors, ink outlines, no gradients). Self-contained (no imports) so it renders in the cloud
// with node + rsvg-convert. ONE story: the teacher's five quiz papers, handed in in this order:
// Joy 29, Ben 10, Kim 14, Mia 37, Dan 13 (the lesson's array 29, 10, 14, 37, 13).
const ORANGE = '#e8662e', INK = '#1b2a2e', SOFT = '#55605f', RED = '#b23a33', GREEN = '#2e7d4f';
const OW = '#fbdccc', W = '#ffffff', PAPER = '#fbf9f4', LINE = '#dfe3e1', GTXT = '#98a3a2';
const OD = '#b4461a', GD = '#1f5a38', BUTTER = '#f8dc95', AMBER = '#a87412', GW = '#dff0e3', DESK = '#ead7bd';
const F = "font-family='Nunito, sans-serif'";
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const t = (x, y, s, q = {}) => `<text x="${x}" y="${y}" text-anchor="${q.a || 'middle'}" ${q.mono ? "font-family='IBM Plex Mono, Menlo, monospace'" : F} font-size="${q.size || 12}" font-weight="${q.w || 700}" fill="${q.c || INK}"${q.halo ? ` stroke="${W}" stroke-width="4" paint-order="stroke" stroke-linejoin="round"` : ''}>${esc(s)}</text>`;
const tl = (x, y, s, q = {}) => t(x, y, s, { ...q, a: 'start' });
const marker = (id, c, sz = 12) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="${sz}" markerHeight="${sz}" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${c}"/></marker>`;
const card = (x0, y0, w, h, title, c) => `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="14" fill="${W}" stroke="${LINE}" stroke-width="1.5"/><path d="M${x0} ${y0 + 14} A14 14 0 0 1 ${x0 + 14} ${y0} H${x0 + w - 14} A14 14 0 0 1 ${x0 + w} ${y0 + 14} V${y0 + 8} H${x0} Z" fill="${c}"/>` + (title ? tl(x0 + 18, y0 + 36, title, { size: 15, w: 800, c }) : '');
const svgOpen = (VW, VH, label, defs = '') => `<svg class="objbox gi-pic sp-pic" viewBox="0 0 ${VW} ${VH}" role="img" aria-label="${esc(label)}"><defs>${defs}</defs>`;
const r1 = (s) => s.replace(/(\d+\.\d)\d+/g, '$1');

/* a checked quiz paper: name, 'Quiz 3', answer lines with red check marks, the score circled in red.
   q.state: 'cmp' (orange, being compared), 'low' (butter, the lowest), 'done' (green, in its final place) */
const PW = 80, PH = 104;
function paper(x, y, name, score, q = {}) {
  const st = { cmp: [OW, ORANGE, 2.4], low: ['#fdf0cc', AMBER, 2.4], done: [GW, GREEN, 2.2] }[q.state] || [W, INK, 1.3];
  const cx = x + PW / 2, cy = y + PH / 2;
  let s = `<g transform="rotate(${q.rot || 0} ${cx} ${cy})">`;
  s += `<rect x="${x + 3}" y="${y + 4}" width="${PW}" height="${PH}" rx="3" fill="#00000014"/>`;
  s += `<rect x="${x}" y="${y}" width="${PW}" height="${PH}" rx="3" fill="${st[0]}" stroke="${st[1]}" stroke-width="${st[2]}"/>`;
  s += tl(x + 9, y + 23, name, { size: 15, w: 800, c: '#23396b' });
  s += tl(x + 9, y + 39, 'Quiz 3', { size: 10.5, w: 700, c: SOFT });
  s += `<circle cx="${x + PW - 19}" cy="${y + 21}" r="14" fill="none" stroke="${RED}" stroke-width="1.7"/>` + t(x + PW - 19, y + 26, score, { size: 14, w: 800, c: RED });
  for (let i = 0; i < 4; i++) {
    const ly = y + 56 + i * 11;
    s += `<line x1="${x + 9}" y1="${ly}" x2="${x + PW - 24 - (i % 2) * 8}" y2="${ly}" stroke="#c6cecc" stroke-width="1.2"/>`;
    if (i !== 2) s += `<path d="M${x + PW - 17} ${ly - 3} l3 3 l6 -7" fill="none" stroke="${RED}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  return s + '</g>';
}
const gap = (x, y) => `<rect x="${x}" y="${y}" width="${PW}" height="${PH}" rx="3" fill="#f4efe4" stroke="#9aa8aa" stroke-width="1.6" stroke-dasharray="6 5"/>`;
const desk = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${DESK}" stroke="${INK}" stroke-width="1.2"/>`;
// row geometry: five slots, 108 apart, inside a 640-wide card that starts at x = 10
const SX = (i) => 74 + i * 108, SC = (i) => SX(i) + PW / 2;
const ROW = (list, y, states = {}) => list.map(([nm, sc], i) => paper(SX(i), y, nm, sc, { state: states[i] })).join('');
const HANDED = [['Joy', 29], ['Ben', 10], ['Kim', 14], ['Mia', 37], ['Dan', 13]];
const SORTED = [['Ben', 10], ['Dan', 13], ['Kim', 14], ['Joy', 29], ['Mia', 37]];
/* two-headed swap arc over (or under) two slots */
const swapArc = (i, j, y, id, under = false) => {
  const a = SC(i), b = SC(j), lift = under ? 36 : Math.min(70, 26 + (b - a) * 0.12), cy = under ? y + lift : y - lift;
  return `<path d="M${a} ${y} C${a} ${cy} ${b} ${cy} ${b} ${y}" fill="none" stroke="${ORANGE}" stroke-width="2.6" marker-start="url(#${id})" marker-end="url(#${id})"/>`;
};

/** Part 1 story: the five papers as handed in, then sorted from the lowest to the highest score. */
export function paperHook() {
  const VW = 660, VH = 432;
  let s = svgOpen(VW, VH, 'Five checked quiz papers. As the students handed them in: Joy 29, Ben 10, Kim 14, Mia 37, Dan 13. Sorted from the lowest to the highest score: Ben 10, Dan 13, Kim 14, Joy 29, Mia 37.', marker('hk-a', SOFT));
  s += card(10, 10, 640, 190, 'As the students handed them in', OD);
  s += desk(30, 54, 600, 132) + ROW(HANDED, 68);
  s += card(10, 216, 640, 206, 'Sorted from the lowest to the highest score', GD);
  s += desk(30, 260, 600, 132) + ROW(SORTED, 274);
  s += `<path d="M${SC(0) - 20} 405 H${SC(4) + 20}" stroke="${SOFT}" stroke-width="2" marker-end="url(#hk-a)"/>`;
  s += tl(30, 410, 'lowest', { size: 12.5, w: 800, c: SOFT }) + t(630, 410, 'highest', { size: 12.5, w: 800, c: SOFT, a: 'end' });
  return r1(s + '</svg>');
}

/** Part 2: swapping two drinks needs an extra glass (the three pours = the three swap lines). 2 x 2 panels, big glasses. */
export function glassSwap() {
  const VW = 660, VH = 570, JUICE = '#cbd84f', MILO = '#7a4a2a', PWD = 315, PHT = 268;
  const glass = (cx, y, fill, label) => {
    let g = `<path d="M${cx - 30} ${y} L${cx - 24} ${y + 92} H${cx + 24} L${cx + 30} ${y} Z" fill="#f3f8f8"/>`;
    if (fill) g += `<path d="M${cx - 28} ${y + 28} L${cx - 24} ${y + 92} H${cx + 24} L${cx + 28} ${y + 28} Z" fill="${fill}"/>`;
    g += `<path d="M${cx - 30} ${y} L${cx - 24} ${y + 92} H${cx + 24} L${cx + 30} ${y}" fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
    return g + t(cx, y + 116, label, { mono: true, size: 14, w: 600, c: SOFT });
  };
  const panels = [
    ['Start', '', [JUICE, MILO, null], null, 'Juice in one glass, Milo in the other'],
    ['Pour 1', 'int temp = arr[j];', [null, MILO, JUICE], [0, 2], 'Juice goes into the extra glass'],
    ['Pour 2', 'arr[j] = arr[j + 1];', [MILO, null, JUICE], [1, 0], 'Milo goes into the first glass'],
    ['Pour 3', 'arr[j + 1] = temp;', [MILO, JUICE, null], [2, 1], 'Juice goes into the second glass'],
  ];
  let s = svgOpen(VW, VH, 'Swapping two drinks with an extra glass. Start: juice in the first glass, Milo in the second, the extra glass empty. Pour 1, int temp = arr[j]: juice into the extra glass. Pour 2, arr[j] = arr[j + 1]: Milo into the first glass. Pour 3, arr[j + 1] = temp: juice from the extra glass into the second glass. The drinks have swapped.', marker('gl-a', ORANGE, 14));
  panels.forEach(([title, code, fills, pour, line], k) => {
    const X = 10 + (k % 2) * (PWD + 10), Y = 10 + Math.floor(k / 2) * (PHT + 14), xs = [X + 68, X + 158, X + 248];
    const c = k ? OD : SOFT;
    s += card(X, Y, PWD, PHT, '', c) + tl(X + 20, Y + 38, title, { size: 17, w: 800, c });
    if (code) s += t(X + PWD - 20, Y + 38, code, { mono: true, size: 13.5, w: 600, c: OD, a: 'end' });
    if (pour) {
      const [a, b] = pour, x1 = xs[a], x2 = xs[b], top = Y + 52;
      s += `<path d="M${x1} ${Y + 98} C${x1} ${top} ${x2} ${top} ${x2} ${Y + 92}" fill="none" stroke="${ORANGE}" stroke-width="2.6" marker-end="url(#gl-a)"/>`;
    }
    ['arr[j]', 'arr[j+1]', 'temp'].forEach((lb, i) => { s += glass(xs[i], Y + 104, fills[i], lb); });
    s += t(X + PWD / 2, Y + 252, line, { size: 15, w: 700, c: SOFT });
  });
  return r1(s + '</svg>');
}

/** Part 3 story: compare two papers side by side and swap; after one pass the highest is at the end. */
export function bubblePapers() {
  const VW = 660, VH = 480;
  let s = svgOpen(VW, VH, 'Bubble sort with the quiz papers. Joy has 29 and Ben has 10, side by side. 29 is higher, so the two papers swap. After one pass through the row: Ben 10, Kim 14, Joy 29, Dan 13, Mia 37. The highest score, 37, has moved to the end.', marker('bp-a', ORANGE, 11));
  s += card(10, 10, 640, 238, 'Compare two papers side by side', OD);
  s += desk(30, 86, 600, 132) + swapArc(0, 1, 96, 'bp-a') + ROW(HANDED, 100, { 0: 'cmp', 1: 'cmp' });
  s += tl(32, 238, 'Joy has 29 and Ben has 10. 29 is higher, so the two papers swap.', { size: 14, w: 800, c: SOFT });
  s += card(10, 262, 640, 208, 'After one pass through the row', GD);
  s += desk(30, 306, 600, 132) + ROW([['Ben', 10], ['Kim', 14], ['Joy', 29], ['Dan', 13], ['Mia', 37]], 320, { 4: 'done' });
  s += tl(32, 458, 'The highest score, 37, has moved to the end, one swap at a time.', { size: 14, w: 800, c: GD });
  return r1(s + '</svg>');
}

/** Part 4 story: look at every paper that is not placed yet, find the lowest, swap it to the front of them. */
export function selectionPapers() {
  const VW = 660, VH = 356;
  let s = svgOpen(VW, VH, 'Selection sort with the quiz papers. Ben\'s 10 is already first. The teacher looks at the other four papers: Joy 29, Kim 14, Mia 37, Dan 13. The lowest of them is Dan\'s 13. Dan\'s paper and Joy\'s paper swap, so 13 is now second.', marker('sp-a', ORANGE, 11));
  s += card(10, 10, 640, 336, 'Find the lowest score, and put it in front', OD);
  // bracket over the papers that are not placed yet
  const bx1 = SX(1), bx2 = SX(4) + PW;
  s += `<path d="M${bx1} 84 V76 H${bx2} V84" fill="none" stroke="${SOFT}" stroke-width="1.8"/>`;
  s += t((bx1 + bx2) / 2, 68, 'The teacher looks at every paper that is not placed yet.', { size: 13, w: 800, c: SOFT });
  s += t(SC(0), 68, 'Placed', { size: 13, w: 800, c: GD });
  s += desk(30, 90, 600, 132) + ROW(HANDED.map((p, i) => (i === 0 ? ['Ben', 10] : i === 1 ? ['Joy', 29] : p)), 104, { 0: 'done', 4: 'low' });
  s += swapArc(1, 4, 226, 'sp-a', true);
  s += tl(SC(4) + 12, 252, 'lowest', { size: 13, w: 800, c: AMBER });
  s += tl(32, 304, "The lowest of the rest is Dan's 13. Dan's paper and Joy's paper", { size: 14, w: 800, c: SOFT });
  s += tl(32, 324, 'swap, so 13 is now second, and it stays there.', { size: 14, w: 800, c: SOFT });
  return r1(s + '</svg>');
}

/** Part 5 story: each new paper is slid into its place among the papers already in order. */
export function insertionPapers() {
  const VW = 660, VH = 390;
  let s = svgOpen(VW, VH, 'Insertion sort with the quiz papers. Ben 10, Kim 14, Joy 29, and Mia 37 are already in order on the desk. Dan hands in his paper last, with 13. Mia, Joy, and Kim slide one place right, and Dan\'s paper goes into the gap after Ben\'s 10.', marker('ip-a', ORANGE, 11) + marker('ip-g', SOFT, 10));
  s += card(10, 10, 640, 370, 'Slide each new paper into its place', OD);
  s += paper(SX(1) + 4, 58, 'Dan', 13, { state: 'cmp', rot: -5 });
  s += tl(SX(2) + 10, 92, 'Dan hands in his paper last.', { size: 14, w: 800, c: SOFT });
  s += tl(SX(2) + 10, 113, 'His score is 13.', { size: 14, w: 800, c: SOFT });
  s += `<path d="M${SC(1)} 168 V196" stroke="${ORANGE}" stroke-width="2.6" marker-end="url(#ip-a)"/>`;
  s += desk(30, 192, 600, 132);
  s += paper(SX(0), 206, 'Ben', 10) + gap(SX(1), 206) + paper(SX(2), 206, 'Kim', 14) + paper(SX(3), 206, 'Joy', 29) + paper(SX(4), 206, 'Mia', 37);
  [2, 3, 4].forEach((i) => { s += `<path d="M${SC(i) - 30} 338 H${SC(i) + 20}" stroke="${SOFT}" stroke-width="2" marker-end="url(#ip-g)"/>`; });
  s += t(SC(3), 360, 'Mia, Joy, and Kim slide one place right.', { size: 13.5, w: 800, c: SOFT });
  s += t(SC(1), 345, 'the gap', { size: 13, w: 800, c: GTXT });
  return r1(s + '</svg>');
}

/** Part 2: a nested loop is like a class schedule, shown as a phone schedule app (agenda view).
 *  Read from top to bottom: Day 1 with its 3 periods, then Day 2 with its 3 periods. Brackets on the right name the loops. */
export function schedulePic() {
  const VW = 660, VH = 590;
  const PX = 60, PY = 14, PWD = 268, PHT = 562, SX0 = PX + 12, SW = PWD - 24;
  const days = [['Day 1', 'Monday', [['7:30', 'ITC 120', 'Room 204'], ['9:00', 'Math', 'Room 108'], ['10:30', 'PE', 'Gym']]],
    ['Day 2', 'Tuesday', [['7:30', 'IT 110', 'Lab 2'], ['9:00', 'English', 'Room 110'], ['10:30', 'ITC 120', 'Room 204']]]];
  let s = svgOpen(VW, VH, 'A phone schedule app. Day 1, Monday: 7:30 ITC 120, 9:00 Math, 10:30 PE. Day 2, Tuesday: 7:30 IT 110, 9:00 English, 10:30 ITC 120. You go through all the periods of Day 1 before Day 2 starts. The outer loop goes through the days, and the inner loop goes through the periods of one day.');
  // phone body
  s += `<rect x="${PX + 3}" y="${PY + 5}" width="${PWD}" height="${PHT}" rx="34" fill="#00000018"/>`;
  s += `<rect x="${PX}" y="${PY}" width="${PWD}" height="${PHT}" rx="34" fill="#26343a" stroke="${INK}" stroke-width="1.5"/>`;
  s += `<rect x="${SX0}" y="${PY + 12}" width="${SW}" height="${PHT - 24}" rx="24" fill="${PAPER}"/>`;
  s += `<rect x="${PX + PWD / 2 - 34}" y="${PY + 20}" width="68" height="16" rx="8" fill="#26343a"/>`;
  s += tl(SX0 + 20, PY + 34, '9:41', { size: 11, w: 800 });
  // app header
  s += `<rect x="${SX0}" y="${PY + 46}" width="${SW}" height="44" fill="${OD}"/>`;
  s += tl(SX0 + 16, PY + 74, 'My class schedule', { size: 15, w: 800, c: W });
  let y = PY + 100;
  const groups = [];
  days.forEach(([d, wd, list]) => {
    const top = y;
    s += `<rect x="${SX0}" y="${y}" width="${SW}" height="34" fill="${OW}"/>` + tl(SX0 + 16, y + 23, d, { size: 14.5, w: 800, c: OD }) + t(SX0 + SW - 16, y + 23, wd, { size: 12.5, w: 700, c: OD, a: 'end' });
    y += 34;
    list.forEach(([tm, sub, room], i) => {
      s += `<rect x="${SX0}" y="${y}" width="${SW}" height="58" fill="${W}"/>`;
      s += tl(SX0 + 16, y + 34, tm, { size: 13, w: 700, c: SOFT });
      s += `<rect x="${SX0 + 64}" y="${y + 12}" width="4" height="34" rx="2" fill="${ORANGE}"/>`;
      s += tl(SX0 + 78, y + 27, sub, { size: 15, w: 800, c: '#23396b' }) + tl(SX0 + 78, y + 45, `Period ${i + 1}, ${room}`, { size: 11.5, w: 700, c: SOFT });
      if (i < 2) s += `<line x1="${SX0 + 16}" y1="${y + 58}" x2="${SX0 + SW - 16}" y2="${y + 58}" stroke="${LINE}" stroke-width="1.2"/>`;
      y += 58;
    });
    groups.push([top, y]);
    y += 10;
  });
  // brackets and labels on the right
  const BX = PX + PWD + 22;
  groups.forEach(([a, b], k) => {
    s += `<path d="M${BX} ${a + 4} H${BX + 10} V${b - 4} H${BX}" fill="none" stroke="${ORANGE}" stroke-width="2.2"/>`;
    const my = (a + b) / 2;
    s += tl(BX + 22, my - 12, `Day ${k + 1}`, { size: 15, w: 800, c: OD });
    s += tl(BX + 22, my + 10, `The inner loop goes through`, { size: 13.5, w: 700, c: SOFT });
    s += tl(BX + 22, my + 29, `periods 1, 2, and 3${k ? ' again' : ''}.`, { size: 13.5, w: 700, c: SOFT });
  });
  const gy = groups[0][1] + 5;
  s += tl(BX + 22, gy - 2, 'Then the outer loop', { size: 13.5, w: 800, c: OD }) + tl(BX + 22, gy + 16, 'moves to the next day.', { size: 13.5, w: 800, c: OD });
  return r1(s + '</svg>');
}
