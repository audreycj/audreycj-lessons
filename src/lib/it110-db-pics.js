// IT 110 "Databases and database management systems": pictures (chat 84).
// Same detailed clean kit as the information systems lessons: the helpers come from it110-is-pics2.js (KIT).
// The canteen pre-order app and every name, number, and phone number in these pictures are made up.
import { KIT } from './it110-is-pics2.js';
const { INK, SOFT, MUTED, LINE, WASH, BLUE, BLUE2, BLUEW, ORANGE, ORANGEW, ORANGEI, GREEN, GREENW, GREENI, RED, REDW, AMBER, AMBERW, WOOD, WOOD2,
  STUDENTS, MANAGER, T, R, L, C, E, P, G, wrap, ARR, strip, who, stander, counter, cabinet, monitor, keyboard, laptop, phone, rack, card, shadow, appWin, btn, checkMark, smallTag, speech, docCard, tabletD, scenePanel, clipboard } = KIT;

const NAVY = '#2f4f7d', GOLD = '#c98a12', GOLDW = '#fbefd3';
const xMark = (x, y, r = 9, f = RED) => C(x, y, r, f) + L(x - r * 0.42, y - r * 0.42, x + r * 0.42, y + r * 0.42, '#fff', 2.2) + L(x + r * 0.42, y - r * 0.42, x - r * 0.42, y + r * 0.42, '#fff', 2.2);
// a database drum (cylinder). x, y = top-left of the body
const drum = (x, y, w, h, f = BLUE, label = '', o = {}) => {
  const ry = w * 0.16;
  let g = P(`M${x} ${y} L${x} ${y + h} A${w / 2} ${ry} 0 0 0 ${x + w} ${y + h} L${x + w} ${y}`, f, INK, 1.6);
  [0.36, 0.68].forEach((k) => { g += P(`M${x} ${y + h * k} A${w / 2} ${ry} 0 0 0 ${x + w} ${y + h * k}`, 'none', 'rgba(255,255,255,0.55)', 1.4); });
  g += E(x + w / 2, y, w / 2, ry, o.top ?? '#6f97cc', INK, 1.6);
  if (label) g += T(x + w / 2, y + h * 0.55 + 4, label, { size: o.size ?? 12, w: 800, c: '#fff', a: 'middle' });
  return g;
};
// a small table: title bar + header row + rows. cols = [[name, width]], hl = row index to highlight, hc = column index to highlight
const tbl = (x, y, title, cols, rows, o = {}) => {
  const rh = o.rh ?? 22, w = cols.reduce((s, c) => s + c[1], 0), h = 26 + rh * (rows.length + 1);
  const head = o.head ?? NAVY, fs = o.size ?? 11;
  let g = shadow(x, y, w, h, 6) + R(x, y, w, h, { r: 6, f: '#fff', s: '#b9c3d1', sw: 1.2 });
  g += `<path d="M${x + 6} ${y} L${x + w - 6} ${y} Q${x + w} ${y} ${x + w} ${y + 6} L${x + w} ${y + 26} L${x} ${y + 26} L${x} ${y + 6} Q${x} ${y} ${x + 6} ${y} Z" fill="${head}"/>` + T(x + 10, y + 17.5, title, { size: 12, w: 800, c: '#fff' });
  g += R(x, y + 26, w, rh, { f: '#eef2f7' });
  let cx = x;
  cols.forEach(([t, cw], j) => {
    if (o.keys && o.keys[j]) { const k = o.keys[j], kw = k.length * 6.6 + 10; g += R(cx + 6, y + 26 + rh / 2 - 7, kw, 14, { r: 7, f: k === 'PK' ? GOLD : BLUE }) + T(cx + 6 + kw / 2, y + 26 + rh / 2 + 3.5, k, { size: 8.5, w: 800, c: '#fff', a: 'middle' }); g += T(cx + 12 + kw, y + 26 + rh / 2 + 4, t, { size: fs - 1, w: 700, c: SOFT, mono: true }); }
    else g += T(cx + 8, y + 26 + rh / 2 + 4, t, { size: fs - 1, w: 700, c: SOFT, mono: true });
    if (j) g += L(cx, y + 26, cx, y + h - 1, '#e1e6ed', 1);
    cx += cw;
  });
  rows.forEach((r, i) => {
    const ry = y + 26 + rh * (i + 1);
    g += L(x, ry, x + w, ry, '#e1e6ed', 1);
    if (o.hl === i) g += R(x + 1.5, ry + 1.5, w - 3, rh - 3, { r: 3, f: o.hlFill ?? AMBERW, s: o.hlStroke ?? GOLD, sw: 1.6 });
    let rx = x;
    r.forEach((t, j) => {
      if (o.hc && o.hc[0] === i && o.hc[1] === j) g += R(rx + 3, ry + 3, cols[j][1] - 6, rh - 6, { r: 3, f: o.hcFill ?? '#fff', s: o.hcStroke ?? ORANGE, sw: 2 });
      g += T(rx + 8, ry + rh / 2 + 4, t, { size: fs, w: 500, c: (o.dim && o.dim(i, j)) ? '#aab3c0' : INK });
      rx += cols[j][1];
    });
  });
  return g;
};
const tblW = (cols) => cols.reduce((s, c) => s + c[1], 0);
const tblH = (n, rh = 22) => 26 + rh * (n + 1);
const label = (x, y, t, c = SOFT, size = 12.5, a = 'middle') => T(x, y, t, { size, w: 700, c, a });
const tag = (x, y, t, f = BLUE) => { const w = t.length * 7.4 + 22; return R(x - w / 2, y, w, 24, { r: 12, f }) + T(x, y + 16.5, t, { size: 12.5, w: 800, c: '#fff', a: 'middle' }); };

/* ---------------- Part 1 ---------------- */

// A notebook lying open on the counter, with handwritten-style order lines (no handwriting font)
const notebook = (x, y, w, h, lines) => {
  let g = R(x - 4, y + 4, w + 8, h, { r: 4, f: '#7a4b2a', s: INK, sw: 1.4 }) + R(x, y, w / 2, h, { r: 2, f: '#fffdf6', s: INK, sw: 1.2 }) + R(x + w / 2, y, w / 2, h, { r: 2, f: '#fffdf6', s: INK, sw: 1.2 });
  for (let yy = y + 14; yy < y + h - 4; yy += 11) g += L(x + 4, yy, x + w - 4, yy, '#cfe0ef', 0.8);
  g += L(x + 12, y + 2, x + 12, y + h - 2, '#f0a9a0', 0.9);
  lines.forEach((t, k) => { g += T(x + 16, y + 12 + k * 11, t, { size: 7.4, w: 600, c: '#2c3e66' }); });
  return g;
};
// one person's record line (a white card with a name and a phone number)
const recLine = (x, y, w, name, phoneNo, bad) => R(x, y, w, 46, { r: 7, f: bad ? REDW : '#fff', s: bad ? RED : '#c3cbd6', sw: bad ? 1.8 : 1.2 }) + T(x + 12, y + 19, name, { size: 12.5, w: 800 }) + T(x + 12, y + 37, phoneNo, { size: 12.5, w: 600, c: bad ? RED : SOFT, mono: true });

export function filesPic() {
  const W = 660, H = 412;
  let b = R(0, 0, W, H, { r: 16, f: WASH });
  const cols = [[16, 'Canteen order notebook', 'Kept by the canteen'], [232, 'Cashier\'s spreadsheet', 'Kept by the cashier'], [448, 'Student records', 'Kept by the registrar']];
  cols.forEach(([x, t, who2], k) => {
    b += R(x, 16, 196, 300, { r: 12, f: '#fff', s: LINE, sw: 1.2 }) + T(x + 98, 42, t, { size: 13.5, w: 800, a: 'middle' }) + T(x + 98, 60, who2, { size: 11.5, w: 600, c: MUTED, a: 'middle' });
  });
  // 1 notebook on a counter
  b += counter(30, 176, 168, 60, { panels: 2 }) + notebook(40, 96, 150, 76, ['Mon  11:50', 'Ana Cruz', '0917 555 0142', 'Adobo rice  x1', 'Ben Reyes', 'Pancit  x1']);
  // 2 cashier laptop with a spreadsheet
  b += laptop(256, 96, 148, (x, y, w, h) => {
    let g = R(x, y, w, 12, { f: '#1f7a4a' }) + T(x + 5, y + 9, 'payments.xlsx', { size: 7, w: 700, c: '#fff' });
    const cw = [52, w - 52];
    ['Name', 'Phone'].forEach((t, j) => { g += R(x + (j ? cw[0] : 0), y + 12, cw[j], 12, { f: '#eef2f0', s: '#c9d3cd', sw: 0.6 }) + T(x + (j ? cw[0] : 0) + 3, y + 21, t, { size: 6.8, w: 700, c: SOFT }); });
    [['Ana Cruz', '0917 555 0142'], ['Ben Reyes', '0927 555 0388'], ['Carla Diaz', '0935 555 0611']].forEach((r, i) => r.forEach((t, j) => { g += R(x + (j ? cw[0] : 0), y + 24 + i * 12, cw[j], 12, { f: i === 0 ? '#fff8e5' : '#fff', s: '#d5dbe4', sw: 0.6 }) + T(x + (j ? cw[0] : 0) + 3, y + 33 + i * 12, t, { size: 6.8, w: 600, c: INK }); }));
    return g;
  }) + counter(244, 206, 172, 30, { panels: 1 });
  // 3 registrar: filing cabinet + monitor
  b += cabinet(468, 104, 52, 132, ['A–F', 'G–L', 'M–R', 'S–Z']) + monitor(536, 116, 92, 62, (x, y, w, h) => R(x, y, w, 10, { f: NAVY }) + T(x + 4, y + 7.5, 'Student record', { size: 6.5, w: 700, c: '#fff' }) + T(x + 4, y + 21, 'Ana Cruz', { size: 7.5, w: 800 }) + T(x + 4, y + 31, 'BSIT 1A', { size: 6.8, w: 600, c: SOFT }) + R(x + 3, y + 35, w - 6, 11, { r: 2, f: REDW }) + T(x + 6, y + 43, '0918 555 7781', { size: 6.8, w: 700, c: RED }));
  // the three copies of Ana's record
  b += recLine(30, 252, 168, 'Ana Cruz', '0917 555 0142', false) + recLine(246, 252, 168, 'Ana Cruz', '0917 555 0142', false) + recLine(462, 252, 168, 'Ana Cruz', '0918 555 7781', true);
  b += T(546, 308, 'new number', { size: 11, w: 700, c: RED, a: 'middle' });
  // "not equal" sign between the old copies and the new one
  b += C(438, 275, 13, RED) + L(431, 271, 445, 271, '#fff', 2.4) + L(431, 279, 445, 279, '#fff', 2.4) + L(441, 266, 435, 284, '#fff', 2.2);
  // labels: redundancy (amber bracket over all three) and inconsistency (red, matches the sign)
  b += P('M30 326 L30 336 L630 336 L630 326', 'none', AMBER, 2.2) + L(180, 336, 180, 350, AMBER, 2.2);
  b += tag(180, 350, 'Data redundancy', AMBER) + T(180, 394, 'the same data in three places', { size: 12.5, w: 600, c: SOFT, a: 'middle' });
  b += C(420, 362, 11, RED) + L(414, 358.5, 426, 358.5, '#fff', 2.2) + L(414, 365.5, 426, 365.5, '#fff', 2.2) + L(423, 354, 417, 370, '#fff', 2);
  b += tag(512, 350, 'Data inconsistency', RED) + T(512, 394, 'the copies do not match', { size: 12.5, w: 600, c: SOFT, a: 'middle' });
  return wrap(W, H, 'Three separate files before the canteen app. The canteen keeps an order notebook, the cashier keeps a spreadsheet, and the registrar keeps the student records. Each one stores Ana Cruz and her phone number. The registrar has her new number, 0918 555 7781, but the notebook and the spreadsheet still have the old number, 0917 555 0142, so a not-equal sign stands between them. Labels: data redundancy, the same data in three places; data inconsistency, the copies do not match.', b);
}



