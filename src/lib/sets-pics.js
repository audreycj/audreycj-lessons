// Sets lesson pictures (chat 67). Same clean, realistic style as dfs-pics.js (flat colors, 1.6 ink outlines,
// no gradients). Self-contained (no imports) so it renders in the cloud with node + rsvg-convert.
const TEAL = '#0e6b63', ORANGE = '#e8662e', INK = '#1b2a2e', SOFT = '#55605f', RED = '#b23a33', BLUE = '#2f6fa8', GREEN = '#3f8a4f';
const SKY = '#cfe3f3', BUT = '#f8dc95', TW = '#d7ece9', OW = '#fbdccc', W = '#ffffff', PAPER = '#fbf9f4', LINE = '#dfe3e1';
const GOLD = '#f2c04e', GOLDD = '#b8860b';
const F = "font-family='Nunito, sans-serif'";
const M = "font-family='JetBrains Mono, Menlo, monospace'";
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const t = (x, y, s, q = {}) => `<text x="${x}" y="${y}" text-anchor="${q.a || 'middle'}" ${q.mono ? M : F} font-size="${q.size || 12}" font-weight="${q.w || 700}" fill="${q.c || INK}"${q.halo ? ` stroke="${W}" stroke-width="4" paint-order="stroke" stroke-linejoin="round"` : ''}>${esc(s)}</text>`;
const tl = (x, y, s, q = {}) => t(x, y, s, { ...q, a: 'start' });
const r1 = (s) => s.replace(/(\d+\.\d)\d+/g, '$1');
const marker = (id, c, sz = 12) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="${sz}" markerHeight="${sz}" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="${c}"/></marker>`;
const pill = (x, y, l1, c, q = {}) => { const w = (q.w || l1.length * 7.3 + 28), h = 28;
  return `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="14" fill="${c}"/>` + t(x, y + 4.5, l1, { size: q.size || 12.5, w: 800, c: W }); };
const card = (x0, y0, w, h, title, c) => `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="14" fill="${W}" stroke="${LINE}" stroke-width="1.5"/><path d="M${x0} ${y0 + 14} A14 14 0 0 1 ${x0 + 14} ${y0} H${x0 + w - 14} A14 14 0 0 1 ${x0 + w} ${y0 + 14} V${y0 + 8} H${x0} Z" fill="${c}"/>` + tl(x0 + 16, y0 + 34, title, { size: 14.5, w: 800, c });
const frame = (VW, VH, bg = PAPER) => `<rect x="1" y="1" width="${VW - 2}" height="${VH - 2}" rx="14" fill="${bg}" stroke="#e4e0d6" stroke-width="1.5"/>`;
const svgOpen = (VW, VH, label, defs = '', cls = '') => `<svg class="objbox gi-pic${cls ? ' ' + cls : ''}" viewBox="0 0 ${VW} ${VH}" role="img" aria-label="${esc(label)}"><defs>${defs}</defs>`;
// a name chip (white box with ink outline)
const chip = (x, y, s, q = {}) => { const w = q.w || Math.max(40, s.length * 8.2 + 20), h = q.h || 28;
  return `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="7" fill="${q.fill || W}" stroke="${q.stroke || INK}" stroke-width="1.5"/>` + t(x, y + 5, s, { size: q.size || 13.5, w: 800, c: q.c || INK, mono: q.mono }); };
const check = (x, y, c = GREEN) => `<path d="M${x - 6} ${y} l4.5 4.5 l8 -9" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;

/* ---------- a person (front view), hands go where you say ---------- */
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
function person(q) {
  const x = q.x, top = q.FY - q.H, hc = top + 27, S = top + 64, WA = top + 150;
  let s = '';
  if (q.hair === 'pony') s += `<path d="M${x + 14} ${hc - 18} Q${x + 44} ${hc - 6} ${x + 38} ${hc + 30} Q${x + 34} ${hc + 50} ${x + 24} ${hc + 58} Q${x + 30} ${hc + 30} ${x + 18} ${hc + 4} Z" fill="${q.hairC}" stroke="${INK}" stroke-width="1.4"/>`;
  if (q.skirt) {
    const sb = WA + 58;
    s += `<rect x="${x - 17}" y="${sb - 4}" width="12" height="${q.FY - sb - 4}" rx="5" fill="${q.skin}" stroke="${INK}" stroke-width="1.3"/><rect x="${x + 5}" y="${sb - 4}" width="12" height="${q.FY - sb - 4}" rx="5" fill="${q.skin}" stroke="${INK}" stroke-width="1.3"/>`;
    s += `<rect x="${x - 18}" y="${q.FY - 30}" width="14" height="22" rx="3" fill="${W}" stroke="${INK}" stroke-width="1.2"/><rect x="${x + 4}" y="${q.FY - 30}" width="14" height="22" rx="3" fill="${W}" stroke="${INK}" stroke-width="1.2"/>`;
    s += `<path d="M${x - 30} ${WA - 4} H${x + 30} L${x + 40} ${sb} H${x - 40} Z" fill="${q.skirt}" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>`;
  } else s += `<path d="M${x - 29} ${WA - 4} H${x + 29} L${x + 27} ${q.FY - 10} H${x + 3} L${x} ${WA + 30} L${x - 3} ${q.FY - 10} H${x - 27} Z" fill="${q.pants}" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>`;
  s += `<path d="M${x - 30} ${q.FY - 10} h24 q4 0 4 5 v5 h-34 q0 -10 6 -10 Z" fill="${INK}"/><path d="M${x + 6} ${q.FY - 10} h24 q6 0 6 10 h-34 v-5 q0 -5 4 -5 Z" fill="${INK}"/>`;
  s += `<path d="M${x - 34} ${S + 16} Q${x - 34} ${S} ${x - 18} ${S} H${x + 18} Q${x + 34} ${S} ${x + 34} ${S + 16} L${x + 31} ${WA} H${x - 31} Z" fill="${q.shirt}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
  s += `<rect x="${x - 7}" y="${top + 46}" width="14" height="${S - top - 44}" fill="${q.skin}" stroke="${INK}" stroke-width="1.3"/>`;
  if (q.collar) s += `<path d="M${x - 12} ${S - 2} L${x} ${S + 12} L${x - 4} ${S + 18} L${x - 16} ${S + 6} Z M${x + 12} ${S - 2} L${x} ${S + 12} L${x + 4} ${S + 18} L${x + 16} ${S + 6} Z" fill="${W}" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/>`;
  const L = q.left || [x - 40, S + 96], R = q.right || [x + 40, S + 96];
  s += arm([x - 30, S + 10], q.lel || [x - 44, S + 62], L, q.skin, q.shirt) + arm([x + 30, S + 10], q.rel || [x + 44, S + 62], R, q.skin, q.shirt);
  s += face(x, hc, q);
  if (q.hair === 'pony') s += `<path d="M${x - 23} ${hc + 2} Q${x - 26} ${hc - 30} ${x} ${hc - 28} Q${x + 26} ${hc - 30} ${x + 23} ${hc + 2} Q${x + 18} ${hc - 12} ${x + 6} ${hc - 14} Q${x - 4} ${hc - 6} ${x - 16} ${hc - 10} Q${x - 20} ${hc - 6} ${x - 23} ${hc + 2} Z" fill="${q.hairC}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>`;
  if (q.hair === 'short') s += `<path d="M${x - 23} ${hc - 2} Q${x - 25} ${hc - 30} ${x} ${hc - 29} Q${x + 25} ${hc - 30} ${x + 23} ${hc - 2} Q${x + 20} ${hc - 14} ${x + 8} ${hc - 15} Q${x - 6} ${hc - 18} ${x - 23} ${hc - 2} Z" fill="${q.hairC}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>`;
  return { s, L, R };
}

