// Hashing lesson pictures (chat 69). Same clean, realistic style as sets-pics.js and maps-pics.js
// (flat colors, 1.6 ink outlines, no gradients). Self-contained (no imports) so it renders in the cloud
// with node + rsvg-convert. Story: the registrar's pigeonhole cabinet (10 slots, rule = last digit of the ID).
const TEAL = '#0e6b63', ORANGE = '#e8662e', INK = '#1b2a2e', SOFT = '#55605f', RED = '#b23a33';
const SKY = '#cfe3f3', BUT = '#f8dc95', TW = '#d7ece9', OW = '#fbdccc', W = '#ffffff', PAPER = '#fbf9f4', LINE = '#dfe3e1';
const OD = '#b4461a', TD = '#0b544e', WOOD = '#c48a52';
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
const n = (x) => x.toLocaleString('en-US');

/* an enrollment form: white sheet, teal header strip, text lines, the ID (last digit can be marked) */
function form(x, y, w, h, id = '', q = {}) {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${q.fill || W}" stroke="${INK}" stroke-width="1.3"/>`;
  s += `<rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${Math.max(6, h * 0.14)}" fill="${q.head || TEAL}"/>`;
  const ly0 = y + h * 0.28, gap = Math.max(6, h * 0.1), lines = q.lines ?? 3;
  for (let i = 0; i < lines; i++) s += `<line x1="${x + 6}" y1="${ly0 + i * gap}" x2="${x + w - 6 - (i % 2) * w * 0.25}" y2="${ly0 + i * gap}" stroke="#b9c3c1" stroke-width="1.2"/>`;
  if (id) {
    const size = q.size || 13, y2 = y + h - (q.pad ?? 9);
    if (q.mark) {
      const head = id.slice(0, -1), last = id.slice(-1), cw = size * 0.6, x0 = x + w / 2 - (id.length * cw) / 2;
      s += `<text x="${x0}" y="${y2}" ${M} font-size="${size}" font-weight="700" fill="#23396b">${esc(head)}<tspan fill="${OD}" font-weight="800">${esc(last)}</tspan></text>`;
    } else s += t(x + w / 2, y2, id, { size, w: 700, mono: true, c: '#23396b' });
  }
  return s;
}
/* wooden pigeonhole cabinet: cols x rows slots numbered 0..; each slot = opening + brass number plate */
function cabinet(X, Y, SW, SH, cols, rows, hot, fill) {
  let s = `<rect x="${X - 12}" y="${Y - 12}" width="${SW * cols + 24}" height="${SH * rows + 16}" rx="6" fill="${WOOD}" stroke="${INK}" stroke-width="1.6"/>`;
  for (let i = 0; i < cols * rows; i++) {
    const x = X + (i % cols) * SW, y = Y + Math.floor(i / cols) * SH, h = hot.includes(i), oh = SH - 26;
    s += `<rect x="${x + 4}" y="${y}" width="${SW - 8}" height="${oh}" rx="2" fill="#5e3d22" stroke="${INK}" stroke-width="1.2"/>`;
    if (fill) s += fill(i, x + 4, y, SW - 8, oh - 8);
    s += `<rect x="${x + 4}" y="${y + oh - 8}" width="${SW - 8}" height="8" fill="#7a5030" stroke="${INK}" stroke-width="0.8"/>`;
    s += `<rect x="${x + SW / 2 - 15}" y="${y + oh + 3}" width="30" height="17" rx="3" fill="${h ? ORANGE : '#f2d48a'}" stroke="${INK}" stroke-width="1.1"/>` + t(x + SW / 2, y + oh + 16, String(i), { size: 12.5, w: 800, c: h ? W : INK });
  }
  return s;
}
/* a form standing in a slot (top part shows above the front ledge) */
const inSlot = (x, y, w, h, id, dx = 0) => form(x + 6 + dx, y + 14, w - 12, h - 10, id, { size: 12.5, lines: 2, pad: 12 });