// the people who work with a database
export function dbUsersPic() {
  const W = 700, H = 600;
  let b = R(0, 0, W, H, { r: 16, f: WASH });
  // top: the shared database
  b += R(220, 14, 260, 112, { r: 14, f: '#fff', s: LINE, sw: 1.2 }) + rack(244, 26, 52, 88, 4) + drum(330, 38, 62, 62, BLUE, 'Canteen', { size: 10.5 }) + T(412, 64, 'DBMS', { size: 12, w: 800, c: SOFT }) + T(412, 82, '+ database', { size: 12, w: 800, c: SOFT });
  b += T(350, 146, 'All of them work with the same database.', { size: 12.5, w: 700, c: BLUE, a: 'middle' });
  const CW = 214, CH = 212, X0 = 16, Y0 = 160;
  const ppl = [
    [{ ...STUDENTS[0], arms: 'side', mood: 'smile' }, 'End user', ['A student orders', 'lunch on a phone.'], ORANGE, (x, y) => phone(x + 112, y + 30, 52, 88, (px, py, pw) => R(px, py, pw, 9, { r: 1, f: ORANGE }) + [0, 1, 2].map((j) => R(px + 2, py + 13 + j * 13, pw - 4, 10, { r: 2, f: '#eef2f7' })).join(''))],
    [{ ...MANAGER, arms: 'side', mood: 'smile' }, 'End user', ['The canteen staff see', 'the orders on a tablet.'], ORANGE, (x, y) => tabletD(x + 104, y + 48, 92, 64, (tx, ty, tw) => R(tx, ty, tw, 10, { f: ORANGE }) + [0, 1, 2].map((j) => R(tx + 3, ty + 14 + j * 11, tw - 6, 8, { r: 1.5, f: '#eef2f7' })).join(''))],
    [{ shirt: '#6e3f5a', top: 'tee', hairStyle: 'long', mood: 'smile' }, 'Database designer', ['Plans the tables', 'and how they link.'], BLUE, (x, y) => R(x + 104, y + 30, 96, 78, { r: 3, f: '#fff', s: INK, sw: 1.4 }) + R(x + 100, y + 106, 104, 5, { r: 2, f: '#c3cad5', s: INK, sw: 1 }) + [[112, 42], [160, 42], [136, 78]].map(([bx, by]) => R(x + bx, y + by, 32, 20, { r: 2, f: '#f4f8fd', s: BLUE, sw: 1.2 }) + R(x + bx, y + by, 32, 6, { r: 1, f: BLUE })).join('') + L(x + 144, y + 52, x + 160, y + 52, INK, 1.2) + L(x + 136, y + 62, x + 148, y + 78, INK, 1.2) + L(x + 176, y + 62, x + 160, y + 78, INK, 1.2)],
    [{ shirt: '#2b3446', top: 'tee', hairStyle: 'short', glasses: true, skin: '#d9a77f' }, 'Application developer', ['Writes the app that', 'uses the database.'], BLUE, (x, y) => laptop(x + 108, y + 56, 86, (lx, ly) => [0, 1, 2, 3, 4].map((j) => L(lx + 5 + (j % 2) * 7, ly + 7 + j * 8, lx + 5 + (j % 2) * 7 + 26 + (j * 9) % 18, ly + 7 + j * 8, ['#7aa7e0', '#e9a83a', '#7aa7e0', '#8fd19e', '#7aa7e0'][j], 2.4)).join(''))],
    [{ shirt: '#3f6fa8', top: 'collar', hairStyle: 'side', lanyard: '#2f4f7d' }, 'Database administrator', ['Runs, protects, and', 'backs up the database.'], BLUE, (x, y) => rack(x + 124, y + 22, 56, 104, 4)],
    [{ shirt: '#3f8a5a', top: 'polo', hairStyle: 'bun', skin: '#c99272' }, 'Data analyst', ['Studies the data,', 'such as the top meals.'], BLUE, (x, y) => monitor(x + 104, y + 40, 96, 64, (mx, my, mw, mh) => T(mx + 4, my + 10, 'Top meals', { size: 7.5, w: 800 }) + [0.9, 0.65, 0.45, 0.3].map((v, j) => R(mx + 6 + j * 21, my + mh - 4 - v * (mh - 18), 15, v * (mh - 18), { f: j === 0 ? ORANGE : BLUE2 })).join(''))],
  ];
  ppl.forEach(([o, role, what, f, obj], k) => {
    const x = X0 + (k % 3) * (CW + 13), y = Y0 + Math.floor(k / 3) * (CH + 12);
    b += R(x, y, CW, CH, { r: 12, f: '#fff', s: LINE, sw: 1.2 });
    b += who(x + 58, y + 26, 0.58, o) + obj(x, y);
    b += L(x + 12, y + 113, x + CW - 12, y + 113, '#e1e6ed', 1.2);
    b += tag(x + CW / 2, y + 126, role, f) + T(x + CW / 2, y + 174, what[0], { size: 12, w: 600, c: SOFT, a: 'middle' }) + T(x + CW / 2, y + 192, what[1], { size: 12, w: 600, c: SOFT, a: 'middle' });
  });
  return wrap(W, H, 'The people who work with the canteen database. At the top, a server that runs the DBMS and the database. All of them work with the same database. End users: a student who orders lunch on a phone, and the canteen staff who see the orders on a tablet. A database designer who plans the tables and how they link, at a whiteboard. An application developer who writes the app that uses the database, at a laptop. A database administrator who runs, protects, and backs up the database, beside a server. A data analyst who studies the data, such as the top meals, at a monitor with a chart.', b);
}

/* ---------------- Part 2 ---------------- */


// small icons for the relationship picture
const bust = (x, y, o) => G(x, y, 0.3, `<g>${KIT.person({ ...o, arms: 'side' })}</g>`);
const idCard = (x, y, name) => R(x, y, 70, 46, { r: 5, f: '#fff', s: INK, sw: 1.3 }) + R(x, y, 70, 11, { r: 4, f: NAVY }) + T(x + 35, y + 8.5, 'STUDENT ID', { size: 6.5, w: 800, c: '#fff', a: 'middle' }) + R(x + 6, y + 16, 18, 22, { r: 2, f: '#dfe6f0' }) + C(x + 15, y + 24, 4.5, '#b9c3d1') + T(x + 30, y + 25, name, { size: 7.5, w: 800 }) + L(x + 30, y + 32, x + 62, y + 32, '#c9d2df', 2);
const slip = (x, y, n) => R(x, y, 50, 34, { r: 4, f: '#fff', s: INK, sw: 1.2 }) + T(x + 25, y + 14, 'Order', { size: 8, w: 700, c: MUTED, a: 'middle' }) + T(x + 25, y + 27, n, { size: 10.5, w: 800, a: 'middle' });
const plate = (x, y, name, f = '#c97a3a') => E(x, y, 26, 11, '#fff', INK, 1.3) + E(x, y - 1, 18, 7, '#f3ecdc') + E(x + 5, y - 3, 9, 4.5, f, INK, 0.8) + E(x - 7, y - 2, 7, 4, '#fdfaf2', INK, 0.8) + T(x, y + 26, name, { size: 11, w: 700, a: 'middle' });

export function relKindsPic() {
  const W = 680, H = 560;
  let b = R(0, 0, W, H, { r: 16, f: WASH });
  const band = (y, h, title, l1, l2) => R(16, y, W - 32, h, { r: 12, f: '#fff', s: LINE, sw: 1.2 }) + T(34, y + 30, title, { size: 15.5, w: 800 }) + T(34, y + 54, l1, { size: 12.5, w: 600, c: SOFT }) + T(34, y + 73, l2, { size: 12.5, w: 600, c: SOFT });
  const num = (x, y, t) => T(x, y, t, { size: 13, w: 800, c: ORANGE, a: 'middle', halo: true });
  const stud = (x, y, o, n) => G(x, y, 0.42, KIT.person({ ...o, arms: 'side' })) + T(x, y + 82, n, { size: 12, w: 700, a: 'middle' });
  // 1:1
  b += band(16, 128, 'One-to-one (1:1)', 'Each student has one ID card.', 'Each ID card belongs to one student.');
  b += stud(330, 32, STUDENTS[0], 'Ana') + L(362, 70, 520, 70, INK, 1.8) + num(380, 62, '1') + num(500, 62, '1') + idCard(530, 46, 'Ana Cruz');
  // 1:M
  b += band(156, 162, 'One-to-many (1:M)', 'One student places many orders.', 'Each order belongs to one student.');
  b += stud(330, 186, STUDENTS[1], 'Ben');
  [[540, 172], [540, 220], [540, 268]].forEach(([x, y], k) => { b += L(362, 226, x, y + 17, INK, 1.6) + slip(x, y, ['#1041', '#1045', '#1052'][k]); });
  b += num(380, 216, '1') + T(602, 248, 'many', { size: 12.5, w: 800, c: ORANGE });
  // M:N
  b += band(330, 214, 'Many-to-many (M:N)', 'A student orders many meals.', 'A meal is ordered by many students.');
  const studs = [[330, 346, STUDENTS[0], 'Ana'], [330, 448, STUDENTS[1], 'Ben']];
  const meals = [[548, 368, 'Adobo rice', '#8a4b22'], [548, 438, 'Pancit', '#e0b04a'], [548, 508, 'Tapsilog', '#c0502e']];
  [[0, 0], [0, 1], [1, 0], [1, 2]].forEach(([s2, m]) => { b += L(362, studs[s2][1] + 38, 518, meals[m][1], INK, 1.5); });
  studs.forEach(([x, y, o, n]) => { b += stud(x, y, o, n); });
  meals.forEach(([x, y, n, f]) => { b += plate(x, y, '', f) + T(x + 34, y + 4, n, { size: 12, w: 700 }); });
  return wrap(W, H, 'The three kinds of relationships. One-to-one: Ana has one student ID card, and each ID card belongs to one student. One-to-many: Ben places three orders, 1041, 1045, and 1052, and each order belongs to one student. Many-to-many: Ana orders adobo rice and pancit, and Ben orders adobo rice and tapsilog, so a student orders many meals and a meal is ordered by many students.', b);
}

// three related tables: primary keys and foreign keys
export function keysPic() {
  const W = 700, H = 410;
  let b = R(0, 0, W, H, { r: 16, f: WASH });
  const sc = [['student_no', 112], ['name', 96], ['phone', 116]];
  const mc = [['meal_id', 90], ['meal_name', 104], ['price', 62]];
  const oc = [['order_no', 104], ['student_no', 116], ['meal_id', 98], ['pickup', 72]];
  const SX = 16, SY = 16, MX = 700 - 16 - tblW(mc), MY = 16, OX = 120, OY = 236;
  b += tbl(SX, SY, 'Students', sc, [['2025-0457', 'Ana Cruz', '0918 555 7781'], ['2025-0611', 'Ben Reyes', '0927 555 0388']], { keys: ['PK'], hl: 0, hlFill: GREENW, hlStroke: GREEN });
  b += tbl(MX, MY, 'Meals', mc, [['M01', 'Pancit', '70'], ['M03', 'Adobo rice', '85']], { keys: ['PK'], hl: 1, hlFill: GREENW, hlStroke: GREEN });
  b += tbl(OX, OY, 'Orders', oc, [['1043', '2025-0457', 'M03', '11:50'], ['1044', '2025-0611', 'M01', '12:00']], { keys: ['PK', 'FK', 'FK'], hl: 0 });
  // arrows from the foreign key boxes of order 1043 to the matching rows
  const r0 = OY + 26 + 22 + 11;
  b += ARR(OX + 104 + 40, r0 - 9, SX + 70, SY + 26 + 44 + 2, BLUE, 2.2);
  b += ARR(OX + 104 + 116 + 40, r0 - 9, MX + 50, MY + 26 + 66 + 2, BLUE, 2.2);
  b += label(250, 172, 'matches Ana', BLUE, 12) + label(470, 172, 'matches Adobo rice', BLUE, 12);
  // legend
  const ly = 352;
  b += R(16, ly, 668, 44, { r: 10, f: '#fff', s: LINE, sw: 1.2 });
  b += R(30, ly + 15, 26, 14, { r: 7, f: GOLD }) + T(43, ly + 25.5, 'PK', { size: 8.5, w: 800, c: '#fff', a: 'middle' }) + T(64, ly + 27, 'primary key (unique in its table)', { size: 12.5, w: 600, c: SOFT });
  b += R(330, ly + 15, 26, 14, { r: 7, f: BLUE }) + T(343, ly + 25.5, 'FK', { size: 8.5, w: 800, c: '#fff', a: 'middle' }) + T(364, ly + 27, 'foreign key (a primary key of another table)', { size: 12.5, w: 600, c: SOFT });
  return wrap(W, H, 'The Students, Meals, and Orders tables. student_no is the primary key of Students, meal_id is the primary key of Meals, and order_no is the primary key of Orders. In the Orders table, student_no and meal_id are foreign keys. Order 1043 has student_no 2025-0457, which matches Ana Cruz in Students, and meal_id M03, which matches Adobo rice in Meals.', b);
}