/* ---------- phone ---------- */
function phone(x, y, w, h, title, body) {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="#2a3336" stroke="${INK}" stroke-width="1.6"/><rect x="${x + 9}" y="${y + 14}" width="${w - 18}" height="${h - 28}" rx="12" fill="${W}"/>`;
  s += `<rect x="${x + w / 2 - 22}" y="${y + 5}" width="44" height="5" rx="2.5" fill="#55605f"/>`;
  s += `<path d="M${x + 9} ${y + 26} A12 12 0 0 1 ${x + 21} ${y + 14} H${x + w - 21} A12 12 0 0 1 ${x + w - 9} ${y + 26} V${y + 52} H${x + 9} Z" fill="${TEAL}"/>` + t(x + w / 2, y + 39, title, { size: 13, w: 800, c: W });
  return s + body;
}

/** Part 1 "What is a set?": four canteen orders come in, and Ana orders twice. The order list (a list) writes Ana again; the "Customers today" app (a set) does not add her again. */
export function listVsSet() {
  const VW = 640, VH = 420;
  let s = svgOpen(VW, VH, 'At the top, four canteen orders come in one at a time, from Ana, Ben, Ana, and Carla. Ana orders a second time. On the left, the canteen order slip is a list. It writes every order, so Ana is written two times, on line 1 with adobo and on line 3 with juice. On the right, a Customers today app on the cashier phone works like a set. When Ana orders the second time, the app shows a message that Ana is already on the list, so she is not added again. The app shows Ana, Ben, and Carla once each.', marker('lvA', SOFT, 13)) + frame(VW, VH);
  s += t(VW / 2, 30, 'Four canteen orders come in, one at a time', { size: 13.5, w: 800, c: SOFT });
  ['Ana', 'Ben', 'Ana', 'Carla'].forEach((n, i) => { s += chip(222 + i * 66, 60, n, { fill: i === 2 ? OW : W, w: 58 }); });
  s += t(354, 92, 'Ana orders again', { size: 12, w: 800, c: ORANGE });
  s += `<path d="M250 80 Q190 100 172 130" fill="none" stroke="${SOFT}" stroke-width="2.2" marker-end="url(#lvA)"/><path d="M400 80 Q450 100 468 124" fill="none" stroke="${SOFT}" stroke-width="2.2" marker-end="url(#lvA)"/>`;
  // order slip (a list): paper with a torn zigzag bottom
  const cx = 62, cy = 138, cw = 220, ch = 214;
  let zig = ''; for (let i = 22; i >= 0; i--) zig += ` L${cx + i * cw / 22} ${cy + ch + (i % 2 ? 7 : 0)}`;
  s += `<path d="M${cx} ${cy} H${cx + cw}${zig} Z" fill="${W}" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>`;
  s += `<path d="M${cx} ${cy + 8} A8 8 0 0 1 ${cx + 8} ${cy} H${cx + cw - 8} A8 8 0 0 1 ${cx + cw} ${cy + 8} V${cy + 34} H${cx} Z" fill="${ORANGE}"/>` + t(cx + cw / 2, cy + 23, 'Canteen orders', { size: 13.5, w: 800, c: W });
  s += tl(cx + 44, cy + 54, 'Name', { size: 11, w: 800, c: SOFT }) + tl(cx + 128, cy + 54, 'Order', { size: 11, w: 800, c: SOFT });
  [['Ana', 'Adobo'], ['Ben', 'Pancit'], ['Ana', 'Juice'], ['Carla', 'Rice']].forEach(([n, f], i) => { const y = cy + 82 + i * 32;
    if (n === 'Ana') s += `<rect x="${cx + 10}" y="${y - 20}" width="${cw - 20}" height="28" rx="4" fill="${OW}"/>`;
    s += `<line x1="${cx + 14}" y1="${y + 8}" x2="${cx + cw - 14}" y2="${y + 8}" stroke="#d9dedd" stroke-width="1.1" stroke-dasharray="4 3"/>` + tl(cx + 18, y, (i + 1) + '.', { size: 13, c: SOFT }) + tl(cx + 44, y, n, { size: 14.5, w: 800, c: '#23396b' }) + tl(cx + 128, y, f, { size: 13.5, w: 700, c: SOFT }); });
  s += t(cx + cw / 2, cy + ch + 34, 'A list writes Ana two times', { size: 13.5, w: 800, c: ORANGE });
  // phone (a set)
  const px = 384, py = 128, pw = 192, ph = 236;
  let body = '';
  ['Ana', 'Ben', 'Carla'].forEach((n, i) => { const y = py + 80 + i * 34;
    body += `<circle cx="${px + 34}" cy="${y - 4}" r="11" fill="${[SKY, OW, TW][i]}" stroke="${INK}" stroke-width="1.2"/>` + t(px + 34, y + 0.5, n[0], { size: 11, w: 800 }) + tl(px + 52, y + 1, n, { size: 14, w: 700 }) + check(px + pw - 30, y - 4) + `<line x1="${px + 18}" y1="${y + 13}" x2="${px + pw - 18}" y2="${y + 13}" stroke="${LINE}" stroke-width="1"/>`; });
  const ty = py + ph - 74;
  body += `<rect x="${px + 14}" y="${ty}" width="${pw - 28}" height="46" rx="8" fill="${OW}" stroke="${ORANGE}" stroke-width="1.5"/>` + t(px + pw / 2, ty + 19, 'Ana is already on the list,', { size: 11, w: 800 }) + t(px + pw / 2, ty + 36, 'so she is not added again.', { size: 11, w: 800 });
  s += phone(px, py, pw, ph, 'Customers today', body);
  s += t(px + pw / 2, cy + ch + 34, 'A set keeps Ana only once', { size: 13.5, w: 800, c: TEAL });
  return r1(s + '</svg>');
}

/** Part 1 "Sets in real life": Ana taps her ID card at the classroom door twice, but the attendance screen lists her once. */
export function doorTap() {
  const VW = 640, VH = 420, FY = 382, SKIN = '#f3cfa6';
  let s = svgOpen(VW, VH, 'A classroom door with a sign that says Room 204. Next to the door, an ID card reader is on the wall. Ana, a student in a school uniform, holds her ID card against the reader. A badge says she tapped 2 times. On the wall above, a screen shows the attendance list for Room 204, which lists Ana, Ben, and Carla once each. Ana is listed once.', marker('dtA', ORANGE, 13), '') ;
  s += `<rect width="${VW}" height="${FY}" fill="#f4efe4" rx="14"/><rect y="${FY - 26}" width="${VW}" height="26" fill="#e6dcc8"/><rect y="${FY}" width="${VW}" height="${VH - FY}" fill="#d9cdb8"/>`;
  s += `<rect x="1" y="1" width="${VW - 2}" height="${VH - 2}" rx="14" fill="none" stroke="#e4e0d6" stroke-width="1.5"/>`;
  // door
  const dx = 60, dy = 96, dw = 150;
  s += `<rect x="${dx - 12}" y="${dy - 12}" width="${dw + 24}" height="${FY - dy + 12}" fill="#c9b99b" stroke="${INK}" stroke-width="1.6"/><rect x="${dx}" y="${dy}" width="${dw}" height="${FY - dy}" fill="#a86f3f" stroke="${INK}" stroke-width="1.6"/>`;
  s += `<rect x="${dx + 36}" y="${dy + 26}" width="${dw - 72}" height="70" rx="3" fill="${SKY}" stroke="${INK}" stroke-width="1.4"/><line x1="${dx + dw / 2}" y1="${dy + 26}" x2="${dx + dw / 2}" y2="${dy + 96}" stroke="${INK}" stroke-width="1.2"/>`;
  s += `<rect x="${dx + 18}" y="${dy + 130}" width="${dw - 36}" height="90" rx="3" fill="none" stroke="#8d5a30" stroke-width="1.6"/><rect x="${dx + dw - 30}" y="${dy + 120}" width="10" height="30" rx="4" fill="#d8d2c4" stroke="${INK}" stroke-width="1.3"/>`;
  s += `<rect x="${dx + 30}" y="${dy - 56}" width="${dw - 60}" height="32" rx="5" fill="${W}" stroke="${INK}" stroke-width="1.5"/>` + t(dx + dw / 2, dy - 35, 'Room 204', { size: 14, w: 800 });
  // reader
  const rx = 262, ry = 200;
  s += `<rect x="${rx}" y="${ry}" width="46" height="70" rx="8" fill="#38464a" stroke="${INK}" stroke-width="1.6"/><rect x="${rx + 8}" y="${ry + 10}" width="30" height="20" rx="3" fill="#9fe0c9"/><circle cx="${rx + 23}" cy="${ry + 50}" r="9" fill="none" stroke="#9fe0c9" stroke-width="2"/><circle cx="${rx + 23}" cy="${ry + 50}" r="3.5" fill="#9fe0c9"/>`;
  // screen
  const sx = 462, sy = 40, sw = 166, sh = 170;
  s += `<rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="10" fill="#2a3336" stroke="${INK}" stroke-width="1.6"/><rect x="${sx + 8}" y="${sy + 8}" width="${sw - 16}" height="${sh - 16}" rx="5" fill="${W}"/>`;
  s += `<path d="M${sx + 8} ${sy + 13} A5 5 0 0 1 ${sx + 13} ${sy + 8} H${sx + sw - 13} A5 5 0 0 1 ${sx + sw - 8} ${sy + 13} V${sy + 36} H${sx + 8} Z" fill="${TEAL}"/>` + t(sx + sw / 2, sy + 28, 'Attendance', { size: 13, w: 800, c: W });
  ['Ana', 'Ben', 'Carla'].forEach((n, i) => { const y = sy + 62 + i * 32;
    if (i === 0) s += `<rect x="${sx + 16}" y="${y - 18}" width="${sw - 32}" height="28" rx="5" fill="${BUT}"/>`;
    s += tl(sx + 28, y + 1, n, { size: 14, w: 700 }) + check(sx + sw - 36, y - 4); });
  // student
  const st = person({ x: 400, FY, H: 286, skin: SKIN, hair: 'pony', hairC: '#3b2618', shirt: W, collar: true, skirt: '#2c3e6b', look: -1.4,
    left: [rx + 50, ry + 44], lel: [338, 266], right: [430, 302], rel: [442, 250] });
  s += st.s;
  s += `<g transform="rotate(-8 ${rx + 56} ${ry + 40})"><rect x="${rx + 44}" y="${ry + 20}" width="30" height="42" rx="3" fill="${W}" stroke="${INK}" stroke-width="1.4"/><rect x="${rx + 44}" y="${ry + 20}" width="30" height="10" rx="2" fill="${BLUE}"/><circle cx="${rx + 59}" cy="${ry + 42}" r="6" fill="#e7c9a6"/></g>`;
  s += hand(...st.L, SKIN) + hand(...st.R, SKIN);
  // tap marks
  s += `<path d="M${rx - 6} ${ry + 30} q-8 20 0 40 M${rx - 14} ${ry + 24} q-12 26 0 52" fill="none" stroke="${ORANGE}" stroke-width="2.4" stroke-linecap="round"/>`;
  s += pill(rx - 4, ry + 108, 'Ana tapped 2 times', ORANGE, { w: 150 });
  s += pill(sx + sw / 2, sy + sh + 24, 'Ana is listed once', TEAL, { w: 150 });
  return r1(s + '</svg>');
}

// a head-and-shoulders portrait centered at (0, 0) = face center; scale with sc
const PPL = {
  Ana: { skin: '#f3cfa6', hair: 'long', hairC: '#3b2618', shirt: '#e98f86' },
  Ben: { skin: '#c98e63', hair: 'short', hairC: '#1f1a17', shirt: '#7fb3d8' },
  Carla: { skin: '#e8b98f', hair: 'bob', hairC: '#7a4a2a', shirt: '#9fcf98' },
  Rosa: { skin: '#d9a77c', hair: 'long', hairC: '#8e8a86', shirt: '#c98fc4' },
  Dan: { skin: '#b97f56', hair: 'short', hairC: '#1f1a17', shirt: '#e7b43c', cap: true },
};
function bust(cx, cy, n, sc) {
  const q = PPL[n]; let s = `<g transform="translate(${cx} ${cy}) scale(${sc})">`;
  if (q.hair === 'long') s += `<path d="M-25 -6 Q-30 40 -20 50 H20 Q30 40 25 -6 Z" fill="${q.hairC}" stroke="${INK}" stroke-width="1.5"/>`;
  s += `<path d="M-44 74 Q-44 42 -20 38 H20 Q44 42 44 74 Z" fill="${q.shirt}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
  s += `<path d="M-12 36 L0 50 L12 36" fill="none" stroke="${INK}" stroke-width="1.4"/><rect x="-7" y="18" width="14" height="20" fill="${q.skin}" stroke="${INK}" stroke-width="1.3"/>`;
  s += face(0, 0, q);
  if (q.hair === 'long') s += `<path d="M-23 2 Q-26 -30 0 -28 Q26 -30 23 2 Q18 -12 4 -14 Q-6 -8 -16 -10 Q-20 -6 -23 2 Z" fill="${q.hairC}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>`;
  if (q.hair === 'short') s += `<path d="M-23 -2 Q-25 -30 0 -29 Q25 -30 23 -2 Q20 -14 8 -15 Q-6 -18 -23 -2 Z" fill="${q.hairC}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>`;
  if (q.cap) s += `<path d="M-24 -10 Q-24 -34 0 -34 Q24 -34 24 -10 Z" fill="${RED}" stroke="${INK}" stroke-width="1.5"/><path d="M14 -12 Q34 -14 40 -8 Q30 -4 14 -8 Z" fill="${RED}" stroke="${INK}" stroke-width="1.4"/>`;
  if (q.hair === 'bob') s += `<path d="M-25 12 Q-30 -30 0 -29 Q30 -30 25 12 Q20 8 21 -6 Q10 -14 -4 -16 Q-14 -8 -21 -6 Q-20 8 -25 12 Z" fill="${q.hairC}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/><circle cx="16" cy="-17" r="4" fill="${GOLD}" stroke="${INK}" stroke-width="1.2"/>`;
  return s + '</g>';
}
const medal = (x, y, k) => { const c = [['#f2c04e', '#b8860b'], ['#cfd6db', '#8a969e'], ['#d9935a', '#9a5a2a']][k];
  return `<path d="M${x - 7} ${y - 20} L${x - 2} ${y - 6} M${x + 7} ${y - 20} L${x + 2} ${y - 6}" stroke="${[RED, BLUE, GREEN][k]}" stroke-width="5" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="9" fill="${c[0]}" stroke="${c[1]}" stroke-width="2"/>` + t(x, y + 4, String(k + 1), { size: 10, w: 800, c: c[1] }); };

