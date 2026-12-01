// Linear and binary search: one picture builder + step builders, shared by the lesson's walkthroughs,
// its by-hand stepper, and the SearchLab (runs in the browser too, so no Rough.js here).
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-family="${o.mono ? '&quot;IBM Plex Mono&quot;, monospace' : 'Nunito, system-ui, sans-serif'}" font-size="${o.size ?? 13}" font-weight="${o.w ?? 800}" fill="${o.fill ?? '#1b2a2e'}" text-anchor="${o.anchor ?? 'middle'}">${esc(t)}</text>`;
export const BIN = [4, 9, 15, 21, 27, 34, 42, 56, 63, 71, 80, 88];
export const LIN = [42, 17, 8, 93, 25, 61];

const KIND = {
  '': ['#ffffff', '#1b2a2e'],
  cur: ['#e8662e', '#ffffff'],
  checked: ['#d7ece9', '#1b2a2e'],
  out: ['#eef1f0', '#a3adac'],
  found: ['#2e7d4f', '#ffffff'],
};
/** The array: soft inner lines, one outer border, index numbers, pointer labels under cells, target and checks chips. */
export function searchPic(vals, o = {}) {
  const VW = 440, VH = 196, n = vals.length, w = Math.min(50, Math.floor(400 / n)), x0 = (VW - n * w) / 2, y = 58, h = 48;
  let b = '';
  const chip = (x, label, fill, stroke, anchor) => {
    const cw = label.length * 8.4 + 24, rx = anchor === 'end' ? x - cw : x;
    return `<rect x="${rx}" y="10" width="${cw}" height="30" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>` + T(rx + cw / 2, 30, label, { mono: true, size: 14, w: 600 });
  };
  if (o.target != null) b += chip(x0, `target = ${o.target}`, '#fbdccc', '#e8662e');
  if (o.checks != null) b += chip(x0 + n * w, `checks = ${o.checks}`, '#e6f2f0', '#0e6b63', 'end');
  vals.forEach((v, i) => {
    const [f, tc] = KIND[(o.kinds || {})[i] || ''], x = x0 + i * w;
    b += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
    b += T(x + w / 2, y + 30, v, { mono: true, size: w < 36 ? 15 : 17, w: 600, fill: tc });
    b += T(x + w / 2, y + h + 20, i, { mono: true, size: 12.5, w: 500, fill: '#6b7877' });
  });
  for (let i = 1; i < n; i++) b += `<line x1="${x0 + i * w}" y1="${y}" x2="${x0 + i * w}" y2="${y + h}" stroke="#b9c3c1" stroke-width="1.2"/>`;
  b += `<rect x="${x0}" y="${y}" width="${n * w}" height="${h}" rx="3" fill="none" stroke="#37474a" stroke-width="1.6"/>`;
  const at = {};
  for (const [name, i] of Object.entries(o.ptr || {})) if (i != null && i >= 0 && i < n) (at[i] = at[i] || []).push(name);
  for (const [i, names] of Object.entries(at)) {
    const cx = x0 + (+i) * w + w / 2;
    b += `<path d="M${cx} ${y + h + 30} l-5.5 8 h11 Z" fill="#e8662e"/>`;
    b += T(cx, y + h + 56, names.join(', '), { mono: true, size: 13, w: 600, fill: '#b4461a' });
  }
  if (o.note) b += T(VW / 2, VH - 8, o.note, { size: 13.5, w: 800, fill: o.noteFill || '#37474a' });
  return `<svg class="objbox search-pic" viewBox="0 0 ${VW} ${VH}" role="img" aria-label="${esc(o.alt || 'An array')}">${b}</svg>`;
}

const range = (a, b) => { const r = {}; for (let i = a; i <= b; i++) r[i] = 'out'; return r; };
const c = (s) => `<code>${s}</code>`;

/** Steps for the lab: linear search (arr may be unsorted). Each: { kinds, ptr, checks, say, note } */
export function linearSteps(arr, t) {
  const s = [], kinds = {};
  s.push({ kinds: {}, ptr: { i: 0 }, checks: 0, say: `Linear search for ${t}. Start at index 0, and look at one value at a time.` });
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === t) {
      s.push({ kinds: { ...kinds, [i]: 'found' }, ptr: { i }, checks: i + 1, say: `Check index ${i}. The value there is ${arr[i]}, which is ${t}! <b>Found at index ${i}</b> after ${i + 1} check${i ? 's' : ''}. The search stops here.`, note: `found at index ${i}`, noteFill: '#1f5a38' });
      return s;
    }
    s.push({ kinds: { ...kinds, [i]: 'cur' }, ptr: { i }, checks: i + 1, say: `Check index ${i}. The value there is ${arr[i]}. Is it ${t}? No. Move on to index ${i + 1}.` });
    kinds[i] = 'checked';
  }
  s.push({ kinds: { ...kinds }, ptr: {}, checks: arr.length, say: `Every value was checked (${arr.length} checks) and none of them is ${t}. The target is <b>not found</b>, so the search gives back -1.`, note: 'not found, so it returns -1', noteFill: '#b23a33' });
  return s;
}

/** Steps for the stepper and the lab: binary search (arr must be sorted). mid = (low + high) / 2, rounded down.
 *  Say text = short numbered sub-steps; every equation in a .eq box with the numbers filled in (chat 70). */
const eq = (x) => `<span class="eq">${x}</span>`;
const subs = (...li) => `<ol class="say-steps">${li.map((x) => `<li>${x}</li>`).join('')}</ol>`;
const midEq = (low, high) => {
  const sum = low + high, m = Math.floor(sum / 2);
  return eq(`mid = (${low} + ${high}) / 2 = ${sum} / 2 = <b>${m}</b>`) + (sum % 2 ? ` <span class="eq-note">(${sum / 2} is rounded down)</span>` : '');
};
const ruled = (a, b) => (a === b ? `Index ${a} is ruled out` : `Indexes ${a} to ${b} are ruled out`);
export function binarySteps(arr, t) {
  const s = []; let low = 0, high = arr.length - 1, checks = 0, out = {};
  s.push({ kinds: {}, ptr: { low, high }, checks, say: `<p>Binary search for ${t}. The list is sorted, so start with the whole list. ${eq('low = <b>0</b>')} is the first index, and ${eq(`high = <b>${high}</b>`)} is the last index.</p>` });
  while (low <= high) {
    const mid = Math.floor((low + high) / 2), v = arr[mid]; checks++;
    const ptr = { low, mid, high };
    if (v === t) {
      s.push({ kinds: { ...out, [mid]: 'found' }, ptr, checks, say: subs(`Find the middle. ${midEq(low, high)}`, `Check index ${mid}. The value there is <b>${v}</b>. Is ${v} equal to ${t}? <b>Yes!</b> It is <b>found at index ${mid}</b> after ${checks} check${checks > 1 ? 's' : ''}.`), note: `found at index ${mid}`, noteFill: '#1f5a38' });
      return s;
    }
    s.push({ kinds: { ...out, [mid]: 'cur' }, ptr, checks, say: subs(`Find the middle. ${midEq(low, high)}`, `Check index ${mid}. The value there is <b>${v}</b>. Is ${v} equal to ${t}? <b>No.</b>`) });
    if (v < t) { const gone = ruled(low, mid); out = { ...out, ...range(low, mid) }; low = mid + 1; s.push({ kinds: { ...out }, ptr: { low, high }, checks, say: subs(`Is ${eq(`${v} &lt; ${t}`)}? <b>Yes.</b> The list is sorted, so ${t} can only be to the <b>right</b> of ${v}.`, `${gone}, so the new low is the index just after mid. ${eq(`low = mid + 1 = ${mid} + 1 = <b>${low}</b>`)}`) }); }
    else { const gone = ruled(mid, high); out = { ...out, ...range(mid, high) }; high = mid - 1; s.push({ kinds: { ...out }, ptr: { low, high }, checks, say: subs(`Is ${eq(`${v} &lt; ${t}`)}? <b>No</b>, ${v} is bigger than ${t}. The list is sorted, so ${t} can only be to the <b>left</b> of ${v}.`, `${gone}, so the new high is the index just before mid. ${eq(`high = mid - 1 = ${mid} - 1 = <b>${high}</b>`)}`) }); }
  }
  s.push({ kinds: { ...out }, ptr: {}, checks, say: subs(`Now low is ${low} and high is ${high}. ${eq(`${low} &gt; ${high}`)}, so low is past high, and nothing is left to check.`, `The target is <b>not found</b> after ${checks} checks, so the search gives back -1.`), note: 'not found, so it returns -1', noteFill: '#b23a33' });
  return s;
}

export const linearCode = String.raw`static int linearSearch(int[] arr, int target) {
  for (int i = 0; i < arr.length; i++) {
    if (arr[i] == target) {
      return i;         // found, so give back its index
    }
  }
  return -1;            // checked them all, so not found
}`;

/** CodeWalk: linear search for 93 in LIN. */
export function linearWalk() {
  const arr = LIN, t = 93, s = [];
  s.push({ lines: [1], pic: searchPic(arr, { target: t, checks: 0, alt: 'The array 42, 17, 8, 93, 25, 61. We look for 93.' }), vars: [['target', '= 93']], say: `We call ${c('linearSearch(arr, 93)')}. The method gets the array and the value to look for, called the <b>target</b>, which is 93. The values are not in order, and that is fine for linear search.` });
  const kinds = {};
  for (let i = 0; i <= 3; i++) {
    s.push({ lines: [2], pic: searchPic(arr, { target: t, checks: i, kinds: { ...kinds }, ptr: { i }, alt: `i is ${i}.` }), vars: [['i', `= ${i}`]], say: i === 0 ? `The loop starts at ${c('i = 0')}, the first slot. Is ${c(`0 < arr.length`)} (6)? Yes, so the loop body runs.` : `${c('i++')} makes ${c('i')} = ${i}. Is ${c(`${i} < 6`)}? Yes.` });
    if (i < 3) {
      s.push({ lines: [3], pic: searchPic(arr, { target: t, checks: i + 1, kinds: { ...kinds, [i]: 'cur' }, ptr: { i }, alt: `Check index ${i}, which holds ${arr[i]}, not 93.` }), vars: [['arr[i]', `= ${arr[i]}`]], say: `Line 3 checks ${c(`arr[${i}] == target`)}. Is ${arr[i]} equal to 93? <b>No</b>, so ${c('return i;')} is skipped and the loop moves on.` });
      kinds[i] = 'checked';
    } else {
      s.push({ lines: [3], pic: searchPic(arr, { target: t, checks: 4, kinds: { ...kinds, 3: 'cur' }, ptr: { i: 3 }, alt: 'Check index 3, which holds 93.' }), vars: [['arr[i]', '= 93']], say: `Line 3 checks ${c('arr[3] == target')}. Is 93 equal to 93? <b>Yes!</b>` });
      s.push({ lines: [4], pic: searchPic(arr, { target: t, checks: 4, kinds: { ...kinds, 3: 'found' }, ptr: { i: 3 }, note: 'returns 3', noteFill: '#1f5a38', alt: 'Found at index 3, so the method returns 3.' }), vars: [['returns', '3']], say: `${c('return i;')} gives back <b>3</b>, the index where 93 is, and the method stops right away. 25 and 61 are never checked. That took <b>4 checks</b>.` });
    }
  }
  s.push({ lines: [7], pic: searchPic(arr, { target: 50, checks: 6, kinds: { 0: 'checked', 1: 'checked', 2: 'checked', 3: 'checked', 4: 'checked', 5: 'checked' }, note: 'returns -1', noteFill: '#b23a33', alt: 'Searching for 50, all six values checked, not found, returns -1.' }), vars: [['returns', '-1']], say: `What if the target is <b>not</b> there? Say we search for 50. Every check says no, the loop ends after 6 checks, and line 7, ${c('return -1;')}, runs. -1 can never be a real index, so it means "not found".` });
  return s;
}

export const binaryCode = String.raw`static int binarySearch(int[] arr, int target) {
  int low = 0;
  int high = arr.length - 1;
  while (low <= high) {
    int mid = (low + high) / 2;
    if (arr[mid] == target) {
      return mid;              // found
    } else if (arr[mid] < target) {
      low = mid + 1;           // target is to the right
    } else {
      high = mid - 1;          // target is to the left
    }
  }
  return -1;                   // nothing left, so not found
}`;

/** CodeWalk: binary search for 20 in BIN (not found). */
export function binaryWalk() {
  const arr = BIN, t = 20, s = [];
  const P = (o) => searchPic(arr, { target: t, ...o });
  s.push({ lines: [1], pic: P({ checks: 0, alt: 'The sorted array of 12 values. We look for 20.' }), vars: [['target', '= 20']], say: `We call ${c('binarySearch(arr, 20)')} on the sorted array. 20 is not in the array, so watch how the method finds that out.` });
  s.push({ lines: [2, 3], pic: P({ checks: 0, ptr: { low: 0, high: 11 }, alt: 'low is 0, high is 11.' }), vars: [['low', '= 0'], ['high', '= 11']], say: `${c('low')} and ${c('high')} mark the part of the array that is still possible. At the start, that is the whole array, so ${eq('low = <b>0</b>')} and ${eq('high = arr.length - 1 = 12 - 1 = <b>11</b>')}.` });
  s.push({ lines: [4], pic: P({ checks: 0, ptr: { low: 0, high: 11 }, alt: 'low <= high.' }), vars: [['low', '= 0'], ['high', '= 11']], say: `Is ${eq('0 &lt;= 11')}? <b>Yes</b>, so there is still something to check, and the loop body runs.` });
  s.push({ lines: [5], pic: P({ checks: 1, ptr: { low: 0, mid: 5, high: 11 }, kinds: { 5: 'cur' }, alt: 'mid is 5.' }), vars: [['mid', '= 5']], say: `Find the middle. ${midEq(0, 11)} The middle value is ${c('arr[5]')}, which is <b>34</b>.` });
  s.push({ lines: [6, 8], pic: P({ checks: 1, ptr: { low: 0, mid: 5, high: 11 }, kinds: { 5: 'cur' }, alt: '34 is not 20, and not less than 20.' }), vars: [['arr[mid]', '= 34']], say: subs(`Is ${eq('34 == 20')}? <b>No.</b>`, `Is ${eq('34 &lt; 20')}? <b>No</b>, 34 is bigger than 20. So the ${c('else')} part runs.`) });
  s.push({ lines: [11], pic: P({ checks: 1, ptr: { low: 0, high: 4 }, kinds: range(5, 11), alt: 'high is now 4, and indexes 5 to 11 are ruled out.' }), vars: [['high', '= 4']], say: subs(`The list is sorted, so 20 can only be to the <b>left</b> of 34.`, `Indexes 5 to 11 hold 34 or bigger values, so they are ruled out (gray). The new high is the index just before mid. ${eq('high = mid - 1 = 5 - 1 = <b>4</b>')} One check removed 7 values.`) });
  s.push({ lines: [4, 5], pic: P({ checks: 2, ptr: { low: 0, mid: 2, high: 4 }, kinds: { ...range(5, 11), 2: 'cur' }, alt: 'mid is 2.' }), vars: [['mid', '= 2']], say: subs(`Is ${eq('0 &lt;= 4')}? <b>Yes</b>, so the loop runs again.`, `Find the middle. ${midEq(0, 4)} The middle value is ${c('arr[2]')}, which is <b>15</b>.`) });
  s.push({ lines: [8, 9], pic: P({ checks: 2, ptr: { low: 3, high: 4 }, kinds: { ...range(0, 2), ...range(5, 11) }, alt: 'low is now 3.' }), vars: [['low', '= 3']], say: subs(`Is ${eq('15 == 20')}? No. Is ${eq('15 &lt; 20')}? <b>Yes.</b> The list is sorted, so 20 can only be to the <b>right</b> of 15.`, `Indexes 0 to 2 are ruled out, so the new low is the index just after mid. ${eq('low = mid + 1 = 2 + 1 = <b>3</b>')} Only indexes 3 and 4 are left.`) });
  s.push({ lines: [4, 5], pic: P({ checks: 3, ptr: { low: 3, mid: 3, high: 4 }, kinds: { ...range(0, 2), ...range(5, 11), 3: 'cur' }, alt: 'mid is 3.' }), vars: [['mid', '= 3']], say: subs(`Is ${eq('3 &lt;= 4')}? <b>Yes</b>, so the loop runs again.`, `Find the middle. ${midEq(3, 4)} The middle value is ${c('arr[3]')}, which is <b>21</b>.`) });
  s.push({ lines: [10, 11], pic: P({ checks: 3, ptr: { low: 3, high: 2 }, kinds: { ...range(0, 2), ...range(3, 11) }, alt: 'high is now 2, below low.' }), vars: [['high', '= 2']], say: subs(`Is ${eq('21 == 20')}? No. Is ${eq('21 &lt; 20')}? <b>No</b>, 21 is bigger than 20. The list is sorted, so 20 can only be to the <b>left</b> of 21.`, `Indexes 3 to 4 are ruled out, so the new high is the index just before mid. ${eq('high = mid - 1 = 3 - 1 = <b>2</b>')} Now high (2) is below low (3), so every value is ruled out.`) });
  s.push({ lines: [4, 14], pic: P({ checks: 3, kinds: { ...range(0, 11) }, note: 'returns -1', noteFill: '#b23a33', alt: 'The loop ends, and the method returns -1.' }), vars: [['returns', '-1']], say: subs(`Is ${eq('3 &lt;= 2')}? <b>No</b>, so the loop ends.`, `${c('return -1;')} runs. The target is <b>not found</b>, after only 3 checks. Linear search would have checked all 12 values.`) });
  return s;
}

/** StepShow by hand: binary search for 71 in BIN. */
export function binaryHand() {
  return binarySteps(BIN, 71).map((st) => ({ pic: searchPic(BIN, { target: 71, checks: st.checks, kinds: st.kinds, ptr: st.ptr, note: st.note, noteFill: st.noteFill, alt: st.say.replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim() }), say: st.say }));
}