// entity-relationship diagram (crow's foot notation)
const ent = (x, y, w, name, attrs) => {
  const h = 34 + attrs.length * 22 + 8;
  let g = shadow(x, y, w, h, 6) + R(x, y, w, h, { r: 7, f: '#fff', s: INK, sw: 1.6 }) + `<path d="M${x + 7} ${y} L${x + w - 7} ${y} Q${x + w} ${y} ${x + w} ${y + 7} L${x + w} ${y + 32} L${x} ${y + 32} L${x} ${y + 7} Q${x} ${y} ${x + 7} ${y} Z" fill="${NAVY}" stroke="${INK}" stroke-width="1.6"/>` + T(x + w / 2, y + 21.5, name, { size: 14, w: 800, c: '#fff', a: 'middle' });
  attrs.forEach(([k, t], i) => {
    const ay = y + 34 + i * 22;
    if (k) { const kw = k.length * 6.6 + 10; g += R(x + 8, ay + 5, kw, 14, { r: 7, f: k === 'PK' ? GOLD : BLUE }) + T(x + 8 + kw / 2, ay + 15.5, k, { size: 8.5, w: 800, c: '#fff', a: 'middle' }); }
    g += T(x + 40, ay + 16, t, { size: 12, w: k === 'PK' ? 700 : 500, mono: true, c: INK });
  });
  return g;
};
// crow's foot "many" end at (x, y) pointing toward dir (+1 = the entity is to the right)
const many = (x, y, dir) => L(x - dir * 16, y, x, y - 9, INK, 1.8) + L(x - dir * 16, y, x, y + 9, INK, 1.8) + L(x - dir * 22, y - 8, x - dir * 22, y + 8, INK, 1.8);
const one = (x, y, dir) => L(x - dir * 12, y - 8, x - dir * 12, y + 8, INK, 1.8) + L(x - dir * 18, y - 8, x - dir * 18, y + 8, INK, 1.8);
export function erPic() {
  const W = 700, H = 336;
  let b = R(0, 0, W, H, { r: 16, f: WASH });
  b += ent(20, 40, 170, 'Students', [['PK', 'student_no'], ['', 'name'], ['', 'phone']]);
  b += ent(265, 40, 170, 'Orders', [['PK', 'order_no'], ['FK', 'student_no'], ['FK', 'meal_id'], ['', 'pickup_time']]);
  b += ent(510, 40, 170, 'Meals', [['PK', 'meal_id'], ['', 'meal_name'], ['', 'price'], ['', 'stock']]);
  const y = 100;
  b += L(190, y, 265, y, INK, 1.8) + one(190, y, -1) + many(265, y, 1) + L(435, y, 510, y, INK, 1.8) + many(435, y, -1) + one(510, y, 1);
  b += T(227, y - 14, 'places', { size: 12, w: 700, c: SOFT, a: 'middle' }) + T(472, y - 14, 'is in', { size: 12, w: 700, c: SOFT, a: 'middle' });
  // legend
  const ly = 194;
  b += R(20, ly, 660, 126, { r: 12, f: '#fff', s: LINE, sw: 1.2 }) + T(38, ly + 26, 'How to read the lines', { size: 13.5, w: 800 });
  b += L(40, ly + 56, 100, ly + 56, INK, 1.8) + one(100, ly + 56, 1) + T(116, ly + 61, 'one', { size: 12.5, w: 700, c: SOFT });
  b += L(40, ly + 92, 100, ly + 92, INK, 1.8) + many(100, ly + 92, 1) + T(116, ly + 97, 'many', { size: 12.5, w: 700, c: SOFT });
  b += T(210, ly + 61, 'One student places many orders. Each order is placed by one student.', { size: 12, w: 600, c: SOFT });
  b += T(210, ly + 83, 'One meal is in many orders. Each order is for one meal.', { size: 12, w: 600, c: SOFT });
  b += T(210, ly + 105, 'Students and Meals are many-to-many, through the Orders table.', { size: 12, w: 700, c: BLUE });
  return wrap(W, H, 'An entity-relationship diagram of the canteen database in crow\'s foot notation. Three boxes: Students with student_no as primary key, name, and phone; Orders with order_no as primary key, student_no and meal_id as foreign keys, and pickup_time; Meals with meal_id as primary key, meal_name, price, and stock. A line from Students to Orders, labeled places, has one bar at Students and a crow\'s foot at Orders. A line from Meals to Orders, labeled is in, has one bar at Meals and a crow\'s foot at Orders. The legend says that one student places many orders, one meal is in many orders, and Students and Meals are many-to-many through the Orders table.', b);
}

/* ---------------- Part 3 ---------------- */


/* ---------------- Part 4 ---------------- */