/** Part 1 "Unordered": a list is like a quiz ranking on a screen (order matters, each name has an index); a set is like a group photo (order does not matter). */
export function orderPic() {
  const VW = 680, VH = 560;
  let s = svgOpen(VW, VH, 'Left, a list, shown as quiz results on a screen. First, Ana is at index 0 with 90 points, Ben at index 1 with 85, and Carla at index 2 with 80. After the last round, Carla moves to the top. Now Carla is at index 0 with 95, Ana at 1, and Ben at 2. The order changed, so it is a different list. Right, a set, shown as two photos of Project Group 3. In the first photo, Ana, Ben, and Carla stand in that order. In the second photo, they stand as Ben, Carla, and Ana. The order does not matter, so it is the same set.', marker('opA', SOFT, 13)) + frame(VW, VH);
  s += `<line x1="340" y1="24" x2="340" y2="${VH - 24}" stroke="${LINE}" stroke-width="1.5"/>`;
  s += pill(175, 34, 'A list', BLUE, { w: 100, size: 16 }) + pill(510, 34, 'A set', TEAL, { w: 100, size: 16 });
  // quiz results screen
  const screen = (x, y, rows, up) => { const w = 290, h = 186; let r = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#2a3336" stroke="${INK}" stroke-width="1.6"/><rect x="${x + 8}" y="${y + 8}" width="${w - 16}" height="${h - 16}" rx="5" fill="${W}"/>`;
    r += `<path d="M${x + 8} ${y + 13} A5 5 0 0 1 ${x + 13} ${y + 8} H${x + w - 13} A5 5 0 0 1 ${x + w - 8} ${y + 13} V${y + 40} H${x + 8} Z" fill="${BLUE}"/>` + t(x + w / 2, y + 30, 'Quiz results', { size: 16, w: 800, c: W });
    rows.forEach(([n, sc], i) => { const ry = y + 68 + i * 40;
      if (up && i === 0) r += `<rect x="${x + 14}" y="${ry - 18}" width="${w - 28}" height="36" rx="6" fill="${BUT}"/>`;
      if (i) r += `<line x1="${x + 18}" y1="${ry - 20}" x2="${x + w - 18}" y2="${ry - 20}" stroke="${LINE}" stroke-width="1"/>`;
      r += `<rect x="${x + 20}" y="${ry - 13}" width="42" height="26" rx="5" fill="#da7a45" stroke="#a9532a" stroke-width="1.5"/>` + t(x + 41, ry + 6, '[' + i + ']', { size: 15, w: 900, c: W, mono: true }).replace('>[', ' stroke="#ffffff" stroke-width="0.7">[');
      r += medal(x + 82, ry + 4, i) + `<clipPath id="qa${x}${y}${i}"><circle cx="${x + 116}" cy="${ry}" r="15"/></clipPath><circle cx="${x + 116}" cy="${ry}" r="15" fill="#e9eef1"/><g clip-path="url(#qa${x}${y}${i})">${bust(x + 116, ry - 2, n, 0.36)}</g><circle cx="${x + 116}" cy="${ry}" r="15" fill="none" stroke="${INK}" stroke-width="1.3"/>`;
      r += tl(x + 140, ry + 6, n, { size: 16.5, w: 800 }) + t(x + w - 28, ry + 6, String(sc), { size: 16, w: 800, c: SOFT, a: 'end' }); });
    return r; };
  s += screen(30, 66, [['Ana', 90], ['Ben', 85], ['Carla', 80]], false);
  s += `<line x1="70" y1="262" x2="70" y2="292" stroke="${SOFT}" stroke-width="2.4" marker-end="url(#opA)"/>` + tl(86, 274, 'After the last round,', { size: 14.5, w: 800, c: SOFT }) + tl(86, 292, 'Carla moves to the top', { size: 14.5, w: 800, c: SOFT });
  s += screen(30, 302, [['Carla', 95], ['Ana', 90], ['Ben', 85]], true);
  s += t(175, 540, 'A new order is a different list', { size: 16, w: 800, c: BLUE });
  // group photos
  const photo = (x, y, ns, rot) => { const w = 270, h = 196; let r = `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})"><rect x="${x + 4}" y="${y + 5}" width="${w}" height="${h}" rx="3" fill="#000" opacity="0.08"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${W}" stroke="${INK}" stroke-width="1.5"/>`;
    const id = 'ph' + y; r += `<clipPath id="${id}"><rect x="${x + 12}" y="${y + 12}" width="${w - 24}" height="${h - 52}"/></clipPath><g clip-path="url(#${id})"><rect x="${x + 12}" y="${y + 12}" width="${w - 24}" height="${h - 52}" fill="#dfeaf2"/>`;
    r += `<rect x="${x + 40}" y="${y + 22}" width="${w - 80}" height="44" rx="2" fill="#3d6b55" stroke="#8a6a44" stroke-width="4"/><rect x="${x + 12}" y="${y + 120}" width="${w - 24}" height="40" fill="#cdbfa6"/>`;
    ns.forEach((n, i) => { r += bust(x + 62 + i * 73, y + 84, n, 0.78); });
    ns.forEach((n, i) => { r += chip(x + 62 + i * 73, y + 136, n, { w: 62, h: 24, size: 13.5, fill: W }); });
    r += `</g><rect x="${x + 12}" y="${y + 12}" width="${w - 24}" height="${h - 52}" fill="none" stroke="${INK}" stroke-width="1.2"/>` + t(x + w / 2, y + h - 14, 'Project Group 3', { size: 15, w: 800, c: '#23396b' });
    return r + '</g>'; };
  s += photo(375, 70, ['Ana', 'Ben', 'Carla'], -1.5);
  s += t(510, 296, '=', { size: 34, w: 800, c: TEAL });
  s += photo(375, 306, ['Ben', 'Carla', 'Ana'], 1.5);
  s += t(510, 540, 'A new order is the same set', { size: 16, w: 800, c: TEAL });
  return r1(s + '</svg>');
}