/** Part 1 story: the registrar's cabinet. Rule = last digit of the student ID, so 2025-0347 goes into slot 7. */
export function formCabinet() {
  const VW = 640, VH = 440;
  let s = svgOpen(VW, VH, "The registrar's office keeps enrollment forms in a wooden cabinet with 10 pigeonholes, numbered 0 to 9. A form with the student ID 2025-0347 arrives. The office's rule is to look at the last digit of the student ID, which is 7, and that digit is the slot number. So the form goes into slot 7. To find this form later, the office uses the same rule and checks only slot 7.", marker('fcA', ORANGE, 14) + marker('fcS', SOFT, 12)) + frame(VW, VH);
  s += cabinet(40, 40, 60, 132, 5, 2, [7], (i, x, y, w, h) => {
    if (i === 7) return inSlot(x, y, w, h, '0347');
    if (i === 1) return inSlot(x, y, w, h, '0251');
    if (i === 4) return inSlot(x, y, w, h, '0884');
    if (i === 8) return inSlot(x, y, w, h, '0118');
    return '';
  });
  s += tl(28, 342, 'The forms cabinet', { size: 14, w: 800, c: SOFT });
  s += form(440, 22, 120, 92, '2025-0347', { size: 14, mark: true, lines: 4, pad: 10 });
  s += arrowL(500, 120, 500, 138, 'fcS');
  s += card(384, 140, 232, 200, "The registrar's rule", TD);
  s += tl(400, 204, 'Look at the last digit', { size: 13.5, w: 800, c: SOFT }) + tl(400, 222, 'of the student ID.', { size: 13.5, w: 800, c: SOFT });
  s += `<text x="400" y="256" ${M} font-size="17" font-weight="700" fill="${INK}">2025-034<tspan fill="${OD}" font-weight="800">7</tspan></text>`;
  s += tl(400, 288, 'That digit is the slot number.', { size: 13.5, w: 800, c: SOFT });
  s += `<rect x="400" y="300" width="78" height="30" rx="7" fill="${ORANGE}" stroke="${INK}" stroke-width="1.2"/>` + t(439, 320, 'Slot 7', { size: 14.5, w: 800, c: W });
  s += `<path d="M396 332 C330 384 200 384 190 314" fill="none" stroke="${ORANGE}" stroke-width="2.6" marker-end="url(#fcA)"/>`;
  s += t(VW / 2, 404, 'To find this form later, use the same rule and check only slot 7.', { size: 14.5, w: 800, c: TD });
  return r1(s + '</svg>');
}

/** Part 4 story: 2025-0347 and 2025-0127 both end in 7, so both forms go into slot 7 (a collision). */
export function formCollision() {
  const VW = 640, VH = 440;
  let s = svgOpen(VW, VH, "Two forms arrive, with the student IDs 2025-0347 and 2025-0127. Both IDs end in 7, so the rule sends both forms to slot 7 of the cabinet. A close-up of slot 7 shows the two forms standing together. The office keeps both forms. To find one of them, it goes to slot 7 and reads the IDs on the forms there.") + frame(VW, VH);
  s += cabinet(36, 36, 56, 118, 5, 2, [7], (i, x, y, w, h) => {
    if (i === 7) return form(x + 4, y + 10, w - 14, h - 8, '', { lines: 2 }) + form(x + 10, y + 18, w - 14, h - 14, '', { lines: 2, head: ORANGE });
    if ([2, 5].includes(i)) return inSlot(x, y, w, h, '');
    return '';
  });
  [['2025-0347'], ['2025-0127']].forEach(([id], i) => { const y = 46 + i * 46;
    s += `<text x="350" y="${y}" ${M} font-size="18" font-weight="700" fill="#23396b">${id.slice(0, -1)}<tspan fill="${OD}" font-weight="800">7</tspan></text>`;
    s += tl(470, y, '→ slot 7', { size: 15, w: 800, c: OD }); });
  s += tl(350, 136, 'Both IDs end in 7.', { size: 14, w: 800, c: OD });
  const zx = 340, zy = 178, zw = 270, zh = 196;
  s += `<path d="M${36 + 2 * 56 + 46} 170 L${zx} ${zy + 40}" stroke="${SOFT}" stroke-width="1.4" stroke-dasharray="5 4"/>`;
  s += `<rect x="${zx}" y="${zy}" width="${zw}" height="${zh}" rx="10" fill="#5e3d22" stroke="${INK}" stroke-width="1.6"/>`;
  s += form(zx + 22, zy + 30, 106, 146, '2025-0347', { size: 12.5, lines: 5, pad: 26 }) + form(zx + 142, zy + 34, 106, 142, '2025-0127', { size: 12.5, lines: 5, pad: 26, head: ORANGE });
  s += `<rect x="${zx}" y="${zy + zh - 22}" width="${zw}" height="22" fill="#7a5030" stroke="${INK}" stroke-width="1"/>`;
  s += `<rect x="${zx + zw / 2 - 40}" y="${zy - 14}" width="80" height="26" rx="5" fill="${ORANGE}" stroke="${INK}" stroke-width="1.2"/>` + t(zx + zw / 2, zy + 5, 'Slot 7', { size: 13.5, w: 800, c: W });
  s += t(190, 316, 'The forms cabinet', { size: 14, w: 800, c: SOFT });
  s += t(VW / 2, 412, 'Two different IDs, one slot. Both forms are kept.', { size: 14.5, w: 800, c: TD });
  return r1(s + '</svg>');
}