/* ---------- shared helpers for realistic screens (chat 85 redraw) ---------- */
let _cid = 0;
const clipR = (x, y, w, h, r, body) => { const id = 'dbc' + (++_cid); return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><g clip-path="url(#${id})">${body}</g>`; };
// phone status bar: time, camera island, signal, wifi, battery
const statusBar = (x, y, w) => {
  let g = T(x + 18, y + 16, '11:50', { size: 9.5, w: 700 }) + R(x + w / 2 - 22, y + 6, 44, 13, { r: 6.5, f: '#0d1118' });
  const bx = x + w - 66;
  [3, 5, 7, 9].forEach((hh, k) => { g += R(bx + k * 3.6, y + 15 - hh, 2.4, hh, { r: 0.8, f: INK }); });
  const wx = x + w - 44, wy = y + 15;
  g += P(`M${wx - 6} ${wy - 6} Q${wx} ${wy - 11} ${wx + 6} ${wy - 6}`, 'none', INK, 1.4) + P(`M${wx - 3.6} ${wy - 3.4} Q${wx} ${wy - 6.4} ${wx + 3.6} ${wy - 3.4}`, 'none', INK, 1.4) + C(wx, wy - 0.8, 1.3, INK);
  g += R(x + w - 33, y + 7, 19, 9.5, { r: 2.6, f: 'none', s: INK, sw: 1 }) + R(x + w - 31.5, y + 8.5, 13, 6.5, { r: 1.4, f: INK }) + R(x + w - 13.3, y + 10, 1.8, 3.5, { r: 0.8, f: INK });
  return g;
};
// a modern phone. content(cx, cy, cw, ch) is the screen area below the status bar
const phone2 = (x, y, w, h, content) => {
  let g = R(x - 2.2, y + 78, 3, 26, { r: 1.2, f: '#2a3242' }) + R(x - 2.2, y + 112, 3, 26, { r: 1.2, f: '#2a3242' }) + R(x + w - 0.8, y + 96, 3, 40, { r: 1.2, f: '#2a3242' });
  g += R(x, y, w, h, { r: 28, f: '#1b2230', s: '#0d1118', sw: 1.4 });
  const sx = x + 6, sy = y + 6, sw = w - 12, sh = h - 12;
  g += clipR(sx, sy, sw, sh, 23, R(sx, sy, sw, sh, { f: '#fff' }) + statusBar(sx, sy, sw) + content(sx, sy + 24, sw, sh - 24));
  return g + R(x + w / 2 - 32, y + h - 13, 64, 4, { r: 2, f: '#1b2230' });
};
// food photo stand-in: a plate of adobo rice on a table
const foodThumb = (x, y, w, h, kind = 'adobo') => {
  const cx = x + w / 2, cy = y + h / 2 + 2;
  let g = R(x, y, w, h, { r: 8, f: '#e9d3b5' }) + L(x, y + h * 0.3, x + w, y + h * 0.22, '#dcc19c', 1) + L(x, y + h * 0.78, x + w, y + h * 0.7, '#dcc19c', 1);
  g += E(cx + 2, cy + 3, w * 0.34, h * 0.36, 'rgba(70,40,10,0.12)') + E(cx, cy, w * 0.34, h * 0.36, '#fff', '#cdbfa9', 1.2) + E(cx, cy, w * 0.26, h * 0.27, '#f8f4ec');
  if (kind === 'adobo') {
    g += E(cx - w * 0.1, cy, w * 0.11, h * 0.17, '#fdfcf8', '#ddd5c4', 0.9);
    [[-0.13, -0.05], [-0.08, 0.06], [-0.12, 0.08], [-0.06, -0.07]].forEach(([dx, dy]) => { g += E(cx + w * dx, cy + h * dy, 1.6, 0.9, '#e8e1d2'); });
    g += E(cx + w * 0.1, cy + h * 0.03, w * 0.13, h * 0.15, '#6a3417');
    [[0.05, -0.04, 0.06], [0.14, 0.02, 0.065], [0.07, 0.08, 0.055]].forEach(([dx, dy, s]) => { g += E(cx + w * dx, cy + h * dy, w * s, h * s * 1.1, '#7d4221', '#4f250f', 0.8) + E(cx + w * dx - 1.5, cy + h * dy - 1.5, w * s * 0.45, h * s * 0.35, '#a0603a'); });
    g += L(cx + w * 0.08, cy - h * 0.1, cx + w * 0.11, cy - h * 0.12, '#5aa04a', 1.6) + L(cx + w * 0.15, cy - h * 0.04, cx + w * 0.18, cy - h * 0.05, '#5aa04a', 1.6);
  } else {
    // pancit: noodles with vegetables
    g += E(cx, cy, w * 0.21, h * 0.2, '#e3b45c');
    for (let k = 0; k < 6; k++) g += P(`M${cx - w * 0.17} ${cy - h * 0.1 + k * h * 0.04} Q${cx} ${cy - h * 0.16 + k * h * 0.05} ${cx + w * 0.17} ${cy - h * 0.08 + k * h * 0.035}`, 'none', '#c9922f', 1);
    g += C(cx - w * 0.06, cy - h * 0.04, 2.2, '#e46b3c') + C(cx + w * 0.07, cy + h * 0.05, 2.2, '#5aa04a') + C(cx + w * 0.02, cy - h * 0.08, 2, '#5aa04a') + C(cx - w * 0.1, cy + h * 0.07, 2, '#e46b3c');
  }
  return g;
};
const chip = (x, y, t, f, c, a = 'start', size = 9.5) => { const w = t.length * size * 0.6 + 14, xx = a === 'end' ? x - w : x; return R(xx, y, w, 18, { r: 9, f }) + T(xx + w / 2, y + 12.6, t, { size, w: 700, c, a: 'middle' }); };
const cbox = (x, y, on, s = 16) => on ? R(x, y, s, s, { r: 4, f: BLUE }) + P(`M${x + s * 0.25} ${y + s * 0.52} L${x + s * 0.43} ${y + s * 0.7} L${x + s * 0.76} ${y + s * 0.32}`, 'none', '#fff', 2) : R(x, y, s, s, { r: 4, f: '#fff', s: '#aab3c0', sw: 1.3 });
const chevL = (x, y, c = INK) => P(`M${x + 5} ${y - 6} L${x} ${y} L${x + 5} ${y + 6}`, 'none', c, 1.8);
const keyIcon = (x, y, c = GOLD) => C(x + 3.5, y, 3.5, 'none', c, 1.6) + L(x + 7, y, x + 14, y, c, 1.6) + L(x + 11.5, y, x + 11.5, y + 3, c, 1.6) + L(x + 14, y, x + 14, y + 3, c, 1.6);
const tableIcon = (x, y, c = BLUE) => R(x, y, 13, 11, { r: 1.5, f: '#fff', s: c, sw: 1.2 }) + R(x, y, 13, 3.5, { r: 1, f: c }) + L(x, y + 7, x + 13, y + 7, c, 0.8) + L(x + 5, y + 3.5, x + 5, y + 11, c, 0.8);

/* ---------- Part 1 ---------- */
export function onePlacePic() {
  const W = 680, H = 412;
  let b = R(0, 0, W, H, { r: 16, f: WASH });
  // the shared database
  b += shadow(195, 14, 300, 128, 12) + R(195, 14, 300, 128, { r: 12, f: '#fff', s: LINE, sw: 1.2 });
  b += drum(215, 34, 58, 62, BLUE) + T(244, 126, 'Canteen database', { size: 11, w: 700, c: SOFT, a: 'middle' });
  b += tbl(293, 28, 'Students table', [['name', 76], ['phone', 106]], [['Ana Cruz', '0918 555 7781']], { rh: 24, hl: 0, hlFill: GREENW, hlStroke: GREEN });
  b += tag(384, 108, 'Stored once', GREEN);
  // connectors (straight, right-angled)
  const cxs = [123, 345, 567];
  b += L(345, 142, 345, 162, '#8a96a8', 1.6) + L(123, 162, 567, 162, '#8a96a8', 1.6) + cxs.map((cx) => L(cx, 162, cx, 184, '#8a96a8', 1.6) + C(cx, 184, 3, '#8a96a8')).join('');
  // three offices
  const scr = (title, f, sub) => (x, y, w, h) => {
    let g = R(x, y, w, h, { f: '#f7f8fa' }) + R(x, y, w, 14, { f }) + T(x + 6, y + 10, title, { size: 7.5, w: 700, c: '#fff' });
    g += R(x + 5, y + 19, w - 10, h - 25, { r: 3, f: '#fff', s: '#dfe4ea', sw: 0.8 }) + T(x + 11, y + 32, 'Ana Cruz', { size: 9, w: 800 }) + T(x + 11, y + 43, sub, { size: 7.5, w: 600, c: MUTED });
    g += R(x + 9, y + 49, w - 18, 15, { r: 3, f: GREENW, s: GREEN, sw: 0.9 }) + T(x + 14, y + 60, '0918 555 7781', { size: 8.5, w: 700, c: GREENI, mono: true });
    return g;
  };
  b += cxs.map((cx, k) => R(cx - 103, 184, 206, 214, { r: 12, f: '#fff', s: LINE, sw: 1.2 })).join('');
  b += tabletD(123 - 78, 232, 156, 104, scr('Orders today', ORANGE, 'Adobo rice x1'));
  b += laptop(345 - 76, 238, 152, scr('Payments', '#1f7a4a', 'Paid ₱85'));
  b += monitor(567 - 76, 220, 152, 98, scr('Student record', NAVY, 'BSIT 1A'));
  ['Canteen staff', 'Cashier', 'Registrar'].forEach((t, k) => { b += T(cxs[k], 376, t, { size: 14, w: 800, a: 'middle' }); });
  return wrap(W, H, 'After the canteen app. One canteen database stores Ana Cruz and her new number, 0918 555 7781, once, in the Students table. Lines connect it to three offices: the canteen staff tablet, the cashier laptop, and the registrar monitor. All three screens show the same new number.', b);
}

// definition doodle: one database that holds the three canteen tables
export function dbDefPic() {
  const W = 240, H = 176;
  let b = R(2, 4, 236, 168, { r: 12, f: '#eef3f9' });
  b += drum(92, 22, 56, 56, BLUE, 'Canteen', { size: 10 });
  const xs = [52, 120, 188];
  b += L(120, 88, 120, 104, '#8a96a8', 1.3) + L(52, 104, 188, 104, '#8a96a8', 1.3) + xs.map((x) => L(x, 104, x, 116, '#8a96a8', 1.3)).join('');
  ['Students', 'Meals', 'Orders'].forEach((t, k) => {
    const x = xs[k] - 32, y = 116;
    b += R(x, y, 64, 44, { r: 5, f: '#fff', s: '#9aa6b8', sw: 1.2 }) + `<path d="M${x + 5} ${y} L${x + 59} ${y} Q${x + 64} ${y} ${x + 64} ${y + 5} L${x + 64} ${y + 15} L${x} ${y + 15} L${x} ${y + 5} Q${x} ${y} ${x + 5} ${y} Z" fill="${NAVY}"/>` + T(x + 32, y + 11, t, { size: 8.8, w: 800, c: '#fff', a: 'middle' });
    [24, 33].forEach((yy) => { b += L(x, y + yy, x + 64, y + yy, '#e1e6ed', 1); });
    b += L(x + 24, y + 15, x + 24, y + 44, '#e1e6ed', 1) + [20, 29, 38].map((yy) => L(x + 5, y + yy, x + 19, y + yy, '#c3cbd6', 2) + L(x + 29, y + yy, x + 56, y + yy, '#c3cbd6', 2)).join('');
  });
  return wrap(W, H, 'A database drum labeled Canteen that holds three tables, Students, Meals, and Orders.', b).replace('class="clean det"', 'class="clean def-pic det"');
}

/* ---------- Part 2 ---------- */
export function hierarchyPic() {
  const W = 700, H = 604, LX = 18, LW = 160, CX = 439;
  let b = R(0, 0, W, H, { r: 16, f: WASH });
  const lv = [['Database', 'the largest level', 61], ['Table', 'Meals', 189], ['Record', 'one meal', 288], ['Field', 'meal_name', 359], ['Character', 'the letter A', 432], ['Byte', '8 bits', 496], ['Bit', 'the smallest level', 564]];
  lv.forEach(([t, sub, cy], k) => {
    const y = cy - 25;
    b += R(LX, y, LW, 50, { r: 10, f: '#fff', s: LINE, sw: 1.2 }) + C(LX + 22, cy, 11, k === 0 ? NAVY : BLUE) + T(LX + 22, cy + 4.5, String(k + 1), { size: 11.5, w: 800, c: '#fff', a: 'middle' });
    b += T(LX + 42, cy - 2, t, { size: 14.5, w: 800 }) + T(LX + 42, cy + 15, sub, { size: 11, w: 600, c: MUTED, mono: sub === 'meal_name' });
  });
  const Z = (x1, y1, x2, y2) => L(x1, y1, x2, y2, '#9aa6b8', 1.2, '4 4');
  // 1 database
  b += drum(214, 28, 54, 54, BLUE) + T(241, 106, 'Canteen database', { size: 10.5, w: 700, c: SOFT, a: 'middle' });
  [['Students', 300], ['Meals', 432], ['Orders', 564]].forEach(([t, x], k) => {
    const sel = k === 1;
    b += R(x, 34, 110, 52, { r: 6, f: '#fff', s: sel ? GOLD : '#b9c3d1', sw: sel ? 2.2 : 1.2 }) + `<path d="M${x + 6} ${34} L${x + 104} 34 Q${x + 110} 34 ${x + 110} 40 L${x + 110} 50 L${x} 50 L${x} 40 Q${x} 34 ${x + 6} 34 Z" fill="${NAVY}"/>` + T(x + 10, 46, t, { size: 10, w: 800, c: '#fff' });
    [62, 74].forEach((yy) => { b += L(x + 1, yy, x + 109, yy, '#e1e6ed', 1); });
    b += [56, 68, 80].map((yy) => L(x + 10, yy, x + 40, yy, '#d0d7e1', 2.2) + L(x + 52, yy, x + 98, yy, '#d0d7e1', 2.2)).join('');
  });
  b += L(268, 56, 300, 56, '#a9b4c4', 1.3, '4 4');
  // 2 table
  const TX = 232, TY = 136, rh = 20;
  const mc = [['meal_id', 92], ['meal_name', 150], ['price', 86], ['stock', 86]];
  b += Z(432, 86, TX, TY) + Z(542, 86, TX + 414, TY);
  b += tbl(TX, TY, 'Meals table', mc, [['M01', 'Pancit', '70', '20'], ['M03', 'Adobo rice', '85', '12'], ['M04', 'Tapsilog', '90', '9']], { rh, hl: 1, size: 10.5 });
  // 3 record: the same four columns
  const RY = 270, tb = TY + 26 + rh * 4;
  b += Z(TX, tb, TX, RY) + Z(TX + 414, tb, TX + 414, RY);
  let fx = TX;
  mc.forEach(([n, w], j) => { const t = ['M03', 'Adobo rice', '85', '12'][j]; b += R(fx + 2, RY, w - 4, 36, { r: 6, f: j === 1 ? '#fff' : AMBERW, s: j === 1 ? ORANGE : GOLD, sw: j === 1 ? 2.2 : 1.4 }) + T(fx + w / 2, RY + 23, t, { size: 13, w: 700, a: 'middle' }); fx += w; });
  // 4 field: directly under the meal_name column
  const FX = TX + 92, FW = 150, FY = 334;
  b += Z(FX + 2, RY + 36, FX + 2, FY) + Z(FX + FW - 2, RY + 36, FX + FW - 2, FY);
  b += R(FX + 2, FY, FW - 4, 50, { r: 7, f: '#fff', s: ORANGE, sw: 2 }) + T(FX + 14, FY + 17, 'meal_name', { size: 10, w: 700, c: MUTED, mono: true }) + T(FX + 14, FY + 39, 'Adobo rice', { size: 15, w: 700 });
  b += R(FX + 11, FY + 23, 16, 21, { r: 3, f: 'none', s: BLUE, sw: 1.8 });
  // 5 character
  const CY0 = 412, ccx = FX + FW / 2;
  b += Z(FX + 12, FY + 44, ccx - 20, CY0) + Z(FX + 26, FY + 44, ccx + 20, CY0);
  b += R(ccx - 20, CY0, 40, 40, { r: 7, f: '#fff', s: BLUE, sw: 2 }) + T(ccx, CY0 + 28, 'A', { size: 22, w: 800, a: 'middle' });
  // 6 byte
  const BY = 480, BX = ccx - 111;
  b += Z(ccx - 20, CY0 + 40, BX, BY) + Z(ccx + 20, CY0 + 40, BX + 222, BY);
  '01000001'.split('').forEach((d, j) => { b += R(BX + j * 28, BY, 26, 32, { r: 4, f: j === 7 ? BLUEW : '#fff', s: j === 7 ? BLUE : '#9aa6b8', sw: j === 7 ? 2 : 1.2 }) + T(BX + 13 + j * 28, BY + 22, d, { size: 14, w: 700, a: 'middle', mono: true }); });
  // 7 bit: under the last bit
  const bx = BX + 7 * 28, BTY = 548;
  b += Z(bx, BY + 32, bx, BTY) + Z(bx + 26, BY + 32, bx + 26, BTY);
  b += R(bx, BTY, 26, 32, { r: 4, f: BLUEW, s: BLUE, sw: 2 }) + T(bx + 13, BTY + 22, '1', { size: 14, w: 700, a: 'middle', mono: true });
  return wrap(W, H, 'The data hierarchy of the canteen database, from the largest level to the smallest. 1 Database, the canteen database with three tables, Students, Meals, and Orders. 2 Table, the Meals table. 3 Record, the row for one meal, M03, Adobo rice, 85, 12. 4 Field, meal_name, which holds Adobo rice. 5 Character, the letter A. 6 Byte, 01000001, the code for A, which is 8 bits. 7 Bit, one 0 or 1.', b);
}

/* ---------- Part 3 ---------- */
export function dataDictPic() {
  const W = 720, H = 384;
  let b = R(0, 0, W, H, { r: 16, f: WASH });
  b += appWin(16, 16, 688, 352, 'Canteen database', (x, y, w, h) => {
    // toolbar
    let g = R(x, y, w, 40, { f: '#f7f8fa' }) + L(x, y + 40, x + w, y + 40, '#e1e6ed', 1);
    const tool = (tx, t, icon) => R(tx, y + 7, t.length * 6.4 + 34, 26, { r: 5, f: '#fff', s: '#d5dbe4', sw: 1 }) + icon(tx + 9, y + 20) + T(tx + 26, y + 24.5, t, { size: 10.5, w: 600, c: SOFT });
    g += tool(x + 10, 'Primary key', (ix, iy) => keyIcon(ix - 1, iy, GOLD));
    g += tool(x + 120, 'Insert row', (ix, iy) => L(ix, iy, ix + 9, iy, GREEN, 2) + L(ix + 4.5, iy - 4.5, ix + 4.5, iy + 4.5, GREEN, 2));
    g += tool(x + 222, 'Delete row', (ix, iy) => L(ix, iy, ix + 9, iy, RED, 2));
    g += L(x + 326, y + 10, x + 326, y + 30, '#d5dbe4', 1);
    g += tool(x + 338, 'Save', (ix, iy) => R(ix, iy - 5, 10, 10, { r: 1.5, f: 'none', s: BLUE, sw: 1.4 }) + R(ix + 2.5, iy - 5, 5, 3.5, { f: BLUE }));
    // tab strip
    g += R(x, y + 41, w, 28, { f: '#eef1f5' }) + R(x + 10, y + 46, 150, 23, { r: 5, f: '#fff', s: '#d5dbe4', sw: 1 }) + R(x + 11, y + 62, 148, 8, { f: '#fff' }) + tableIcon(x + 20, y + 52) + T(x + 40, y + 62, 'Meals : Design', { size: 10.5, w: 700 }) + L(x + 144, y + 54, x + 150, y + 60, MUTED, 1.2) + L(x + 150, y + 54, x + 144, y + 60, MUTED, 1.2);
    // grid
    const cols = [['', 26], ['Field name', 112], ['Data type', 132], ['Field size', 78], ['Required', 76], ['Validation rule', 108], ['Description', w - 532]];
    const GY = y + 69;
    let cx = x;
    cols.forEach(([t, cw], j) => { g += R(cx, GY, cw, 32, { f: '#f3f5f8' }) + (t ? T(cx + 10, GY + 21, t, { size: 11.5, w: 800, c: SOFT }) : '') + (j ? L(cx, GY, cx, GY + 32 + 5 * 38, '#e1e6ed', 1) : ''); cx += cw; });
    g += L(x, GY + 32, x + w, GY + 32, '#cfd6e0', 1);
    const rows = [
      ['meal_id', 'Text', '3', 'Yes', '', 'Primary key'],
      ['meal_name', 'Text', '40', 'Yes', '', 'Name on the menu'],
      ['price', 'Number (decimal)', '', 'Yes', '> 0', 'Price in pesos'],
      ['stock', 'Number (whole)', '', 'Yes', '>= 0', 'Meals left today'],
      ['is_spicy', 'Yes/No', '', 'No', '', 'Shows a chili icon'],
    ];
    rows.forEach((r, i) => {
      const ry = GY + 32 + i * 38, cur = i === 3;
      if (cur) g += R(x + 26, ry, w - 26, 38, { f: '#eaf2fd' });
      g += R(x, ry, 26, 38, { f: cur ? '#dce8f8' : '#f7f8fa' }) + L(x, ry + 38, x + w, ry + 38, '#e1e6ed', 1);
      if (i === 0) g += keyIcon(x + 6, ry + 19, GOLD);
      if (cur) g += P(`M${x + 9} ${ry + 13} L${x + 17} ${ry + 19} L${x + 9} ${ry + 25} Z`, BLUE, 'none');
      let rx = x + 26;
      r.forEach((t, j) => {
        const cw = cols[j + 1][1];
        if (cur && j === 1) g += R(rx + 4, ry + 7, cw - 8, 24, { r: 3, f: '#fff', s: BLUE, sw: 1.2 }) + P(`M${rx + cw - 20} ${ry + 17} L${rx + cw - 15} ${ry + 22} L${rx + cw - 10} ${ry + 17}`, 'none', SOFT, 1.5);
        g += T(rx + 10, ry + 24, t || '', { size: 12, w: j === 0 || j === 4 ? 700 : 500, mono: j === 0 || j === 4, c: INK });
        rx += cw;
      });
    });
    // status bar
    g += R(x, y + h - 26, w, 26, { f: '#f1f3f6' }) + L(x, y + h - 26, x + w, y + h - 26, '#dde2e9', 1) + T(x + 12, y + h - 9, 'Design view · 5 fields', { size: 10, w: 600, c: MUTED }) + checkMark(x + w - 70, y + h - 13, 6) + T(x + w - 60, y + h - 9, 'Saved', { size: 10, w: 600, c: MUTED });
    return g;
  });
  return wrap(W, H, 'The design view of the Meals table in the canteen database, which shows its data definition. A toolbar has Primary key, Insert row, Delete row, and Save. The columns are field name, data type, field size, required, validation rule, and description. meal_id is text, size 3, required, the primary key, such as M03. meal_name is text, size 40, required. price is a decimal number, required, with the validation rule greater than 0. stock is a whole number, required, with the validation rule greater than or equal to 0; it is the selected row. is_spicy is Yes or No, not required.', b);
}

/* ---------- Part 4 ---------- */
// the canteen app's menu screen. st = state object
const menuScreen = (x, y, w, h, st) => {
  let g = T(x + 16, y + 22, 'Canteen', { size: 15, w: 800 }) + T(x + 16, y + 38, `Hi, ${st.who} · Pick up 11:50`, { size: 9.5, w: 600, c: MUTED });
  g += C(x + w - 26, y + 26, 13, ORANGEW) + T(x + w - 26, y + 30.5, st.who[0], { size: 12, w: 800, c: ORANGEI, a: 'middle' });
  g += L(x, y + 52, x + w, y + 52, '#eceff3', 1) + T(x + 16, y + 72, "TODAY'S MEALS", { size: 8.5, w: 800, c: MUTED });
  // main meal card
  const cx = x + 12, cw = w - 24, cy = y + 80;
  g += R(cx, cy, cw, 136, { r: 12, f: '#fff', s: '#e3e7ed', sw: 1 }) + foodThumb(cx + 6, cy + 6, cw - 12, 66);
  g += T(cx + 12, cy + 92, 'Adobo rice', { size: 13, w: 800 }) + T(cx + 12, cy + 108, 'Pork adobo, rice, egg', { size: 9, w: 500, c: MUTED }) + T(cx + 12, cy + 126, '₱85.00', { size: 11.5, w: 800, c: BLUE });
  g += st.sold ? chip(cx + cw - 10, cy + 113, 'Sold out', REDW, RED, 'end') : chip(cx + cw - 10, cy + 113, '1 left', AMBERW, '#8a5a00', 'end');
  // a second, smaller meal row
  const ry = cy + 144;
  g += R(cx, ry, cw, 44, { r: 10, f: '#fff', s: '#e3e7ed', sw: 1 }) + foodThumb(cx + 5, ry + 5, 40, 34, 'pancit') + T(cx + 54, ry + 19, 'Pancit', { size: 11.5, w: 800 }) + T(cx + 54, ry + 34, '₱70.00', { size: 10, w: 700, c: BLUE }) + T(cx + cw - 10, ry + 34, '20 left', { size: 9.5, w: 700, c: GREENI, a: 'end' });
  // order button
  const by = y + h - 52;
  if (st.btn === 'sending') g += R(x + 14, by, w - 28, 38, { r: 19, f: '#9aa6b8' }) + C(x + w / 2 - 44, by + 19, 6, 'none', '#fff', 2) + P(`M${x + w / 2 - 44} ${by + 13} A6 6 0 0 1 ${x + w / 2 - 38} ${by + 19}`, 'none', '#6b7688', 2.2) + T(x + w / 2 + 8, by + 23.5, 'Placing order...', { size: 11.5, w: 700, c: '#fff', a: 'middle' });
  else g += btn(x + 14, by, w - 28, 38, 'Order · ₱85', BLUE, '#fff', 12);
  // overlays
  if (st.done) {
    g += R(x, y - 24, w, h + 24, { f: 'rgba(20,28,40,0.38)' });
    const sy = y + h - 178;
    g += `<path d="M${x} ${sy + 18} Q${x} ${sy} ${x + 18} ${sy} L${x + w - 18} ${sy} Q${x + w} ${sy} ${x + w} ${sy + 18} L${x + w} ${y + h + 10} L${x} ${y + h + 10} Z" fill="#fff"/>` + R(x + w / 2 - 18, sy + 8, 36, 4, { r: 2, f: '#d5dbe4' });
    g += checkMark(x + w / 2, sy + 44, 16) + T(x + w / 2, sy + 80, 'Order placed', { size: 14, w: 800, a: 'middle' }) + T(x + w / 2, sy + 98, 'Order #1043 · Adobo rice', { size: 10, w: 600, c: SOFT, a: 'middle' }) + T(x + w / 2, sy + 113, 'Pick up at 11:50', { size: 10, w: 600, c: SOFT, a: 'middle' });
    g += R(x + 14, sy + 128, w - 28, 34, { r: 17, f: '#fff', s: BLUE, sw: 1.4 }) + T(x + w / 2, sy + 149.5, 'Done', { size: 11.5, w: 700, c: BLUE, a: 'middle' });
  }
  if (st.alert) {
    g += R(x, y - 24, w, h + 24, { f: 'rgba(20,28,40,0.38)' });
    const ax = x + 14, aw = w - 28, ay = y + 96;
    g += R(ax, ay, aw, 170, { r: 16, f: '#fff' }) + C(x + w / 2, ay + 32, 15, REDW) + R(x + w / 2 - 1.6, ay + 22, 3.2, 12, { r: 1.6, f: RED }) + C(x + w / 2, ay + 40, 1.9, RED);
    g += T(x + w / 2, ay + 70, 'Sold out', { size: 14, w: 800, a: 'middle' }) + T(x + w / 2, ay + 89, 'Adobo rice just ran out.', { size: 10, w: 600, c: SOFT, a: 'middle' }) + T(x + w / 2, ay + 104, 'Please choose another meal.', { size: 10, w: 600, c: SOFT, a: 'middle' });
    g += btn(ax + 12, ay + 120, aw - 24, 34, 'See other meals', BLUE, '#fff', 11);
  }
  return g;
};
const STEP_T = ['A rule in the data definition', 'Ana orders the last adobo rice', 'Ben orders one second later', 'The data stays correct'];
export function integrityStep(i) {
  const W = 680, H = 504, PY = 56, PW = 182, PH = 364;
  let b = R(0, 0, W, H, { r: 16, f: WASH }) + KIT.head(18, 14, i + 1, STEP_T[i]);
  const ana = { who: 'Ana', done: i >= 1, sold: i >= 1 };
  const ben = { who: 'Ben', btn: i === 2 ? 'sending' : '', alert: i === 3, sold: i === 3 };
  b += phone2(18, PY, PW, PH, (x, y, w, h) => menuScreen(x, y, w, h, ana)) + T(18 + PW / 2, PY + PH + 22, 'Ana\'s phone', { size: 13, w: 800, a: 'middle' });
  b += phone2(216, PY, PW, PH, (x, y, w, h) => menuScreen(x, y, w, h, ben)) + T(216 + PW / 2, PY + PH + 22, 'Ben\'s phone', { size: 13, w: 800, a: 'middle' });
  // right side: the Meals row, the rule, and the DBMS check
  const RX = 418, RW = 244;
  const stock = i === 0 ? '1' : '0';
  b += tbl(RX, PY, 'Meals table', [['meal_id', 66], ['meal_name', 102], ['stock', 76]], [['M03', 'Adobo rice', stock]], { rh: 28, hc: i > 0 ? [0, 2] : null, hcStroke: i === 2 ? RED : GREEN });
  b += R(RX, PY + 98, RW, 34, { r: 8, f: AMBERW, s: GOLD, sw: 1.4 }) + T(RX + 12, PY + 120, 'Validation rule for stock', { size: 11.5, w: 700, c: '#7a5208' }) + T(RX + RW - 12, PY + 120.5, '>= 0', { size: 13, w: 800, c: '#7a5208', a: 'end', mono: true });
  const cy = PY + 148, ch = PH - 148;
  b += shadow(RX, cy, RW, ch, 10) + R(RX, cy, RW, ch, { r: 10, f: '#fff', s: LINE, sw: 1.2 }) + R(RX, cy, RW, 38, { r: 10, f: '#f3f5f8' }) + R(RX, cy + 28, RW, 10, { f: '#f3f5f8' }) + L(RX, cy + 38, RX + RW, cy + 38, '#e1e6ed', 1);
  b += drum(RX + 14, cy + 12, 16, 16, BLUE) + T(RX + 40, cy + 25, 'DBMS check', { size: 13, w: 800, c: SOFT });
  const ln = (k, t, o = {}) => T(RX + 16, cy + 66 + k * 20, t, { size: 12, w: 600, c: SOFT, ...o });
  if (i === 0) {
    b += ln(0, 'The database designer added') + ln(1, 'this rule. The DBMS checks it') + ln(2, 'every time the stock changes.') + ln(5, 'Adobo rice has 1 left.', { size: 12.5, w: 800, c: INK });
  } else if (i === 1) {
    b += T(RX + 16, cy + 70, 'New stock  1 − 1 = 0', { size: 15, w: 800, mono: true }) + checkMark(RX + 25, cy + 104, 10) + T(RX + 42, cy + 108.5, '0 is >= 0, so the rule is kept.', { size: 12, w: 700, c: GREENI }) + ln(5, 'Order 1043 is saved.', { size: 12.5, w: 800, c: INK });
  } else if (i === 2) {
    b += T(RX + 16, cy + 70, 'New stock  0 − 1 = −1', { size: 15, w: 800, mono: true }) + xMark(RX + 25, cy + 104, 10) + T(RX + 42, cy + 108.5, '−1 breaks the rule >= 0.', { size: 12, w: 700, c: RED }) + ln(5, 'The DBMS refuses the change.', { size: 12.5, w: 800, c: INK });
  } else {
    b += ln(0, 'Stock is still 0, not −1.', { size: 12.5, w: 800, c: INK }) + ln(1, 'Only Ana\'s order is saved.', { size: 12.5, w: 800, c: INK }) + ln(3, 'The kitchen will not cook a') + ln(4, 'meal that does not exist.');
  }
  b += strip(18, 456, 644, [['The rule is part of the data definition of the Meals table.', 'Ana taps Order. The stock goes from 1 to 0.', 'Ben taps Order. The stock would become −1.', 'Ben sees Sold out. No wrong data was saved.'][i]], i === 2 ? 'warn' : i === 3 || i === 1 ? 'ok' : 'note');
  const alt = [
    'Step 1. Ana\'s phone and Ben\'s phone both show the canteen app menu with adobo rice, 85 pesos, 1 left. The Meals table has stock 1 for M03, Adobo rice, and the validation rule for stock is greater than or equal to 0.',
    'Step 2. Ana taps Order. Her phone shows Order placed, order 1043, pick up at 11:50. The DBMS computes 1 minus 1 equals 0. Zero is greater than or equal to 0, so the rule is kept and order 1043 is saved. The stock is now 0. Ben\'s screen still shows 1 left.',
    'Step 3. Ben taps Order and his phone shows Placing order. The new stock would be 0 minus 1 equals minus 1, which breaks the rule, so the DBMS refuses the change.',
    'Step 4. Ben\'s phone shows a message: Sold out, adobo rice just ran out, please choose another meal. The stock is still 0, and only Ana\'s order is saved.',
  ][i];
  return wrap(W, H, alt, b);
}

// user roles and access rights: an admin web page
export function accessPic() {
  const W = 720, H = 414;
  let b = R(0, 0, W, H, { r: 16, f: WASH });
  b += KIT.browser(16, 16, 688, 382, 'canteen-admin / roles', (x, y, w, h) => {
    // sidebar
    const SW = 142;
    let g = R(x, y, SW, h, { f: '#f5f7fa' }) + L(x + SW, y, x + SW, y + h, '#e1e6ed', 1);
    g += R(x + 14, y + 16, 22, 22, { r: 6, f: ORANGE }) + T(x + 25, y + 31.5, 'C', { size: 12, w: 800, c: '#fff', a: 'middle' }) + T(x + 44, y + 31.5, 'Canteen admin', { size: 11.5, w: 800 });
    ['Orders', 'Meals', 'Users', 'Roles', 'Backups'].forEach((t, k) => { const iy = y + 58 + k * 32, on = t === 'Roles'; g += (on ? R(x + 8, iy, SW - 16, 26, { r: 6, f: BLUEW }) : '') + R(x + 18, iy + 9, 8, 8, { r: 2, f: on ? BLUE : '#aab3c0' }) + T(x + 34, iy + 17.5, t, { size: 11, w: on ? 800 : 600, c: on ? BLUE : SOFT }); });
    // main
    const MX = x + SW + 18, MW = w - SW - 36;
    g += T(MX, y + 32, 'Roles and access rights', { size: 15, w: 800 }) + T(MX, y + 50, 'Each role gets only the rights that it needs for its work.', { size: 10.5, w: 600, c: MUTED });
    g += btn(MX + MW - 104, y + 18, 104, 30, 'Save changes', BLUE, '#fff', 11);
    const TY = y + 66, RC = 140, rights = [['See own', 'orders'], ['See all', 'orders'], ['Change', 'order status'], ['See phone', 'numbers'], ['Edit prices', 'and stock'], ['Make', 'backups']];
    const cw = (MW - RC) / rights.length;
    g += R(MX, TY, MW, 262, { r: 8, f: '#fff', s: '#dfe4ea', sw: 1 }) + R(MX + 1, TY + 1, MW - 2, 40, { r: 7, f: '#f3f5f8' }) + L(MX, TY + 41, MX + MW, TY + 41, '#dfe4ea', 1);
    g += T(MX + 14, TY + 25, 'Role', { size: 10.5, w: 800, c: SOFT });
    rights.forEach(([a, c], j) => { const hx = MX + RC + j * cw + cw / 2; g += T(hx, TY + 18, a, { size: 9.5, w: 800, c: SOFT, a: 'middle' }) + T(hx, TY + 31, c, { size: 9.5, w: 800, c: SOFT, a: 'middle' }); });
    const roles = [
      ['Student', 'orders lunch', [1, 0, 0, 0, 0, 0]],
      ['Canteen staff', 'kitchen and counter', [0, 1, 1, 0, 0, 0]],
      ['Canteen manager', 'runs the canteen', [0, 1, 1, 0, 1, 0]],
      ['Text message service', 'program that sends texts', [0, 0, 0, 1, 0, 0]],
      ['Database administrator', 'IT office', [0, 0, 0, 0, 0, 1]],
    ];
    roles.forEach(([r, sub, v], i) => {
      const ry = TY + 41 + i * 44;
      if (i) g += L(MX + 1, ry, MX + MW - 1, ry, '#eceff3', 1);
      g += T(MX + 14, ry + 19, r, { size: 11.5, w: 700 }) + T(MX + 14, ry + 34, sub, { size: 9.5, w: 500, c: MUTED });
      v.forEach((on, j) => { g += cbox(MX + RC + j * cw + cw / 2 - 8, ry + 14, on); });
    });
    return g;
  });
  return wrap(W, H, 'An admin web page of the canteen app, Roles and access rights. Each role gets only the rights that it needs for its work. Columns are see own orders, see all orders, change order status, see phone numbers, edit prices and stock, and make backups. A student can only see their own orders. Canteen staff can see all orders and change order status. The canteen manager can also edit prices and stock. Only the text message service, a program that sends texts, can see phone numbers. The database administrator makes backups.', b);
}

// collect only what you need: the sign-up form and the Students table fields
export function privacyPic() {
  const W = 700, H = 496;
  let b = R(0, 0, W, H, { r: 16, f: WASH });
  b += phone2(24, 18, 214, 460, (x, y, w, h) => {
    let g = chevL(x + 16, y + 20) + T(x + w / 2, y + 25, 'Create account', { size: 13, w: 800, a: 'middle' }) + L(x, y + 42, x + w, y + 42, '#eceff3', 1);
    g += T(x + 16, y + 68, 'Order lunch ahead and skip the line.', { size: 9.5, w: 600, c: MUTED });
    [['Student number', '2025-0457'], ['Full name', 'Ana Cruz'], ['Mobile number', '0918 555 7781']].forEach(([l2, v], k) => { const fy = y + 80 + k * 56; g += T(x + 16, fy + 10, l2, { size: 9.5, w: 700, c: SOFT }) + R(x + 14, fy + 17, w - 28, 32, { r: 8, f: '#fff', s: '#c9d1dc', sw: 1.2 }) + T(x + 26, fy + 37.5, v, { size: 11, w: 600 }); });
    const ny = y + 254;
    g += R(x + 14, ny, w - 28, 66, { r: 10, f: BLUEW }) + C(x + 30, ny + 17, 7, BLUE) + T(x + 30, ny + 20.5, 'i', { size: 10, w: 800, c: '#fff', a: 'middle' });
    g += T(x + 44, ny + 21, 'We use your mobile number', { size: 9.3, w: 600, c: '#1c4479' }) + T(x + 44, ny + 35, 'only to text you when your', { size: 9.3, w: 600, c: '#1c4479' }) + T(x + 44, ny + 49, 'order is ready.', { size: 9.3, w: 600, c: '#1c4479' }) + T(x + 112, ny + 49, 'Privacy notice', { size: 9.3, w: 800, c: BLUE });
    g += cbox(x + 16, ny + 80, true, 15) + T(x + 38, ny + 92, 'I agree to the privacy notice.', { size: 9.5, w: 600, c: SOFT });
    g += btn(x + 14, y + h - 56, w - 28, 40, 'Sign up', BLUE, '#fff', 12.5);
    return g;
  });
  // the Students table fields
  const X = 264, Y = 18, Wd = 418, Hd = 460;
  b += docCard(X, Y, Wd, Hd, 'Fields in the Students table');
  const row = (k0, fy, f, why, ok) => {
    let g = R(X + 16, fy, Wd - 32, 42, { r: 8, f: ok ? GREENW : '#f6f7f9', s: ok ? GREEN : '#d5dbe4', sw: 1.2 });
    g += (ok ? checkMark(X + 38, fy + 21, 10) : xMark(X + 38, fy + 21, 10, '#8a96a8'));
    g += T(X + 58, fy + 18, f, { size: 12.5, w: 700, mono: true, c: ok ? INK : '#8a96a8' }) + T(X + 58, fy + 34, why, { size: 11.5, w: 600, c: ok ? GREENI : MUTED });
    if (!ok) g += L(X + 58, fy + 14, X + 58 + f.length * 7.6, fy + 15, '#8a96a8', 1.5);
    return g;
  };
  b += T(X + 18, Y + 62, 'COLLECTED', { size: 10, w: 800, c: GREENI });
  [['student_no', 'To know who ordered'], ['name', 'To call the name at pickup'], ['phone', 'To text that the order is ready']].forEach(([f, w2], k) => { b += row(k, Y + 74 + k * 50, f, w2, true); });
  b += T(X + 18, Y + 252, 'NOT COLLECTED', { size: 10, w: 800, c: MUTED });
  [['home_address', 'Not needed. Pickup is at the counter.'], ['birthday', 'Not needed to order lunch'], ['religion', 'Not needed, and it is sensitive']].forEach(([f, w2], k) => { b += row(k, Y + 264 + k * 50, f, w2, false); });
  b += L(X + 16, Y + Hd - 24 - 14, X + Wd - 16, Y + Hd - 24 - 14, '#e1e6ed', 1) + T(X + Wd / 2, Y + Hd - 16, 'Collect only the data that the app needs.', { size: 12.5, w: 800, c: BLUE, a: 'middle' });
  return wrap(W, H, 'Left, the Create account screen of the canteen app asks only for the student number, the full name, and the mobile number, with a privacy notice that says the mobile number is used only to text the student when the order is ready, and a checkbox to agree. Right, the fields of the Students table. Collected: student_no, name, and phone, because the app needs them. Not collected: home_address, birthday, and religion, because the app does not need them, and religion is sensitive. Collect only the data that the app needs.', b);
}

// featured case picture: what the Precinct Finder showed vs what its database held
export function comeleakPic() {
  const W = 720, H = 516;
  let b = R(0, 0, W, H, { r: 16, f: WASH });
  b += KIT.browser(16, 16, 330, 318, 'precinct finder (2016)', (x, y, w, h) => {
    let g = R(x, y, w, 46, { f: '#203a63' }) + C(x + 24, y + 23, 13, '#fff') + C(x + 24, y + 23, 10, 'none', '#203a63', 1.4) + R(x + 18, y + 20, 12, 9, { r: 1.5, f: '#203a63' }) + R(x + 21, y + 16, 6, 5, { f: '#fff', s: '#203a63', sw: 1 });
    g += T(x + 46, y + 21, 'Precinct Finder', { size: 12.5, w: 800, c: '#fff' }) + T(x + 46, y + 36, 'Find where you will vote', { size: 9.5, w: 500, c: '#c9d5ea' });
    const fld = (fx, fy, fw, l2, v) => T(fx, fy, l2, { size: 9.5, w: 700, c: SOFT }) + R(fx, fy + 6, fw, 26, { r: 5, f: '#fff', s: '#c3cbd6', sw: 1 }) + T(fx + 8, fy + 23.5, v, { size: 10.5, w: 500 });
    g += fld(x + 16, y + 68, (w - 42) / 2, 'Last name', 'Dela Cruz') + fld(x + 26 + (w - 42) / 2, y + 68, (w - 42) / 2, 'First name', 'Juan') + fld(x + 16, y + 118, (w - 42) / 2, 'Date of birth', '01/15/1990');
    g += btn(x + 26 + (w - 42) / 2, y + 124, (w - 42) / 2, 26, 'Search', '#203a63', '#fff', 10.5);
    g += R(x + 16, y + 168, w - 32, 92, { r: 8, f: GREENW, s: GREEN, sw: 1.3 }) + T(x + 30, y + 190, 'YOUR PRECINCT', { size: 9, w: 800, c: GREENI }) + T(x + 30, y + 214, 'Precinct 0123A', { size: 16, w: 800, c: GREENI });
    g += T(x + 30, y + 234, 'Polling place', { size: 9, w: 700, c: GREENI }) + T(x + 30, y + 248, 'San Isidro Elementary School', { size: 10, w: 600, c: INK });
    return g;
  });
  b += T(181, 356, 'What a voter saw on the page', { size: 12.5, w: 800, c: GREENI, a: 'middle' });
  // one voter's record in the database
  const X = 362, Y = 16, Wd = 342, Hd = 318;
  b += docCard(X, Y, Wd, Hd, 'Some fields stored for each voter', NAVY);
  b += T(X + 16, Y + 54, 'Field', { size: 10, w: 800, c: MUTED }) + T(X + 150, Y + 54, 'Value (made up)', { size: 10, w: 800, c: MUTED }) + T(X + Wd - 16, Y + 54, 'On page?', { size: 10, w: 800, c: MUTED, a: 'end' });
  const recs = [['Full name', 'Juan Dela Cruz'], ['Date of birth', '1990-01-15'], ['Address', '12 Mabini St.'], ['Birthplace', 'Davao City'], ['Civil status', 'Single'], ['Gender', 'Male'], ['Disability', 'None'], ['Voter ID number', '1234-5678A'], ['Registration no.', 'R-0099812'], ['Precinct number', '0123A']];
  recs.forEach(([f, v], k) => {
    const ry = Y + 62 + k * 23, shown = k === 9;
    if (shown) b += R(X + 8, ry + 1, Wd - 16, 22, { r: 5, f: GREENW });
    b += L(X + 12, ry, X + Wd - 12, ry, '#eceff3', 1) + T(X + 16, ry + 16, f, { size: 11, w: 700, c: shown ? GREENI : INK }) + T(X + 150, ry + 16, v, { size: 11, w: 500, c: shown ? GREENI : SOFT, mono: true });
    b += shown ? T(X + Wd - 16, ry + 16, 'Yes', { size: 11, w: 800, c: GREENI, a: 'end' }) : T(X + Wd - 16, ry + 16, 'No', { size: 11, w: 800, c: RED, a: 'end' });
  });
  b += T(X + Wd / 2, Y + Hd - 12, 'All of these fields were stored, and all leaked.', { size: 11, w: 800, c: RED, a: 'middle' });
  // timeline
  const TY = 376;
  b += shadow(16, TY, 688, 124, 12) + R(16, TY, 688, 124, { r: 12, f: '#fff', s: LINE, sw: 1.2 });
  const tl = [['March 27, 2016', 'Hackers deface the', 'COMELEC website.'], ['Soon after', 'Another group posts', 'the voter data online.'], ['April 20 and 28', 'The NBI arrests', 'two suspects.'], ['December 28, 2016', 'The NPC decides', 'the case.']];
  const cw = 168, x0 = 40;
  b += L(x0, TY + 22, x0 + 3 * cw, TY + 22, '#c3cbd6', 2);
  tl.forEach(([d, t1, t2], k) => { const tx = x0 + k * cw; b += C(tx, TY + 22, 7, k === 3 ? BLUE : ORANGE, INK, 1.4) + T(tx - 6, TY + 48, d, { size: 12, w: 800 }) + T(tx - 6, TY + 65, t1, { size: 11, w: 600, c: SOFT }) + T(tx - 6, TY + 80, t2, { size: 11, w: 600, c: SOFT }); });
  b += R(28, TY + 90, 664, 26, { r: 7, f: REDW }) + T(360, TY + 107.5, '75,302,683 records were exposed from the Precinct Finder database alone.', { size: 12, w: 800, c: RED, a: 'middle' });
  return wrap(W, H, 'The Comeleak case. Left, a drawing of a precinct finder page in 2016, where a voter types the last name, first name, and date of birth, and sees only the precinct number and the polling place. Right, some fields stored for each voter, with made-up values: full name, date of birth, address, birthplace, civil status, gender, disability, voter ID number, registration number, and precinct number. Only the precinct number was shown on the page. All of these fields were stored, and all leaked. Timeline: March 27, 2016, hackers deface the COMELEC website; soon after, another group posts the voter data online; April 20 and 28, the NBI arrests two suspects; December 28, 2016, the NPC decides the case. 75,302,683 records were exposed from the Precinct Finder database alone.', b);
}

/* ---------- chat 85, round 3: linking tables + worked example (library) ---------- */
const panel = (x, y, w, h, ok, title) => shadow(x, y, w, h, 12) + R(x, y, w, h, { r: 12, f: '#fff', s: ok ? GREEN : LINE, sw: ok ? 1.6 : 1.2 }) + (ok ? checkMark(x + 24, y + 24, 10) : xMark(x + 24, y + 24, 10)) + T(x + 42, y + 29, title, { size: 13.5, w: 800 });
// why Students and Meals are not linked directly
export function mnPic() {
  const W = 780, H = 744;
  let b = R(0, 0, W, H, { r: 16, f: WASH });
  // try 1
  b += panel(16, 16, 366, 262, false, 'Try 1. meal_id in Students');
  b += tbl(34, 58, 'Students', [['student_no', 92], ['name', 88], ['meal_1', 74], ['meal_2', 76]], [['2025-0457', 'Ana Cruz', 'M03', 'M01'], ['2025-0611', 'Ben Reyes', 'M03', '']], { rh: 30 });
  b += T(36, 206, 'Ana ordered two meals, so she needs two', { size: 12.5, w: 600, c: SOFT }) + T(36, 226, 'columns. How many columns are needed', { size: 12.5, w: 600, c: SOFT }) + T(36, 246, 'for 30 meals? No one knows.', { size: 12.5, w: 700, c: RED });
  // try 2
  b += panel(398, 16, 366, 262, false, 'Try 2. Repeat the student');
  const c2 = [['student_no', 88], ['name', 80], ['phone', 110], ['meal', 52]];
  b += tbl(416, 58, 'Students', c2, [['2025-0457', 'Ana Cruz', '0918 555 7781', 'M03'], ['2025-0457', 'Ana Cruz', '0918 555 7781', 'M01'], ['2025-0611', 'Ben Reyes', '0927 555 0388', 'M03']], { rh: 28 });
  b += R(417.5, 58 + 26 + 28 * 2 + 1.5, 275, 25, { r: 4, f: 'none', s: GOLD, sw: 2.2 });
  b += T(418, 226, 'Ana\'s name and number are stored again', { size: 12.5, w: 600, c: SOFT }) + T(418, 246, 'for every meal. This is data redundancy.', { size: 12.5, w: 700, c: RED });
  // the answer
  const PY = 294;
  b += panel(16, PY, 748, 434, true, 'The answer. A linking table in the middle');
  const rh = 28;
  b += tbl(40, PY + 58, 'Students', [['student_no', 100], ['name', 92]], [['2025-0457', 'Ana Cruz'], ['2025-0611', 'Ben Reyes']], { rh });
  b += tbl(548, PY + 58, 'Meals', [['meal_id', 80], ['meal_name', 112]], [['M01', 'Pancit'], ['M03', 'Adobo rice']], { rh });
  // no line between Students and Meals
  const ny = PY + 72;
  b += L(244, ny, 536, ny, '#b3bcc9', 1.6, '6 6') + xMark(390, ny, 11);
  b += T(390, ny + 30, 'No line here.', { size: 12.5, w: 800, c: RED, a: 'middle' }) + T(390, ny + 48, 'Neither table holds the other\'s key.', { size: 12, w: 600, c: SOFT, a: 'middle' });
  // Orders below, in the middle
  const OX = 215, OY = PY + 214, OW = 350;
  b += tbl(OX, OY, 'Orders (linking table)', [['order_no', 86], ['student_no', 106], ['meal_id', 86], ['pickup', 72]], [['1043', '2025-0457', 'M03', '11:50'], ['1044', '2025-0457', 'M01', '12:10'], ['1045', '2025-0611', 'M03', '11:50']], { rh, head: BLUE });
  const cy = OY + 13, sb = PY + 58 + 26 + rh * 3; // Students/Meals table bottom
  // Students -> Orders: down from Students, then right into Orders ("one" bars on the vertical part)
  b += P(`M136 ${sb} L136 ${cy} L${OX} ${cy}`, 'none', INK, 1.8) + L(128, sb + 12, 144, sb + 12, INK, 1.8) + L(128, sb + 18, 144, sb + 18, INK, 1.8) + many(OX, cy, 1);
  b += P(`M644 ${sb} L644 ${cy} L${OX + OW} ${cy}`, 'none', INK, 1.8) + L(636, sb + 12, 652, sb + 12, INK, 1.8) + L(636, sb + 18, 652, sb + 18, INK, 1.8) + many(OX + OW, cy, -1);
  b += T(150, sb + 44, 'places', { size: 12, w: 700, c: SOFT }) + T(630, sb + 44, 'is in', { size: 12, w: 700, c: SOFT, a: 'end' });
  b += T(40, PY + 386, 'Each record of Orders links one student and one meal, so Ana and each meal are stored once.', { size: 12.5, w: 600, c: SOFT });
  b += T(40, PY + 408, 'The many-to-many relationship becomes two one-to-many relationships.', { size: 12.5, w: 700, c: GREENI });
  return wrap(W, H, 'Why Students and Meals are not linked directly. Try 1, wrong: the Students table gets meal_1 and meal_2 columns because Ana ordered two meals; no one knows how many columns are needed for 30 meals. Try 2, wrong: the Students table repeats Ana\'s student number, name, and phone for every meal, which is data redundancy. The answer: Students and Meals at the top with no line between them, crossed out, because neither table holds the other\'s key. Orders, the linking table, is below in the middle, with a line from Students to Orders labeled places and a line from Meals to Orders labeled is in, each with one at the top table and many at Orders. Each record of Orders links one student and one meal, so the many-to-many relationship becomes two one-to-many relationships.', b);
}

// worked example: from one library logbook to linked tables (StepShow, 5 steps)
const LOG = [['Dec 1', '2025-0457', 'Ana Cruz', 'BSIT 1A', 'Noli Me Tangere', 'José Rizal', 'Dec 8'],
  ['Dec 2', '2025-0457', 'Ana Cruz', 'BSIT 1A', 'Florante at Laura', 'F. Balagtas', 'Dec 9'],
  ['Dec 3', '2025-0723', 'Carla Diaz', 'BSIT 1B', 'El Filibusterismo', 'José Rizal', 'Dec 10'],
  ['Dec 9', '2025-0611', 'Ben Reyes', 'BSIT 1A', 'Noli Me Tangere', 'José Rizal', 'Dec 16']];
const LOGH = ['Date', 'Student no.', 'Name', 'Section', 'Book title', 'Author', 'Due date'];
const LOGW = [52, 84, 82, 66, 132, 96, 64];
const GRP = [2, 0, 0, 0, 1, 1, 2]; // 0 student, 1 book, 2 borrowing
const GF = [ORANGEW, BLUEW, GREENW], GS = [ORANGE, BLUE, GREEN], GI = [ORANGEI, '#1c4479', GREENI];
const LIB_T = ['Start with the list', 'Ask what each column describes', 'Make the tables, IDs, and keys', 'Draw the ER diagram', 'Define the fields'];
const logbook = (x, y, hl) => {
  const w = LOGW.reduce((a, c) => a + c, 0), rh = 34;
  let g = shadow(x, y, w + 20, 36 + rh * 5 + 10, 8) + R(x, y, w + 20, 36 + rh * 5 + 10, { r: 6, f: '#fffdf5', s: '#d9cfb8', sw: 1.2 });
  g += T(x + 14, y + 23, 'Library logbook', { size: 13, w: 800, c: '#6b5a3a' }) + L(x + 10, y + 34, x + w + 10, y + 34, '#d9cfb8', 1);
  let cx = x + 10;
  LOGH.forEach((t, j) => { g += T(cx + 6, y + 36 + rh / 2 + 4, t, { size: 11, w: 800, c: '#6b5a3a' }); cx += LOGW[j]; });
  g += L(x + 10 + LOGW[0] - 2, y + 34, x + 10 + LOGW[0] - 2, y + 36 + rh * 5 + 8, '#e7a3a3', 1.2);
  LOG.forEach((r, i) => {
    const ry = y + 36 + rh * (i + 1);
    g += L(x + 10, ry, x + w + 10, ry, '#b9d3ee', 1);
    let rx = x + 10;
    r.forEach((t, j) => {
      const h = hl && hl(i, j);
      if (h) g += R(rx + 1, ry + 3, LOGW[j] - 3, rh - 6, { r: 4, f: h.f, s: h.s, sw: 1.4 });
      g += T(rx + 6, ry + rh / 2 + 4.5, t, { size: 11.5, w: 500, c: INK });
      rx += LOGW[j];
    });
  });
  return g;
};
export function libStep(i) {
  const W = 680, H = 470;
  let b = R(0, 0, W, H, { r: 16, f: WASH }) + KIT.head(18, 14, i + 1, LIB_T[i]);
  if (i === 0) {
    const repA = (r, j) => (r <= 1 && j >= 1 && j <= 3) ? { f: AMBERW, s: GOLD } : null;
    const repB = (r, j) => ((r === 0 || r === 3) && (j === 4 || j === 5)) ? { f: BLUEW, s: BLUE } : null;
    b += logbook(18, 56, (r, j) => repA(r, j) || repB(r, j));
    const ky = 300;
    b += R(18, ky, 644, 110, { r: 12, f: '#fff', s: LINE, sw: 1.2 });
    b += R(36, ky + 22, 28, 18, { r: 4, f: AMBERW, s: GOLD, sw: 1.4 }) + T(76, ky + 36, 'Ana\'s student number, name, and section are written twice.', { size: 13, w: 600 });
    b += R(36, ky + 62, 28, 18, { r: 4, f: BLUEW, s: BLUE, sw: 1.4 }) + T(76, ky + 76, 'The book Noli Me Tangere and its author are written twice.', { size: 13, w: 600 });
    b += strip(18, 424, 644, ['Data that repeats shows a thing that needs its own table.'], 'note');
  } else if (i === 1) {
    b += logbook(18, 56, (r, j) => ({ f: GF[GRP[j]], s: GF[GRP[j]] }));
    const gy = 300, bw = 204;
    [['Describes the student', 'Students', ['student_no', 'name', 'section']], ['Describes the book', 'Books', ['title', 'author']], ['Describes one borrowing', 'Borrowings', ['date_borrowed', 'due_date']]].forEach(([q, t, fs], k) => {
      const x = 18 + k * (bw + 16);
      b += R(x, gy, bw, 110, { r: 12, f: GF[k], s: GS[k], sw: 1.4 }) + T(x + 14, gy + 22, q, { size: 11.5, w: 700, c: GI[k] }) + T(x + 14, gy + 46, t + ' table', { size: 15, w: 800 });
      fs.forEach((f, m) => { b += T(x + 14, gy + 70 + m * 17, f, { size: 12, w: 600, mono: true, c: INK }); });
    });
    b += strip(18, 424, 644, ['Each line of the logbook is one borrowing, so it becomes one record of Borrowings.'], 'note');
  } else if (i === 2) {
    b += tbl(18, 56, 'Students', [['student_no', 112], ['name', 102], ['section', 82]], [['2025-0457', 'Ana Cruz', 'BSIT 1A'], ['2025-0611', 'Ben Reyes', 'BSIT 1A'], ['2025-0723', 'Carla Diaz', 'BSIT 1B']], { rh: 26, keys: ['PK'], head: ORANGEI });
    b += tbl(334, 56, 'Books', [['book_id', 86], ['title', 140], ['author', 102]], [['B101', 'Noli Me Tangere', 'José Rizal'], ['B102', 'El Filibusterismo', 'José Rizal'], ['B103', 'Florante at Laura', 'F. Balagtas']], { rh: 26, keys: ['PK'], head: '#1c4479' });
    b += tbl(18, 220, 'Borrowings', [['borrow_no', 110], ['student_no', 132], ['book_id', 104], ['date_borrowed', 156], ['due_date', 142]], [['1', '2025-0457', 'B101', 'Dec 1', 'Dec 8'], ['2', '2025-0457', 'B103', 'Dec 2', 'Dec 9'], ['3', '2025-0723', 'B102', 'Dec 3', 'Dec 10'], ['4', '2025-0611', 'B101', 'Dec 9', 'Dec 16']], { rh: 26, keys: ['PK', 'FK', 'FK'], head: GREENI });
    b += T(662, 210, 'The library had no book IDs, so B101, B102, and B103 are made up.', { size: 11.5, w: 700, c: '#1c4479', a: 'end' });
    b += T(18, 400, 'borrow_no is made up too. Each new borrowing gets the next number.', { size: 11.5, w: 700, c: GREENI });
    b += strip(18, 424, 644, ['Borrowings keeps student_no and book_id, not the name or the title.'], 'ok');
  } else if (i === 3) {
    b += ent(18, 56, 170, 'Students', [['PK', 'student_no'], ['', 'name'], ['', 'section']]);
    b += ent(255, 56, 170, 'Borrowings', [['PK', 'borrow_no'], ['FK', 'student_no'], ['FK', 'book_id'], ['', 'date_borrowed'], ['', 'due_date']]);
    b += ent(492, 56, 170, 'Books', [['PK', 'book_id'], ['', 'title'], ['', 'author']]);
    const y = 113;
    b += L(188, y, 255, y, INK, 1.8) + one(188, y, -1) + many(255, y, 1) + L(425, y, 492, y, INK, 1.8) + many(425, y, -1) + one(492, y, 1);
    b += T(221.5, y - 14, 'makes', { size: 12, w: 700, c: SOFT, a: 'middle' }) + T(458.5, y - 14, 'is in', { size: 12, w: 700, c: SOFT, a: 'middle' });
    const qy = 248;
    b += R(18, qy, 644, 162, { r: 12, f: '#fff', s: LINE, sw: 1.2 }) + T(36, qy + 26, 'Two questions for the line between Students and Borrowings', { size: 13, w: 800 });
    b += T(36, qy + 54, 'Can one student make many borrowings?', { size: 12.5, w: 600, c: SOFT }) + T(400, qy + 54, 'Yes. "Many" at Borrowings.', { size: 12.5, w: 700, c: GREENI });
    b += T(36, qy + 78, 'Can one borrowing belong to many students?', { size: 12.5, w: 600, c: SOFT }) + T(400, qy + 78, 'No. "One" at Students.', { size: 12.5, w: 700, c: GREENI });
    b += L(36, qy + 96, 644, qy + 96, '#e1e6ed', 1);
    b += T(36, qy + 120, 'Quick check. The "many" end is always at the table with the foreign key.', { size: 12.5, w: 700, c: BLUE });
    b += T(36, qy + 144, 'Students and Books have no line, because no foreign key links them directly.', { size: 12.5, w: 700, c: BLUE });
    b += strip(18, 424, 644, ['Students and Books are many-to-many, through Borrowings.'], 'ok');
  } else {
    b += tbl(18, 56, 'Data definition of the Borrowings table', [['Field name', 150], ['Data type', 116], ['Field size', 100], ['Required', 96], ['Validation rule', 182]],
      [['borrow_no', 'Number', '–', 'Yes', '> 0'], ['student_no', 'Text', '9', 'Yes', '–'], ['book_id', 'Text', '4', 'Yes', '–'], ['date_borrowed', 'Date', '–', 'Yes', '–'], ['due_date', 'Date', '–', 'Yes', '> date_borrowed']], { rh: 34, size: 12.5 });
    const ny = 304;
    b += R(18, ny, 644, 106, { r: 12, f: '#fff', s: LINE, sw: 1.2 });
    b += T(36, ny + 28, 'Field size is only for text fields. 2025-0457 has 9 characters, and B101 has 4.', { size: 12.5, w: 600, c: SOFT });
    b += T(36, ny + 54, 'Write a dash (–) when a field has no size or no rule.', { size: 12.5, w: 600, c: SOFT });
    b += T(36, ny + 80, 'The rule "> date_borrowed" stops a due date that is before the borrowing date.', { size: 12.5, w: 700, c: INK });
    b += strip(18, 424, 644, ['The data definition is done before any record is entered.'], 'note');
  }
  const alt = [
    'Step 1. A paper library logbook with the columns date, student number, name, section, book title, author, and due date, and four lines. Ana Cruz\'s student number, name, and section are highlighted because they are written twice. The book Noli Me Tangere and its author are highlighted because they are written twice.',
    'Step 2. The logbook columns are colored in three groups. Student number, name, and section describe the student and go to the Students table. Book title and author describe the book and go to the Books table. Date and due date describe one borrowing and go to the Borrowings table. Each line of the logbook becomes one record of Borrowings.',
    'Step 3. Three tables with records. Students has student_no as primary key, name, and section. Books has book_id as primary key, made up as B101, B102, and B103, with title and author. Borrowings has borrow_no as primary key, student_no and book_id as foreign keys, date_borrowed, and due_date, with four records. Borrowings keeps student_no and book_id, not the name or the title.',
    'Step 4. The ER diagram. Students with student_no, name, and section. Borrowings with borrow_no, student_no and book_id as foreign keys, date_borrowed, and due_date. Books with book_id, title, and author. One student makes many borrowings; one book is in many borrowings. Two questions decide the marks: can one student make many borrowings, yes, so many at Borrowings; can one borrowing belong to many students, no, so one at Students. The many end is always at the table with the foreign key. Students and Books have no line, because no foreign key links them directly.',
    'Step 5. The data definition of the Borrowings table. borrow_no is a number, required, with the rule greater than 0. student_no is text of size 9, required. book_id is text of size 4, required. date_borrowed is a date, required. due_date is a date, required, with the rule greater than date_borrowed. Field size is only for text fields. A dash means no size or no rule.',
  ][i];
  return wrap(W, H, alt, b);
}

// the parts of an ER diagram, pointed out on one Students-Orders pair
export function erPartsPic() {
  const W = 700, H = 318;
  let b = R(0, 0, W, H, { r: 16, f: WASH });
  b += ent(60, 96, 170, 'Students', [['PK', 'student_no'], ['', 'name'], ['', 'phone']]);
  b += ent(470, 96, 170, 'Orders', [['PK', 'order_no'], ['FK', 'student_no'], ['FK', 'meal_id'], ['', 'pickup_time']]);
  const y = 156;
  b += L(230, y, 470, y, INK, 2) + one(230, y, -1) + many(470, y, 1) + T(350, y - 14, 'places', { size: 13, w: 700, c: SOFT, a: 'middle' });
  const lead = (x1, y1, x2, y2) => L(x1, y1, x2, y2, ORANGE, 1.4, '4 3') + C(x1, y1, 4, ORANGE);
  const lab = (x, yy, t, sub, a = 'middle') => T(x, yy, t, { size: 13.5, w: 800, c: ORANGEI, a }) + T(x, yy + 18, sub, { size: 12, w: 600, c: SOFT, a });
  // box
  b += lead(145, 92, 145, 58) + lab(145, 32, 'Box', 'one entity, which becomes a table');
  // verb
  b += lead(350, 128, 350, 58) + lab(350, 32, 'Verb', 'the name of the relationship');
  // line
  b += lead(350, y + 2, 350, 214) + lab(350, 234, 'Line', 'a relationship between two boxes');
  // one mark
  b += lead(245, y + 10, 190, 268) + lab(190, 288, 'One', 'two short bars');
  // many mark
  b += lead(460, y + 10, 520, 268) + lab(520, 288, 'Many', 'the crow\'s foot');
  return wrap(W, H, 'The parts of an ER diagram, shown on two boxes, Students and Orders. Each box is one entity, which becomes a table. The line between them is a relationship between two boxes. The verb places on the line is the name of the relationship. Two short bars at the Students end mean one. The crow\'s foot at the Orders end means many.', b);
}