/** Part 1 ADT: two sari-sari stores answer the same question, but each arranges its stock differently inside. */
export function storePic() {
  const VW = 680, VH = 412;
  let s = svgOpen(VW, VH, 'Two sari-sari stores stand side by side, with a customer between them who asks, Do you have Coke? Both stores answer, Yes. Through the window grill of the first store, the drinks stand in neat rows on shelves. Through the grill of the second store, the drinks are kept in crates on the floor. What you can ask is the same at both stores. How the stock is arranged inside is different.') + frame(VW, VH);
  const store = (x0, name, inside) => { const w = 230; let r = '';
    r += `<path d="M${x0 - 10} 108 L${x0 + 20} 70 H${x0 + w - 20} L${x0 + w + 10} 108 Z" fill="#e7b43c" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>` + [1, 2, 3, 4, 5, 6].map((i) => `<line x1="${x0 + i * w / 7}" y1="72" x2="${x0 - 6 + i * (w + 12) / 7}" y2="106" stroke="#b8862a" stroke-width="1.3"/>`).join('');
    r += `<rect x="${x0}" y="108" width="${w}" height="232" fill="#d9b48a" stroke="${INK}" stroke-width="1.6"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<line x1="${x0}" y1="${130 + i * 28}" x2="${x0 + w}" y2="${130 + i * 28}" stroke="#c39a6c" stroke-width="1.2"/>`).join('');
    r += `<rect x="${x0 + 30}" y="116" width="${w - 60}" height="26" rx="4" fill="${W}" stroke="${INK}" stroke-width="1.4"/>` + t(x0 + w / 2, 134, name, { size: 13, w: 800, c: RED });
    r += `<rect x="${x0 + 22}" y="152" width="${w - 44}" height="128" fill="#5b4632" stroke="${INK}" stroke-width="1.6"/>` + inside(x0 + 22, 152, w - 44);
    for (let i = 1; i < 12; i++) r += `<line x1="${x0 + 22 + i * (w - 44) / 12}" y1="152" x2="${x0 + 22 + i * (w - 44) / 12}" y2="280" stroke="#9aa3a1" stroke-width="2.4"/>`;
    r += `<rect x="${x0 + 14}" y="278" width="${w - 28}" height="12" rx="2" fill="#a2713f" stroke="${INK}" stroke-width="1.4"/>`;
    r += `<rect x="${x0 + w / 2 - 40}" y="296" width="80" height="34" rx="6" fill="${W}" stroke="${INK}" stroke-width="1.3"/>` + t(x0 + w / 2, 318, '"Yes, we do."', { size: 12, w: 800, c: TEAL });
    return r; };
  const bottle = (x, y, c) => `<path d="M${x - 5} ${y} V${y - 18} q0 -6 3 -9 V${y - 32} h4 V${y - 27} q3 3 3 9 V${y} Z" fill="${c}" stroke="${INK}" stroke-width="1"/>`;
  const shelves = (x, y, w) => { let r = ''; for (let k = 0; k < 3; k++) { const yy = y + 42 + k * 40; r += `<rect x="${x + 4}" y="${yy}" width="${w - 8}" height="4" fill="#c9a06f"/>`; for (let i = 0; i < 9; i++) r += bottle(x + 16 + i * 18.5, yy, [RED, '#2f7d3f', ORANGE][k]); } return r; };
  const crates = (x, y, w) => { let r = ''; [[x + 10, y + 74, '#3f6fa8'], [x + 76, y + 74, '#c0392b'], [x + 30, y + 30, '#c0392b']].forEach(([cx, cy, c], k) => {
    for (let i = 0; i < 4; i++) r += bottle(cx + 10 + i * 13, cy + 8, k === 0 ? '#2f7d3f' : RED);
    r += `<rect x="${cx}" y="${cy}" width="58" height="44" rx="3" fill="${c}" stroke="${INK}" stroke-width="1.2"/>` + `<rect x="${cx + 8}" y="${cy + 10}" width="42" height="8" rx="3" fill="#2a2a2a" opacity="0.35"/>`; }); return r; };
  s += store(24, 'Aling Rosa Store', shelves) + store(426, 'Mang Jun Store', crates);
  // customer
  const cu = person({ x: 340, FY: 340, H: 250, skin: '#c98e63', hair: 'short', hairC: '#2a1c12', shirt: '#7fb3d8', pants: '#3b4a5c', look: 0 });
  s += cu.s + hand(...cu.L, '#c98e63') + hand(...cu.R, '#c98e63');
  s += `<rect x="270" y="20" width="140" height="34" rx="10" fill="${W}" stroke="${INK}" stroke-width="1.5"/><path d="M330 54 L340 66 L348 54" fill="${W}" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/><line x1="331" y1="54" x2="347" y2="54" stroke="${W}" stroke-width="2.5"/>` + t(340, 42, '"Do you have Coke?"', { size: 12.5, w: 800 });
  s += `<rect x="24" y="356" width="632" height="1.5" fill="${LINE}"/>`;
  s += pill(186, 384, 'What you can ask is the same', TEAL, { w: 260 });
  s += pill(500, 384, 'How the stock is arranged is different', ORANGE, { w: 290 });
  return r1(s + '</svg>');
}

/** Part 1 "Where sets are used in IT": unique visitors, tags on a post, students in both classes. */
export function setsInIT() {
  const VW = 680, VH = 330;
  let s = svgOpen(VW, VH, 'Three cards. Card 1, unique visitors. A website counter shows 5 visits but 1 unique visitor, because the same person visited 5 times. Card 2, tags on a post. A post was typed with the tag BSIT twice, but the post shows each tag once, BSIT and DOrSU. Card 3, students in both classes. The class lists for ITC 120 and IT 110 both have Ana and Carla, so the students in both classes are Ana and Carla.') + frame(VW, VH);
  const cw = 206, cy = 20, ch = 290;
  // card 1
  let x = 14; s += card(x, cy, cw, ch, 'Unique visitors', BLUE);
  s += `<rect x="${x + 16}" y="${cy + 52}" width="${cw - 32}" height="150" rx="8" fill="${W}" stroke="${INK}" stroke-width="1.4"/><path d="M${x + 16} ${cy + 60} A8 8 0 0 1 ${x + 24} ${cy + 52} H${x + cw - 24} A8 8 0 0 1 ${x + cw - 16} ${cy + 60} V${cy + 72} H${x + 16} Z" fill="#e8ecef"/>` + [0, 1, 2].map((i) => `<circle cx="${x + 28 + i * 10}" cy="${cy + 62}" r="3" fill="${['#e06c5f', '#e8b04a', '#62b36f'][i]}"/>`).join('');
  s += t(x + cw / 2, cy + 108, '5 visits', { size: 20, w: 800, c: SOFT }) + `<line x1="${x + 40}" y1="${cy + 124}" x2="${x + cw - 40}" y2="${cy + 124}" stroke="${LINE}" stroke-width="1.2"/>` + t(x + cw / 2, cy + 158, '1 unique visitor', { size: 17, w: 800, c: BLUE });
  s += [0, 1, 2, 3, 4].map((i) => { const px = x + 47 + i * 28; return `<path d="M${px - 11} ${cy + 252} q0 -15 11 -15 q11 0 11 15 Z" fill="${BLUE}" stroke="${INK}" stroke-width="1.2"/><circle cx="${px}" cy="${cy + 226}" r="8" fill="#f3cfa6" stroke="${INK}" stroke-width="1.2"/>`; }).join('');
  s += t(x + cw / 2, cy + 274, 'The same person, 5 times', { size: 12, w: 700, c: SOFT });
  // card 2
  x = 237; s += card(x, cy, cw, ch, 'Tags on a post', ORANGE);
  s += `<rect x="${x + 16}" y="${cy + 52}" width="${cw - 32}" height="222" rx="8" fill="${W}" stroke="${INK}" stroke-width="1.4"/>`;
  s += `<circle cx="${x + 36}" cy="${cy + 74}" r="11" fill="${SKY}" stroke="${INK}" stroke-width="1.2"/>` + tl(x + 54, cy + 78, 'Ben Cruz', { size: 12.5, w: 800 });
  s += `<rect x="${x + 28}" y="${cy + 94}" width="${cw - 56}" height="78" rx="4" fill="#d6e8f5"/><path d="M${x + 28} ${cy + 172} L${x + 74} ${cy + 124} L${x + 106} ${cy + 152} L${x + 130} ${cy + 134} L${x + cw - 28} ${cy + 172} Z" fill="#9fc9a8"/><circle cx="${x + 150}" cy="${cy + 114}" r="9" fill="#fff3c4"/>`;
  s += tl(x + 28, cy + 196, 'Typed #BSIT #DOrSU #BSIT', { size: 10.5, w: 700, c: SOFT });
  s += chip(x + 66, cy + 228, '#BSIT', { fill: OW, size: 12.5 }) + chip(x + 140, cy + 228, '#DOrSU', { fill: OW, size: 12.5 });
  s += t(x + cw / 2, cy + 262, 'Each tag is shown once', { size: 12, w: 700, c: SOFT });
  // card 3
  x = 460; s += card(x, cy, cw, ch, 'Students in both classes', TEAL);
  const list = (lx, ttl, ns) => { let r = `<rect x="${lx}" y="${cy + 52}" width="80" height="150" rx="6" fill="${W}" stroke="${INK}" stroke-width="1.3"/>` + t(lx + 40, cy + 72, ttl, { size: 11.5, w: 800, c: SOFT });
    ns.forEach((n, i) => { const y = cy + 98 + i * 26; if (n === 'Ana' || n === 'Carla') r += `<rect x="${lx + 6}" y="${y - 15}" width="68" height="21" rx="4" fill="${BUT}"/>`; r += t(lx + 40, y, n, { size: 12.5, w: 700 }); }); return r; };
  s += list(x + 16, 'ITC 120', ['Ana', 'Ben', 'Carla', 'Dan']) + list(x + 110, 'IT 110', ['Carla', 'Eve', 'Ana', 'Fe']);
  s += t(x + cw / 2, cy + 232, 'In both classes', { size: 12, w: 700, c: SOFT }) + chip(x + 70, cy + 260, 'Ana', { fill: BUT }) + chip(x + 136, cy + 260, 'Carla', { fill: BUT });
  return r1(s + '</svg>');
}

/* ---------- Venn diagrams ---------- */
// regions: l = only in A, m = in both, r = only in B. vals = { l: [], m: [], r: [] }.
function venn(ox, oy, id, q) {
  const R = q.R || 78, d = q.d || 92, ax = ox - d / 2, bx = ox + d / 2;
  const on = q.on || '', shade = GOLD;
  let s = `<clipPath id="${id}A"><circle cx="${ax}" cy="${oy}" r="${R}"/></clipPath>`;
  s += `<circle cx="${ax}" cy="${oy}" r="${R}" fill="${on.includes('l') ? shade : W}"/><circle cx="${bx}" cy="${oy}" r="${R}" fill="${on.includes('r') ? shade : W}"/>`;
  s += `<circle cx="${bx}" cy="${oy}" r="${R}" clip-path="url(#${id}A)" fill="${on.includes('m') ? shade : W}"/>`;
  s += `<circle cx="${ax}" cy="${oy}" r="${R}" fill="none" stroke="${BLUE}" stroke-width="2.6"/><circle cx="${bx}" cy="${oy}" r="${R}" fill="none" stroke="${ORANGE}" stroke-width="2.6"/>`;
  s += t(ax - R * 0.62, oy - R - 8, q.an || 'A', { size: 15, w: 800, c: BLUE }) + t(bx + R * 0.62, oy - R - 8, q.bn || 'B', { size: 15, w: 800, c: ORANGE });
  const put = (cx, xs, sz) => xs.forEach((v, i) => { s += t(cx, oy + 5 + (i - (xs.length - 1) / 2) * (sz + 8), v, { size: sz, w: 800 }); });
  const v = q.vals || {}; const sz = q.size || 14;
  put(ax - R * 0.5, v.l || [], sz); put(ox, v.m || [], sz); put(bx + R * 0.5, v.r || [], sz);
  return s;
}