/** Part 3: the two steps, key -> hash code -> slot number (CAT -> 66,486 -> 6, with m = 16). */
export function hashFlow() {
  const VW = 640, VH = 340;
  let s = svgOpen(VW, VH, 'The key CAT goes through two steps. Step 1, hashCode, uses the rule total = 31 times total plus code, and gives the hash code 66,486. Step 2 divides the hash code by 16 and keeps the remainder, which is 6. A row of 16 buckets, numbered 0 to 15, is shown, and bucket 6 is marked. put and get both go straight to bucket 6.', marker('hfA', SOFT, 13) + marker('hfO', ORANGE, 13)) + frame(VW, VH);
  const col = (x, top, label, val, fill, stroke) => `<rect x="${x - 70}" y="${top}" width="140" height="58" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="2"/>` + t(x, top - 10, label, { size: 13, w: 800, c: SOFT }) + t(x, top + 37, val, { size: 20, w: 800, mono: true });
  s += col(110, 46, 'Key', '"CAT"', TW, TEAL);
  s += col(530, 46, 'Hash code', '66,486', BUT, '#b8860b');
  s += arrowL(186, 75, 446, 75, 'hfA');
  s += `<rect x="208" y="52" width="216" height="46" rx="8" fill="${W}" stroke="${LINE}" stroke-width="1.4"/>` + t(316, 71, 'Step 1  hashCode()', { size: 13, w: 800, c: TD }) + t(316, 89, 'total = 31 × total + code', { size: 12, w: 700, mono: true, c: SOFT });
  s += `<path d="M470 108 L${46 + 6 * 34 + 20} 204" fill="none" stroke="${ORANGE}" stroke-width="2.4" marker-end="url(#hfO)"/>`;
  s += `<rect x="432" y="138" width="196" height="46" rx="8" fill="${W}" stroke="${LINE}" stroke-width="1.4"/>` + t(530, 157, 'Step 2  hash code mod 16', { size: 13, w: 800, c: OD }) + t(530, 175, 'the remainder after ÷ 16', { size: 12.5, w: 700, c: SOFT });
  for (let i = 0; i < 16; i++) { const x = 46 + i * 34, hot = i === 6;
    s += `<rect x="${x}" y="212" width="32" height="44" rx="5" fill="${hot ? ORANGE : W}" stroke="${INK}" stroke-width="${hot ? 2 : 1.4}"/>` + t(x + 16, 240, String(i), { size: 14, w: 800, c: hot ? W : INK }); }
  s += t(VW / 2, 282, 'A new HashMap has 16 buckets, numbered 0 to 15.', { size: 13.5, w: 700, c: SOFT });
  s += t(VW / 2, 314, 'put and get both go straight to bucket 6.', { size: 15, w: 800, c: OD });
  return r1(s + '</svg>');
}

/** Part 3 review: the string "DOG" as characters in order, with index and character code. */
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

/** Part 3: the running total for "CAT" (start 0; each row: 31 x total + code). */
export function hornerPic() {
  const VW = 560, VH = 380;
  let s = svgOpen(VW, VH, 'Building the hash code of CAT. Start with total = 0. For C, code 67, 31 times 0 plus 67 = 67. For A, code 65, 31 times 67 plus 65 = 2,142. For T, code 84, 31 times 2,142 plus 84 = 66,486. Each new total is carried down into the next row. No characters are left, so the hash code is 66,486.', marker('hpA', TEAL, 12)) + frame(VW, VH);
  s += `<rect x="40" y="20" width="200" height="30" rx="15" fill="${TW}"/>` + t(140, 40, 'total so far', { size: 13.5, w: 800, c: TD });
  s += `<rect x="260" y="20" width="260" height="30" rx="15" fill="${OW}"/>` + t(390, 40, "this character's code", { size: 13.5, w: 800, c: OD });
  s += t(330, 94, 'Start', { size: 15, w: 800, a: 'end' }) + `<rect x="350" y="70" width="160" height="38" rx="8" fill="${TW}" stroke="${TEAL}" stroke-width="2"/>` + t(430, 96, 'total = 0', { size: 16, w: 700, mono: true, c: TD });
  const rows = [['C', 67, 0, 67], ['A', 65, 67, 2142], ['T', 84, 2142, 66486]];
  rows.forEach(([c, k, b, a], i) => { const y = 136 + i * 70;
    s += `<path d="M390 ${y - 24} C390 ${y - 8} 250 ${y - 18} 220 ${y + 2}" fill="none" stroke="${TEAL}" stroke-width="1.8" marker-end="url(#hpA)"/>`;
    s += `<circle cx="64" cy="${y + 19}" r="22" fill="${OW}" stroke="${ORANGE}" stroke-width="2"/>` + t(64, y + 26, c, { size: 19, w: 700, mono: true });
    s += `<text x="104" y="${y + 26}" ${M} font-size="17" font-weight="700" fill="${INK}">31 × <tspan fill="${TD}">${n(b)}</tspan> + <tspan fill="${OD}">${k}</tspan></text>`;
    s += `<rect x="350" y="${y}" width="160" height="38" rx="8" fill="${TW}" stroke="${TEAL}" stroke-width="2"/>` + t(430, y + 26, '= ' + n(a), { size: 17, w: 700, mono: true, c: TD }); });
  s += t(VW / 2, 362, 'No characters are left, so the hash code is 66,486.', { size: 14.5, w: 800, c: OD });
  return r1(s + '</svg>');
}