/** Part 1 subsets: A sits inside B, so A ⊆ B; C has Eve, who is not in B, so C is not a subset of B. */
export function subsetPic() {
  const VW = 640, VH = 320;
  let s = svgOpen(VW, VH, 'Left, B is a big circle with Ana, Ben, Carla, and Dan. A is a smaller circle inside it, holding Ana and Ben. Every value of A is in B, so A is a subset of B. Right, the same circle B, and a circle C that holds Ana and Eve. Ana is inside B, but Eve is outside B, so C is not a subset of B.') + frame(VW, VH);
  s += `<line x1="320" y1="24" x2="320" y2="${VH - 24}" stroke="${LINE}" stroke-width="1.5"/>`;
  // left
  s += `<circle cx="160" cy="150" r="108" fill="${TW}" stroke="${TEAL}" stroke-width="2.6"/><circle cx="132" cy="138" r="52" fill="${SKY}" stroke="${BLUE}" stroke-width="2.6"/>`;
  s += t(70, 52, 'B', { size: 16, w: 800, c: TEAL }) + t(132, 78, 'A', { size: 15, w: 800, c: BLUE });
  s += t(132, 130, 'Ana', { size: 14, w: 800 }) + t(132, 156, 'Ben', { size: 14, w: 800 }) + t(212, 150, 'Carla', { size: 14, w: 800 }) + t(160, 228, 'Dan', { size: 14, w: 800 });
  s += pill(160, 286, 'A ⊆ B', BLUE, { w: 90, size: 14 });
  // right
  s += `<circle cx="450" cy="150" r="108" fill="${TW}" stroke="${TEAL}" stroke-width="2.6"/><ellipse cx="548" cy="120" rx="66" ry="44" fill="${OW}" fill-opacity="0.85" stroke="${ORANGE}" stroke-width="2.6"/>`;
  s += t(360, 52, 'B', { size: 16, w: 800, c: TEAL }) + t(574, 66, 'C', { size: 15, w: 800, c: ORANGE });
  s += t(512, 124, 'Ana', { size: 14, w: 800 }) + t(582, 124, 'Eve', { size: 14, w: 800, c: RED }) + t(420, 150, 'Ben', { size: 14, w: 800 }) + t(440, 200, 'Carla', { size: 14, w: 800 }) + t(500, 222, 'Dan', { size: 14, w: 800 });
  s += t(582, 182, 'Eve is not in B', { size: 12, w: 800, c: RED, halo: true });
  s += pill(480, 286, 'C ⊄ B (C is not a subset of B)', ORANGE, { w: 250 });
  return r1(s + '</svg>');
}

/** Part 2 "Set operations in real life": two club sign-up sheets on a bulletin board, then the same names on a Venn diagram. */
export function clubsPic() {
  const VW = 660, VH = 470;
  let s = svgOpen(VW, VH, 'Top, a cork bulletin board with two sign-up sheets pinned on it. The Coding Club sheet lists Ana, Ben, Carla, and Dan. The Chess Club sheet lists Carla, Dan, and Eve. Bottom, the same names on a Venn diagram. Ana and Ben are only in the Coding Club. Carla and Dan are in both clubs, so they sit in the middle where the circles overlap. Eve is only in the Chess Club.') + frame(VW, VH);
  s += `<rect x="40" y="20" width="580" height="200" rx="8" fill="#a8743f" stroke="${INK}" stroke-width="1.6"/><rect x="52" y="32" width="556" height="176" rx="4" fill="#d6a86c"/>`;
  for (let i = 0; i < 60; i++) s += `<circle cx="${60 + (i * 97) % 540}" cy="${40 + (i * 53) % 160}" r="1.6" fill="#b98a52"/>`;
  const sheet = (x, ttl, c, ns, rot) => { let r = `<g transform="rotate(${rot} ${x + 100} 120)"><rect x="${x}" y="44" width="200" height="154" rx="3" fill="${W}" stroke="${INK}" stroke-width="1.4"/><rect x="${x}" y="44" width="200" height="30" rx="3" fill="${c}"/>` + t(x + 100, 64, ttl, { size: 14, w: 800, c: W });
    ns.forEach((n, i) => { r += tl(x + 22, 96 + i * 26, (i + 1) + '.', { size: 12.5, c: SOFT }) + tl(x + 44, 96 + i * 26, n, { size: 14, w: 700, c: '#23396b' }) + `<line x1="${x + 18}" y1="${102 + i * 26}" x2="${x + 182}" y2="${102 + i * 26}" stroke="#c9d6e6" stroke-width="1"/>`; });
    return r + `<circle cx="${x + 100}" cy="48" r="6" fill="${RED}" stroke="${INK}" stroke-width="1.2"/></g>`; };
  s += sheet(100, 'Coding Club', BLUE, ['Ana', 'Ben', 'Carla', 'Dan'], -2) + sheet(360, 'Chess Club', ORANGE, ['Carla', 'Dan', 'Eve'], 2);
  s += venn(330, 340, 'cv', { R: 92, d: 110, an: 'Coding', bn: 'Chess', vals: { l: ['Ana', 'Ben'], m: ['Carla', 'Dan'], r: ['Eve'] } });
  s += t(330, 454, 'In both clubs', { size: 12.5, w: 800, c: SOFT }) + `<line x1="330" y1="440" x2="330" y2="390" stroke="${SOFT}" stroke-width="1.5"/>`;
  return r1(s + '</svg>');
}

const A0 = { l: ['1', '2', '3'], m: ['4', '5'], r: ['6', '7'] };
/** Part 2 exam traps (and Peeks). n = 1 (A − B vs B − A), 2 (union keeps shared values once), 3 (equal sets give { }), 4 (symmetric difference). */
export function vennTrap(n) {
  const VW = 600, VH = 250, id = 'vt' + n;
  let s;
  if (n === 1) {
    s = svgOpen(VW, VH, 'Two Venn diagrams with A = {1, 2, 3, 4, 5} and B = {4, 5, 6, 7}. In the left one, only the outer part of A is shaded, so A − B = {1, 2, 3}. In the right one, only the outer part of B is shaded, so B − A = {6, 7}.') + frame(VW, VH);
    s += venn(150, 116, id + 'a', { R: 62, d: 76, on: 'l', vals: A0, size: 13 }) + venn(450, 116, id + 'b', { R: 62, d: 76, on: 'r', vals: A0, size: 13 });
    s += t(150, 216, 'A − B = { 1, 2, 3 }', { size: 15, w: 800, mono: true }) + t(450, 216, 'B − A = { 6, 7 }', { size: 15, w: 800, mono: true });
  } else if (n === 2) {
    s = svgOpen(VW, VH, 'A Venn diagram of A = {1, 2} and B = {2, 3}, fully shaded. 2 is in both sets, so it sits once in the middle. The union is {1, 2, 3}.') + frame(VW, VH);
    s += venn(190, 122, id, { R: 66, d: 84, on: 'lmr', vals: { l: ['1'], m: ['2'], r: ['3'] }, size: 16 });
    s += t(440, 104, '{ 1, 2 } ∪ { 2, 3 }', { size: 15, w: 800, mono: true }) + t(440, 136, '= { 1, 2, 3 }', { size: 17, w: 800, mono: true, c: TEAL });
    s += t(440, 174, '2 is written once', { size: 13, w: 800, c: SOFT });
  } else if (n === 3) {
    s = svgOpen(VW, VH, 'A = {15, 25, 35, 45} and B = {45, 35, 25, 15} have the same values, so their two circles sit exactly on top of each other. There is no outer part of A, so A − B is the empty set, written { } or ∅.') + frame(VW, VH);
    s += `<circle cx="190" cy="122" r="80" fill="${W}" stroke="${BLUE}" stroke-width="2.6"/><circle cx="190" cy="122" r="80" fill="none" stroke="${ORANGE}" stroke-width="2.6" stroke-dasharray="10 8"/>`;
    s += t(190, 30, 'A and B (the same circle)', { size: 13.5, w: 800, c: SOFT });
    ['15', '25', '35', '45'].forEach((v, i) => { s += t(160 + (i % 2) * 60, 112 + Math.floor(i / 2) * 32, v, { size: 15, w: 800 }); });
    s += t(440, 112, 'A − B = { }', { size: 18, w: 800, mono: true, c: TEAL }) + t(440, 144, 'also written ∅', { size: 13, w: 800, c: SOFT });
  } else {
    s = svgOpen(VW, VH, 'A Venn diagram of A = {1, 2, 3, 4, 5} and B = {4, 5, 6, 7}. Both outer parts are shaded, and the middle, with 4 and 5, is not. So A △ B = {1, 2, 3, 6, 7}.') + frame(VW, VH);
    s += venn(180, 122, id, { R: 70, d: 86, on: 'lr', vals: A0, size: 14 });
    s += t(440, 110, 'A △ B', { size: 16, w: 800, mono: true }) + t(440, 140, '= { 1, 2, 3, 6, 7 }', { size: 15, w: 800, mono: true, c: TEAL });
    s += t(440, 176, 'The middle (4 and 5) is left out', { size: 12.5, w: 800, c: SOFT });
  }
  return r1(s.replace('<defs></defs>', '<defs></defs>') + '</svg>');
}

// shared top paper for the job posting and the Set interface
function posting(x, y, w, h, title, lines, foot, c, mono, cols = 2) {
  let r = `<rect x="${x + 4}" y="${y + 5}" width="${w}" height="${h}" rx="3" fill="#000" opacity="0.07"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${W}" stroke="${INK}" stroke-width="1.5"/><rect x="${x}" y="${y}" width="${w}" height="36" rx="3" fill="${c}"/>` + t(x + w / 2, y + 24, title, { size: 15.5, w: 800, c: W });
  r += `<circle cx="${x + w / 2}" cy="${y - 2}" r="6" fill="${RED}" stroke="${INK}" stroke-width="1.2"/>`;
  lines.forEach((l, i) => { const cx = x + 26 + (i % cols) * (w / 2 - 6), cy = y + 64 + Math.floor(i / cols) * 28; r += `<rect x="${cx - 6}" y="${cy - 10}" width="12" height="12" rx="2" fill="none" stroke="${c}" stroke-width="1.6"/>` + tl(cx + 14, cy, l, { size: 14, w: 700, mono }); });
  return r + t(x + w / 2, y + h - 14, foot, { size: 12.5, w: 800, c: SOFT });
}
const arrowDown = (x1, y1, x2, y2, id, lab) => `<path d="M${x1} ${y1} Q${x1} ${(y1 + y2) / 2} ${x2} ${y2}" fill="none" stroke="${SOFT}" stroke-width="2" marker-end="url(#${id})"/>` + (lab ? t((x1 + x2) / 2 + (x2 < x1 ? -6 : x2 > x1 ? 6 : 0), (y1 + y2) / 2 + 4, lab, { size: 12, w: 800, c: SOFT, halo: true, a: x2 < x1 ? 'end' : x2 > x1 ? 'start' : 'middle' }) : '');

/** Part 3 interface, real life: a job posting lists what a cashier must do; three cashiers do it, each in their own way. */
export function cashierJob() {
  const VW = 680, VH = 552;
  let s = svgOpen(VW, VH, 'At the top, a job posting titled Cashier wanted lists three tasks, take orders, receive payment, and give change. It does not say who does them or how. Below, three cashiers were hired, Rosa, Dan, and Carla. Each can do all three tasks, but each receives payment in a different way. Rosa uses a cash box, Dan uses a cash register, and Carla uses a phone with a QR code.', marker('cjA', SOFT, 13)) + frame(VW, VH);
  s += posting(220, 22, 240, 160, 'Cashier wanted', ['Take orders', 'Receive payment', 'Give change'], 'Only what to do, not how', ORANGE, false, 1);
  const xs = [118, 340, 562];
  xs.forEach((x) => { s += arrowDown(340, 186, x, 222, 'cjA', ''); });
  const tool = [
    (x, y) => `<rect x="${x - 34}" y="${y}" width="68" height="34" rx="4" fill="#3f6fa8" stroke="${INK}" stroke-width="1.5"/><rect x="${x - 34}" y="${y}" width="68" height="10" rx="3" fill="#2f5a8c" stroke="${INK}" stroke-width="1.2"/><rect x="${x - 8}" y="${y + 16}" width="16" height="8" rx="2" fill="${GOLD}" stroke="${INK}" stroke-width="1"/>`,
    (x, y) => `<path d="M${x - 40} ${y + 36} L${x - 34} ${y + 8} H${x + 34} L${x + 40} ${y + 36} Z" fill="#c3c9c7" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/><rect x="${x - 24}" y="${y - 12}" width="48" height="22" rx="3" fill="#38464a" stroke="${INK}" stroke-width="1.4"/><rect x="${x - 19}" y="${y - 8}" width="38" height="12" rx="2" fill="#9fe0c9"/>` + [0, 1, 2].map((i) => `<rect x="${x - 26 + i * 18}" y="${y + 16}" width="14" height="8" rx="2" fill="${W}" stroke="${INK}" stroke-width="1"/>`).join(''),
    (x, y) => `<rect x="${x - 18}" y="${y - 10}" width="36" height="58" rx="6" fill="#2a3336" stroke="${INK}" stroke-width="1.5"/><rect x="${x - 14}" y="${y - 4}" width="28" height="46" rx="3" fill="${W}"/>` + [[0, 0], [12, 0], [0, 12], [6, 24], [12, 24], [18, 12]].map(([dx, dy]) => `<rect x="${x - 11 + dx}" y="${y + 3 + dy}" width="7" height="7" fill="${INK}"/>`).join(''),
  ];
  const how = ['with a cash box', 'with a cash register', 'with a QR code'];
  ['Rosa', 'Dan', 'Carla'].forEach((n, i) => { const x = xs[i], y0 = 226, w = 196;
    s += `<rect x="${x - w / 2}" y="${y0}" width="${w}" height="306" rx="12" fill="${W}" stroke="${LINE}" stroke-width="1.5"/>`;
    s += bust(x, y0 + 62, n, 0.82) + t(x, y0 + 140, n, { size: 16, w: 800 });
    s += [0, 1, 2].map((k) => check(x - 22 + k * 22, y0 + 160)).join('');
    s += t(x, y0 + 184, 'Does all 3 tasks', { size: 12.5, w: 800, c: GREEN });
    s += tool[i](x, y0 + 210);
    s += t(x, y0 + 274, 'Receives payment', { size: 13, w: 800, c: ORANGE }) + t(x, y0 + 292, how[i], { size: 13, w: 800, c: ORANGE }); });
  return r1(s + '</svg>');
}

/** Part 3 interface in Java: the Set interface has only method names; each class has the same methods with code inside, built in its own way. */
export function setImplPic() {
  const VW = 680, VH = 452;
  let s = svgOpen(VW, VH, 'At the top, the Set interface lists four method names, add, remove, contains, and size, and each one has an empty space because there is no code. Arrows labeled implements go down to three classes, HashSet, LinkedHashSet, and TreeSet. Each class has the same four methods, and each method has lines of code inside. HashSet is built with a hash table, LinkedHashSet with a hash table and a linked list, and TreeSet with a tree.', marker('siB', SOFT, 13)) + frame(VW, VH);
  const ms = ['add(x)', 'remove(x)', 'contains(x)', 'size()'];
  // interface card
  const ix = 190, iy = 20, iw = 300, ih = 178;
  s += `<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" rx="12" fill="${W}" stroke="${INK}" stroke-width="1.6"/><path d="M${ix} ${iy + 12} A12 12 0 0 1 ${ix + 12} ${iy} H${ix + iw - 12} A12 12 0 0 1 ${ix + iw} ${iy + 12} V${iy + 40} H${ix} Z" fill="${TW}"/><line x1="${ix}" y1="${iy + 40}" x2="${ix + iw}" y2="${iy + 40}" stroke="${INK}" stroke-width="1.3"/>`;
  s += tl(ix + 16, iy + 27, 'Set', { size: 16, w: 800, c: TEAL, mono: true }) + t(ix + iw - 16, iy + 26, 'an interface', { size: 13, w: 800, c: TEAL, a: 'end' });
  ms.forEach((m, i) => { const y = iy + 66 + i * 28; s += tl(ix + 18, y, m, { size: 13.5, w: 700, mono: true }) + `<rect x="${ix + 140}" y="${y - 14}" width="${iw - 158}" height="20" rx="4" fill="none" stroke="#c3c9c7" stroke-width="1.3" stroke-dasharray="5 4"/>` + t(ix + 140 + (iw - 158) / 2, y + 0.5, 'no code', { size: 11, w: 700, c: '#97a09e' }); });
  const xs = [118, 340, 562];
  xs.forEach((x) => { s += `<path d="M340 ${iy + ih + 2} Q340 236 ${x} 250" fill="none" stroke="${SOFT}" stroke-width="2" marker-end="url(#siB)"/>`; });
  s += t(340, 232, 'implements', { size: 13, w: 800, c: SOFT, halo: true });
  const cls = [['HashSet', 'a hash table'], ['LinkedHashSet', 'a hash table and a list'], ['TreeSet', 'a tree']];
  cls.forEach(([n, b], i) => { const x = xs[i], x0 = x - 102, y0 = 256, w = 204, h = 176;
    s += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="12" fill="${W}" stroke="${INK}" stroke-width="1.6"/><path d="M${x0} ${y0 + 12} A12 12 0 0 1 ${x0 + 12} ${y0} H${x0 + w - 12} A12 12 0 0 1 ${x0 + w} ${y0 + 12} V${y0 + 36} H${x0} Z" fill="#e3ebf4"/><line x1="${x0}" y1="${y0 + 36}" x2="${x0 + w}" y2="${y0 + 36}" stroke="${INK}" stroke-width="1.3"/>`;
    s += t(x, y0 + 24, n, { size: 14.5, w: 800, c: BLUE, mono: true });
    s += tl(x0 + 108, y0 + 49, 'with code', { size: 10.5, w: 800, c: SOFT });
    ms.forEach((m, k) => { const y = y0 + 64 + k * 22; s += tl(x0 + 12, y, m, { size: 12, w: 700, mono: true }) + `<rect x="${x0 + 108}" y="${y - 9}" width="${[60, 74, 52][(k + i) % 3]}" height="4" rx="2" fill="#9aa8b3"/><rect x="${x0 + 108}" y="${y - 2}" width="${[44, 30, 62][(k + i) % 3]}" height="4" rx="2" fill="#c3ccd3"/>`; });
    s += `<line x1="${x0 + 12}" y1="${y0 + 146}" x2="${x0 + w - 12}" y2="${y0 + 146}" stroke="${LINE}" stroke-width="1.2"/>` + t(x, y0 + 165, 'Built with ' + b, { size: 12, w: 800, c: ORANGE }); });
  return r1(s + '</svg>');
}

/** Part 3 order note: the same code runs with each class; each prints the values in its own order. */
export function setOrderPic() {
  const VW = 680, VH = 420;
  let s = svgOpen(VW, VH, 'At the top, the same code runs three times, once with each class. It adds Carla, then Ben, then Ana, and then prints every name with a for-each loop. The HashSet prints Carla, Ana, Ben, which is no fixed order. The LinkedHashSet prints Carla, Ben, Ana, which is the order they were added. The TreeSet prints Ana, Ben, Carla, which is sorted from A to Z.', marker('soA', SOFT, 13)) + frame(VW, VH);
  // code card
  const cx = 150, cy = 20, cw = 380, ch = 136;
  s += `<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="10" fill="#1f2a2d" stroke="${INK}" stroke-width="1.6"/>` + tl(cx + 18, cy + 26, 'The same code, run once with each class', { size: 12, w: 800, c: '#9fb3b0' });
  ['group.add("Carla");', 'group.add("Ben");', 'group.add("Ana");', 'for (String name : group)', '  System.out.println(name);'].forEach((l, i) => { const ind = l.length - l.trimStart().length; s += tl(cx + 18 + ind * 7.8, cy + 50 + i * 18, l.trimStart(), { size: 13, w: 700, mono: true, c: '#f6f1e3' }); });
  const xs = [118, 340, 562];
  xs.forEach((x) => { s += `<path d="M340 ${cy + ch + 2} Q340 186 ${x} 198" fill="none" stroke="${SOFT}" stroke-width="2" marker-end="url(#soA)"/>`; });
  const out = [['HashSet', ['Carla', 'Ana', 'Ben'], 'No fixed order'], ['LinkedHashSet', ['Carla', 'Ben', 'Ana'], 'The order they were added'], ['TreeSet', ['Ana', 'Ben', 'Carla'], 'Sorted from A to Z']];
  out.forEach(([n, ns, how], i) => { const x = xs[i], x0 = x - 102, y0 = 204, w = 204, h = 150;
    s += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="10" fill="${W}" stroke="${INK}" stroke-width="1.6"/><path d="M${x0} ${y0 + 10} A10 10 0 0 1 ${x0 + 10} ${y0} H${x0 + w - 10} A10 10 0 0 1 ${x0 + w} ${y0 + 10} V${y0 + 34} H${x0} Z" fill="#e3ebf4"/><line x1="${x0}" y1="${y0 + 34}" x2="${x0 + w}" y2="${y0 + 34}" stroke="${INK}" stroke-width="1.3"/>`;
    s += t(x, y0 + 23, n, { size: 14, w: 800, c: BLUE, mono: true });
    s += tl(x0 + 16, y0 + 54, 'Output', { size: 11, w: 800, c: SOFT });
    ns.forEach((m, k) => { s += tl(x0 + 16, y0 + 80 + k * 22, m, { size: 15, w: 700, mono: true }); });
    s += t(x, y0 + h + 30, how, { size: 14, w: 800, c: ORANGE }); });
  return r1(s + '</svg>');
}