/** Part 3 extra: 67868 & 15 bit by bit; only the last 4 bits stay (1100 = 12). */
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
  s += t(VW / 2, 270, '1100 = 8 + 4 = 12, the same as 67,868 mod 16.', { size: 15.5, w: 800, c: OD });
  return r1(s + '</svg>');
}

/** Part 3 exam traps (1 = capital vs small letters, 2 = start at 0, 3 = overflow). */
export function strTrapPic(k) {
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
    s = svgOpen(VW, VH, 'The first character of DOG. Wrong, 31 times 68 = 2,108, because the first code was multiplied. Right, the total starts at 0, so 31 times 0 plus 68 = 68.', '', 'trap-pic') + frame(VW, VH, W);
    s += box(24, 20, 220, 130, false) + t(134, 48, 'Wrong', { size: 15, w: 800, c: RED }) + t(134, 84, '31 × 68', { size: 19, w: 700, mono: true }) + t(134, 112, '= 2,108', { size: 19, w: 700, mono: true, c: RED }) + t(134, 138, 'The first code was multiplied.', { size: 12.5, w: 700, c: SOFT });
    s += box(276, 20, 220, 130, true) + t(386, 48, 'Right', { size: 15, w: 800, c: TD }) + t(386, 84, '31 × 0 + 68', { size: 19, w: 700, mono: true }) + t(386, 112, '= 68', { size: 19, w: 700, mono: true, c: TD }) + t(386, 138, 'The total starts at 0.', { size: 12.5, w: 700, c: SOFT });
  } else { VH = 230;
    s = svgOpen(VW, VH, 'A car odometer at 99999 plus 1 rolls over to 00000. In the same way, a Java int at 2,147,483,647, its largest value, plus 1 overflows to minus 2,147,483,648, its most negative value.', marker('mt3', ORANGE, 13), 'trap-pic') + frame(VW, VH, W);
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

/* a car seen from above, front facing down (plate at the bottom) */
function carTop(x, y, w, h, body, plate) {
  let s = `<rect x="${x - 4}" y="${y + h * 0.2}" width="6" height="${h * 0.16}" rx="2" fill="${INK}"/><rect x="${x + w - 2}" y="${y + h * 0.2}" width="6" height="${h * 0.16}" rx="2" fill="${INK}"/>`;
  s += `<rect x="${x - 4}" y="${y + h * 0.66}" width="6" height="${h * 0.16}" rx="2" fill="${INK}"/><rect x="${x + w - 2}" y="${y + h * 0.66}" width="6" height="${h * 0.16}" rx="2" fill="${INK}"/>`;
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w * 0.3}" fill="${body}" stroke="${INK}" stroke-width="1.6"/>`;
  s += `<path d="M${x + w * 0.14} ${y + h * 0.2} Q${x + w / 2} ${y + h * 0.14} ${x + w * 0.86} ${y + h * 0.2} L${x + w * 0.8} ${y + h * 0.32} H${x + w * 0.2} Z" fill="#33454d" stroke="${INK}" stroke-width="1.1"/>`;
  s += `<rect x="${x + w * 0.2}" y="${y + h * 0.34}" width="${w * 0.6}" height="${h * 0.3}" rx="5" fill="${body}" stroke="${INK}" stroke-width="1" opacity="0.9"/>`;
  s += `<path d="M${x + w * 0.2} ${y + h * 0.66} H${x + w * 0.8} L${x + w * 0.86} ${y + h * 0.8} Q${x + w / 2} ${y + h * 0.86} ${x + w * 0.14} ${y + h * 0.8} Z" fill="#33454d" stroke="${INK}" stroke-width="1.1"/>`;
  s += `<rect x="${x + w * 0.1}" y="${y + h - 7}" width="${w * 0.18}" height="5" rx="2" fill="#f6e7a8"/><rect x="${x + w * 0.72}" y="${y + h - 7}" width="${w * 0.18}" height="5" rx="2" fill="#f6e7a8"/>`;
  s += `<rect x="${x + w / 2 - 19}" y="${y + h + 3}" width="38" height="18" rx="3" fill="${W}" stroke="${INK}" stroke-width="1.2"/>` + t(x + w / 2, y + h + 16.5, plate, { size: 12.5, w: 800, mono: true });
  return s;
}
/** Part 6 story: numbered parking. Car 92's home slot is 92 mod 7 = 1; slots 1 and 2 are taken, so it parks in slot 3. */
export function parkLot() {
  const VW = 640, VH = 430, X0 = 40, SW = 80, TOP = 70, BOT = 236;
  let s = svgOpen(VW, VH, 'A parking row seen from above, with 7 slots numbered 0 to 6. Cars 700, 50, 85, and 76 are already parked in slots 0, 1, 2, and 6. Car 92 arrives. Its home slot is 92 mod 7 = 1. Try 0 is slot 1, which is taken. Try 1 is slot 2, which is taken. Try 2 is slot 3, which is free, so car 92 parks in slot 3.', marker('plA', ORANGE, 14)) + frame(VW, VH);
  s += `<rect x="20" y="${TOP - 20}" width="${VW - 40}" height="${BOT - TOP + 110}" rx="8" fill="#6b7477"/>`;
  s += `<rect x="20" y="${TOP - 20}" width="${VW - 40}" height="10" fill="#a9b0ad"/>`;
  for (let i = 0; i <= 7; i++) s += `<line x1="${X0 + i * SW}" y1="${TOP - 10}" x2="${X0 + i * SW}" y2="${BOT}" stroke="${W}" stroke-width="3"/>`;
  for (let i = 0; i < 7; i++) s += t(X0 + i * SW + SW / 2, BOT - 10, String(i), { size: 17, w: 800, c: W });
  const parked = { 0: ['700', SKY], 1: ['50', '#e9e2cf'], 2: ['85', '#c9473c'], 6: ['76', '#3f6f9e'] };
  for (const [i, [p, c]] of Object.entries(parked)) s += carTop(X0 + i * SW + 14, TOP + 6, SW - 28, 106, c, p);
  s += carTop(X0 + 3 * SW + 14, TOP + 6, SW - 28, 106, ORANGE, '92');
  // path along the lane: enters from the left, passes slots 1 and 2 (tries 0 and 1), turns into slot 3 (try 2)
  const LY = BOT + 60, x3 = X0 + 3 * SW + SW / 2;
  s += `<path d="M34 ${LY} H${x3 - 12} Q${x3} ${LY} ${x3} ${LY - 12} V${BOT + 6}" fill="none" stroke="${ORANGE}" stroke-width="3" stroke-dasharray="9 6" marker-end="url(#plA)"/>`;
  [1, 2].forEach((i) => { const x = X0 + i * SW + SW / 2; s += `<circle cx="${x}" cy="${LY}" r="7" fill="#6b7477" stroke="${W}" stroke-width="2.2"/>`; });
  s += tl(34, LY + 26, 'Car 92 arrives', { size: 13.5, w: 800, c: W });
  // try labels above the slots
  [[1, 'Try 0', 'taken', RED], [2, 'Try 1', 'taken', RED], [3, 'Try 2', 'free', TD]].forEach(([i, a, b, c]) => { const x = X0 + i * SW + SW / 2;
    s += `<rect x="${x - 34}" y="12" width="68" height="34" rx="8" fill="${W}" stroke="${c}" stroke-width="1.8"/>` + t(x, 27, a, { size: 12.5, w: 800, c: SOFT }) + t(x, 41, b, { size: 13, w: 800, c }); });
  s += t(VW / 2, 382, '92 mod 7 = 1, so slot 1 is the home slot of car 92.', { size: 14, w: 700, c: SOFT });
  s += t(VW / 2, 408, 'Slots 1 and 2 are taken, so car 92 parks in slot 3.', { size: 14.5, w: 800, c: TD });
  return r1(s + '</svg>');
}