/** Part 3: what addAll, retainAll, and removeAll do to x. y is shown once; each row starts from x = {1, 2, 3}. */
export function methodsPic() {
  const VW = 680, VH = 470;
  let s = svgOpen(VW, VH, 'At the top, y holds 2, 3, and 4, and it is the same in every row. Each row starts with x holding 1, 2, and 3. Row 1, x.addAll(y) is the union. After it, x holds 1, 2, 3, and 4, because 4 was added. Row 2, x.retainAll(y) is the intersection. After it, x holds 2 and 3, because 1 was taken out. Row 3, x.removeAll(y) is the difference. After it, x holds only 1, because 2 and 3 were taken out.', marker('mpA', SOFT, 13)) + frame(VW, VH);
  const tok = (x, y, v, kind) => kind === 'gone'
    ? `<circle cx="${x}" cy="${y}" r="16" fill="none" stroke="#b9c0be" stroke-width="1.5" stroke-dasharray="4 3"/>` + t(x, y + 5, v, { size: 15, w: 700, mono: true, c: '#b9c0be' })
    : `<circle cx="${x}" cy="${y}" r="16" fill="${kind === 'new' ? '#d8eed6' : W}" stroke="${kind === 'new' ? GREEN : INK}" stroke-width="1.6"/>` + t(x, y + 5, v, { size: 15, w: 800, mono: true, c: kind === 'new' ? GREEN : INK });
  const box = (x0, y, name, c, wash, items) => { const w = 186, h = 58; let r = `<rect x="${x0}" y="${y - h / 2}" width="${w}" height="${h}" rx="12" fill="${wash}" stroke="${c}" stroke-width="2"/>` + `<rect x="${x0 + 10}" y="${y - h / 2 - 11}" width="26" height="20" rx="6" fill="${c}"/>` + t(x0 + 23, y - h / 2 + 4, name, { size: 13, w: 800, c: W, mono: true });
    const n = Math.max(items.length, 3), st = x0 + (w - n * 38) / 2 + 19; items.forEach(([v, k], i) => { r += tok(st + i * 38, y + 2, v, k); }); return r; };
  // y once, at the top
  s += box(247, 48, 'y', ORANGE, '#fdf0e8', [['2'], ['3'], ['4']]) + tl(450, 54, 'y never changes', { size: 13, w: 800, c: SOFT });
  // column heads
  s += `<line x1="24" y1="104" x2="${VW - 24}" y2="104" stroke="${LINE}" stroke-width="1.5"/>`;
  s += t(133, 128, 'x before', { size: 13, w: 800, c: SOFT }) + t(340, 128, 'Method call', { size: 13, w: 800, c: SOFT }) + t(547, 128, 'x after', { size: 13, w: 800, c: SOFT });
  const rows = [['x.addAll(y)', 'union', [['1'], ['2'], ['3'], ['4', 'new']]], ['x.retainAll(y)', 'intersection', [['1', 'gone'], ['2'], ['3']]], ['x.removeAll(y)', 'difference', [['1'], ['2', 'gone'], ['3', 'gone']]]];
  rows.forEach(([call, op, after], i) => { const y = 178 + i * 92;
    if (i) s += `<line x1="24" y1="${y - 46}" x2="${VW - 24}" y2="${y - 46}" stroke="#eceae4" stroke-width="1.2"/>`;
    s += box(40, y, 'x', BLUE, '#eef4fa', [['1'], ['2'], ['3']]);
    s += `<line x1="236" y1="${y}" x2="442" y2="${y}" stroke="${SOFT}" stroke-width="2" marker-end="url(#mpA)"/>`;
    s += `<rect x="258" y="${y - 18}" width="164" height="36" rx="8" fill="#1f2a2d"/>` + t(340, y + 6, call, { size: 14.5, w: 700, mono: true, c: '#f6f1e3' }) + t(340, y + 36, op, { size: 12.5, w: 800, c: SOFT });
    s += box(454, y, 'x', BLUE, '#eef4fa', after); });
  // legend
  s += `<line x1="24" y1="408" x2="${VW - 24}" y2="408" stroke="${LINE}" stroke-width="1.5"/>`;
  s += tok(206, 438, '4', 'new') + tl(230, 443, 'added to x', { size: 13, w: 800, c: GREEN }) + tok(400, 438, '1', 'gone') + tl(424, 443, 'taken out of x', { size: 13, w: 800, c: SOFT });
  return r1(s + '</svg>');
}

/** Part 3 trap: make a photocopy of A, and write on the copy, not on the original. */
export function photocopyPic() {
  const VW = 640, VH = 330;
  let s = svgOpen(VW, VH, 'Left, the original paper says A = {1, 2, 3, 4, 5}. It stays clean. Middle, a photocopier. Right, the photocopy, where 4 and 5 are crossed out with a red pen to work out A − B. In Java, new HashSet<>(a) makes the copy, so A itself does not change.', marker('pcA', SOFT, 13)) + frame(VW, VH);
  const paper = (x, y, ttl, marks) => { let r = `<rect x="${x}" y="${y}" width="150" height="170" rx="3" fill="${W}" stroke="${INK}" stroke-width="1.5"/><path d="M${x + 124} ${y} V${y + 26} H${x + 150}" fill="#eef1f0" stroke="${INK}" stroke-width="1.2"/>` + t(x + 75, y + 40, ttl, { size: 13, w: 800, c: SOFT });
    r += t(x + 75, y + 84, 'Set A', { size: 15, w: 800 });
    ['1', '2', '3', '4', '5'].forEach((v, i) => { const vx = x + 23 + i * 26, vy = y + 122; r += t(vx, vy, v, { size: 17, w: 800, mono: true }); if (marks && i >= 3) r += `<path d="M${vx - 10} ${vy + 4} L${vx + 10} ${vy - 16}" stroke="${RED}" stroke-width="2.8" stroke-linecap="round"/>`; });
    return r; };
  s += paper(28, 50, 'The original', false) + t(103, 250, 'Stays the same', { size: 13, w: 800, c: TEAL });
  // photocopier
  const mx = 236, my = 96;
  s += `<rect x="${mx}" y="${my}" width="168" height="40" rx="4" fill="#c9cfcd" stroke="${INK}" stroke-width="1.6"/><rect x="${mx + 6}" y="${my - 12}" width="156" height="14" rx="3" fill="#8f9997" stroke="${INK}" stroke-width="1.4"/>`;
  s += `<rect x="${mx + 108}" y="${my + 10}" width="46" height="20" rx="3" fill="#38464a"/><rect x="${mx + 112}" y="${my + 14}" width="22" height="12" rx="2" fill="#9fe0c9"/><circle cx="${mx + 145}" cy="${my + 20}" r="4" fill="#62b36f"/>`;
  s += `<rect x="${mx + 8}" y="${my + 40}" width="152" height="120" rx="4" fill="#e3e7e6" stroke="${INK}" stroke-width="1.6"/>` + [0, 1].map((k) => `<rect x="${mx + 20}" y="${my + 56 + k * 46}" width="128" height="34" rx="3" fill="#d2d8d6" stroke="${INK}" stroke-width="1.2"/><rect x="${mx + 70}" y="${my + 68 + k * 46}" width="28" height="6" rx="3" fill="${INK}"/>`).join('');
  s += `<path d="M${mx + 160} ${my + 46} H${mx + 186} L${mx + 192} ${my + 60} H${mx + 160}" fill="${W}" stroke="${INK}" stroke-width="1.3"/>`;
  s += t(mx + 84, my + 186, 'Photocopier', { size: 13, w: 800, c: SOFT });
  s += `<path d="M182 134 H226" stroke="${SOFT}" stroke-width="2" marker-end="url(#pcA)"/><path d="M414 134 H452" stroke="${SOFT}" stroke-width="2" marker-end="url(#pcA)"/>`;
  s += paper(462, 50, 'The copy', true);
  // pen
  s += `<g transform="rotate(35 590 200)"><rect x="584" y="150" width="12" height="64" rx="3" fill="${RED}" stroke="${INK}" stroke-width="1.3"/><path d="M584 214 L590 230 L596 214 Z" fill="#f3e3c6" stroke="${INK}" stroke-width="1.2"/></g>`;
  s += t(537, 250, 'Work on the copy', { size: 13, w: 800, c: RED });
  s += `<rect x="150" y="272" width="340" height="38" rx="10" fill="#1f2a2d"/>` + t(320, 296, 'new HashSet<>(a) makes the copy', { size: 14, w: 700, mono: true, c: '#f6f1e3' });
  return r1(s + '</svg>');
}

/** Part 1 ADT: three things you do at a sari-sari store, each matched to one set operation. */
export function storeOps() {
  const VW = 680, VH = 340;
  let s = svgOpen(VW, VH, 'Three cards. Card 1, asking. A customer asks at the store window, Do you have Coke? The owner says Yes. In a set, this is contains("Coke"), which gives true. Card 2, new stock arrives. A delivery man brings a crate of Coke. In a set, this is add("Coke"). Card 3, the last one is sold. A customer buys the last bottle, and its place on the shelf is empty. In a set, this is remove("Coke").') + frame(VW, VH);
  const bottle = (x, y, c) => `<path d="M${x - 5} ${y} V${y - 16} q0 -5 3 -8 V${y - 28} h4 V${y - 24} q3 3 3 8 V${y} Z" fill="${c}" stroke="${INK}" stroke-width="1"/>`;
  const win = (x, y, gap, owner) => { const w = 104, h = 120; let r = `<rect x="${x - 8}" y="${y - 8}" width="${w + 16}" height="${h + 26}" rx="3" fill="#d9b48a" stroke="${INK}" stroke-width="1.5"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#5b4632" stroke="${INK}" stroke-width="1.5"/>`;
    for (let k = 0; k < 2; k++) { const yy = y + 42 + k * 40; r += `<rect x="${x + 3}" y="${yy}" width="${w - 6}" height="4" fill="#c9a06f"/>`; for (let i = 0; i < 5; i++) { const bx = x + 14 + i * 19; if (gap && k === 0 && i === 4) r += `<path d="M${bx - 6} ${yy} V${yy - 28} h12 V${yy}" fill="none" stroke="#e9d6b8" stroke-width="1.4" stroke-dasharray="3 2"/>`; else r += bottle(bx, yy, k ? '#2f7d3f' : RED); } }
    if (owner) r += `<g clip-path="url(#sw${x})">${bust(x + w / 2, y + 62, 'Rosa', 0.7)}</g>`;
    for (let i = 1; i < 8; i++) r += `<line x1="${x + i * w / 8}" y1="${y}" x2="${x + i * w / 8}" y2="${y + h}" stroke="#9aa3a1" stroke-width="2.2"/>`;
    return `<clipPath id="sw${x}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>` + r + `<rect x="${x - 6}" y="${y + h}" width="${w + 12}" height="10" rx="2" fill="#a2713f" stroke="${INK}" stroke-width="1.3"/>`; };
  const bubble = (x, y, l1, l2) => { const w = 96, h = l2 ? 44 : 28; return `<rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="9" fill="${W}" stroke="${INK}" stroke-width="1.4"/><path d="M${x - 6} ${y + h} L${x} ${y + h + 10} L${x + 6} ${y + h}" fill="${W}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/><line x1="${x - 5}" y1="${y + h}" x2="${x + 5}" y2="${y + h}" stroke="${W}" stroke-width="2.4"/>` + t(x, y + 18, l1, { size: 12.5, w: 800 }) + (l2 ? t(x, y + 35, l2, { size: 12.5, w: 800 }) : ''); };
  const codeChip = (x, y, code, res) => `<rect x="${x}" y="${y}" width="184" height="${res ? 52 : 34}" rx="8" fill="#1f2a2d"/>` + t(x + 92, y + 22, code, { size: 14, w: 700, mono: true, c: '#f6f1e3' }) + (res ? t(x + 92, y + 42, 'gives true', { size: 12, w: 800, c: '#9fe0c9' }) : '');
  const cards = [['Asking', TEAL], ['New stock arrives', TEAL], ['The last one is sold', TEAL]];
  cards.forEach(([ttl, c], i) => { const x0 = 16 + i * 220, w = 208; s += card(x0, 18, w, 306, ttl, c);
    const wx = x0 + 18, wy = 78;
    if (i === 0) { s += win(wx, wy, false, true) + bust(x0 + 166, 168, 'Ana', 0.72) + bubble(x0 + 160, 54, 'Do you have', 'Coke?') + `<path d="M${wx + 46} ${wy + 146} L${wx + 52} ${wy + 138} L${wx + 58} ${wy + 146}" fill="${W}" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/><rect x="${wx + 12}" y="${wy + 146}" width="84" height="24" rx="8" fill="${W}" stroke="${INK}" stroke-width="1.3"/><line x1="${wx + 47}" y1="${wy + 146}" x2="${wx + 57}" y2="${wy + 146}" stroke="${W}" stroke-width="2.4"/>` + t(wx + 54, wy + 163, 'Yes, we do.', { size: 12.5, w: 800, c: TEAL }); s += codeChip(x0 + 12, 250, 'contains("Coke")', true); }
    if (i === 1) { s += win(wx, wy, false, false) + bust(x0 + 164, 150, 'Dan', 0.72);
      s += `<rect x="${x0 + 132}" y="198" width="66" height="40" rx="3" fill="#c0392b" stroke="${INK}" stroke-width="1.4"/>` + [0, 1, 2, 3].map((k) => `<path d="M${x0 + 142 + k * 15} 198 v-12 h4 v12" fill="${RED}" stroke="${INK}" stroke-width="1"/>`).join('') + `<rect x="${x0 + 142}" y="210" width="46" height="9" rx="3" fill="#2a2a2a" opacity="0.35"/>` + hand(x0 + 132, 220, PPL.Dan.skin) + hand(x0 + 198, 220, PPL.Dan.skin);
      s += codeChip(x0 + 12, 250, 'add("Coke")', false); }
    if (i === 2) { s += win(wx, wy, true, false) + bust(x0 + 166, 168, 'Ben', 0.72) + `<g transform="rotate(-12 ${x0 + 140} 210)">${bottle(x0 + 140, 222, RED)}</g>` + hand(x0 + 140, 218, PPL.Ben.skin);
      s += codeChip(x0 + 12, 250, 'remove("Coke")', false); }
  });
  return r1(s + '</svg>');
}

/** Part 1 ADT: the same code asks two sets; their operations are the same, but one stores its values in an array and the other in a tree (hidden). */
export function setInsides() {
  const VW = 680, VH = 486;
  let s = svgOpen(VW, VH, 'At the top, a laptop shows your code, group.contains("Ana"). Arrows go down to two sets. Both sets have the same operations at the top, add, remove, contains, and size, and both answer true. Inside the first set, hidden from your code, the values Ana, Ben, and Carla are stored in an array. Inside the second set, they are stored in a tree, with Ben at the top, Ana on the left, and Carla on the right. The operations are the same. How the values are stored is different.', marker('siA', SOFT, 13)) + frame(VW, VH);
  // laptop
  const lx = 230, ly = 18, lw = 220, lh = 92;
  s += `<rect x="${lx}" y="${ly}" width="${lw}" height="${lh}" rx="8" fill="#2a3336" stroke="${INK}" stroke-width="1.6"/><rect x="${lx + 8}" y="${ly + 8}" width="${lw - 16}" height="${lh - 16}" rx="3" fill="#1f2a2d"/>`;
  s += `<path d="M${lx - 18} ${ly + lh} H${lx + lw + 18} L${lx + lw + 6} ${ly + lh + 12} H${lx - 6} Z" fill="#c3c9c7" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>`;
  s += tl(lx + 22, ly + 34, 'Your code', { size: 12, w: 800, c: '#9fb3b0' }) + tl(lx + 22, ly + 60, 'group.contains("Ana")', { size: 14, w: 700, mono: true, c: '#f6f1e3' });
  s += `<path d="M${lx + 40} ${ly + lh + 14} Q${lx - 20} 150 170 168" fill="none" stroke="${SOFT}" stroke-width="2.2" marker-end="url(#siA)"/><path d="M${lx + lw - 40} ${ly + lh + 14} Q${lx + lw + 20} 150 510 168" fill="none" stroke="${SOFT}" stroke-width="2.2" marker-end="url(#siA)"/>`;
  const setBox = (x, inside) => { const w = 290, y = 176, h = 236; let r = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${W}" stroke="${INK}" stroke-width="1.6"/>`;
    r += `<path d="M${x} ${y + 14} A14 14 0 0 1 ${x + 14} ${y} H${x + w - 14} A14 14 0 0 1 ${x + w} ${y + 14} V${y + 66} H${x} Z" fill="${TW}"/><line x1="${x}" y1="${y + 66}" x2="${x + w}" y2="${y + 66}" stroke="${INK}" stroke-width="1.4"/>`;
    r += tl(x + 16, y + 24, 'Set', { size: 14, w: 800, c: TEAL });
    ['add', 'remove', 'contains', 'size'].forEach((m, i) => { const cw = [42, 64, 78, 44][i], cx = x + 16 + [0, 50, 122, 208][i]; r += `<rect x="${cx}" y="${y + 34}" width="${cw}" height="24" rx="6" fill="${W}" stroke="${TEAL}" stroke-width="1.5"/>` + t(cx + cw / 2, y + 51, m, { size: 12.5, w: 800, c: TEAL, mono: true }); });
    r += `<rect x="${x + 12}" y="${y + 78}" width="${w - 24}" height="${h - 90}" rx="8" fill="#fbf3ee" stroke="${ORANGE}" stroke-width="1.6" stroke-dasharray="7 5"/>` + tl(x + 24, y + 98, 'Hidden inside', { size: 12, w: 800, c: ORANGE });
    return r + inside(x, y) + `<rect x="${x + w - 70}" y="${y - 30}" width="60" height="26" rx="8" fill="${W}" stroke="${INK}" stroke-width="1.3"/>` + t(x + w - 40, y - 12, 'true', { size: 13, w: 800, c: GREEN, mono: true }); };
  const arr = (x, y) => { let r = tl(x + 24, y + 214, 'stored in an array', { size: 13, w: 800, c: SOFT }); ['Ana', 'Ben', 'Carla'].forEach((n, i) => { const bx = x + 46 + i * 68; r += `<rect x="${bx}" y="${y + 124}" width="64" height="40" fill="${W}" stroke="${INK}" stroke-width="1.5"/>` + t(bx + 32, y + 149, n, { size: 14, w: 800 }); }); return r; };
  const tree = (x, y) => { const N = (cx, cy, n) => `<circle cx="${cx}" cy="${cy}" r="21" fill="${W}" stroke="${INK}" stroke-width="1.5"/>` + t(cx, cy + 5, n, { size: n.length > 3 ? 11.5 : 13, w: 800 });
    const rx = x + 145, ry = y + 118; return `<line x1="${rx}" y1="${ry}" x2="${rx - 56}" y2="${ry + 50}" stroke="${INK}" stroke-width="1.6"/><line x1="${rx}" y1="${ry}" x2="${rx + 56}" y2="${ry + 50}" stroke="${INK}" stroke-width="1.6"/>` + N(rx, ry, 'Ben') + N(rx - 56, ry + 50, 'Ana') + N(rx + 56, ry + 50, 'Carla') + tl(x + 24, y + 214, 'stored in a tree', { size: 13, w: 800, c: SOFT }); };
  s += setBox(36, arr) + setBox(354, tree);
  s += pill(181, 450, 'The operations are the same', TEAL, { w: 250 }) + pill(499, 450, 'How the values are stored is different', ORANGE, { w: 300 });
  return r1(s + '</svg>');
}
