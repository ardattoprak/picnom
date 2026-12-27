/* The lettering. There is no font: every letter is a line, and the line can be made of fur, jelly, wool...
   Units: 1 is the height of a capital, 0 the baseline. */
import { g, S, TAU, calm, clamp, rnd } from './core.js';
import { COATS, LEAF, SUN } from './materials.js';

/* path of the middle of the pen, and how wide the letter is */
const O = 'M0-.28A.28.28 0 1 1 .56-.28A.28.28 0 1 1 0-.28';
export const GLYPHS = {
  a: [O + 'M.56-.56V0', .56], b: ['M0-1V0' + O, .56], c: ['M.48-.478A.28.28 0 1 0 .48-.082', .48], d: [O + 'M.56-1V0', .56], e: ['M.02-.29H.56A.28.28 0 1 0 .41-.032', .56],
  f: ['M.42-.98A.23.23 0 0 0 .16-.76V0M0-.54H.38', .4], g: [O + 'M.56-.56V.1A.26.26 0 0 1 .3.36H.12', .56], h: ['M0-1V0M0-.3A.25.25 0 0 1 .5-.3V0', .5], i: ['M0-.56V0M0-.93V-.92', 0], j: ['M.14-.56V.14A.2.2 0 0 1-.04.34M.14-.93V-.92', .14],
  k: ['M0-1V0M.44-.56L.03-.22M.18-.34L.46 0', .46], l: ['M0-1V-.14A.14.14 0 0 0 .14 0', .1], m: ['M0-.56V0M0-.35A.2.21 0 0 1 .4-.35V0M.4-.35A.2.21 0 0 1 .8-.35V0', .8], n: ['M0-.56V0M0-.31A.25.25 0 0 1 .5-.31V0', .5], o: [O, .56],
  p: [O + 'M0-.56V.38', .56], q: [O + 'M.56-.56V.38', .56], r: ['M0-.56V0M0-.31A.25.25 0 0 1 .32-.55', .3], s: ['M.4-.48C.3-.6 .02-.58 .03-.42C.04-.24 .42-.32 .42-.14C.42.03 .1.04 0-.09', .42],
  t: ['M.15-.84V-.18A.18.18 0 0 0 .36-.01M0-.56H.36', .36], u: ['M0-.56V-.25A.25.25 0 0 0 .5-.25M.5-.56V0', .5], v: ['M0-.56L.26 0L.52-.56', .52], w: ['M0-.56L.2 0L.4-.48L.6 0L.8-.56', .8], x: ['M0-.56L.46 0M.46-.56L0 0', .46], y: ['M0-.56L.27-.03M.54-.56L.24.17A.24.24 0 0 1 0 .34', .54], z: ['M0-.56H.44L0 0H.46', .46],
  A: ['M0 0L.4-1L.8 0M.15-.34H.65', .8], B: ['M0-.54H.28A.23.23 0 0 0 .28-1H0V0H.32A.27.27 0 0 0 .32-.54', .59], C: ['M.74-.82A.45.5 0 1 0 .74-.18', .74], D: ['M0-1V0H.24A.5.5 0 0 0 .24-1Z', .74], F: ['M.54-1H0V0M0-.52H.44', .5],
  I: ['M0-1V0', 0], J: ['M.44-1V-.23A.22.23 0 0 1 0-.23', .44], K: ['M0-1V0M.54-1L.03-.42M.2-.6L.58 0', .58], L: ['M0-1V0H.48', .46], M: ['M0 0V-1L.4-.34L.8-1V0', .8], N: ['M0 0V-1L.62 0V-1', .62], O: ['M0-.5A.44.5 0 1 1 .88-.5A.44.5 0 1 1 0-.5', .88],
  P: ['M0 0V-1H.3A.28.28 0 0 1 .3-.44H0', .58], R: ['M0 0V-1H.3A.27.27 0 0 1 .3-.46H0M.3-.46L.6 0', .58], S: ['M.56-.84C.44-1.06 .02-1.04 .03-.74C.04-.42 .6-.6 .6-.27C.6.07 .12.08 0-.17', .6], T: ['M0-1H.7M.35-1V0', .7], Y: ['M0-1L.36-.46L.72-1M.36-.46V0', .72],
  E: ['M.54-1H0V0H.54M0-.52H.44', .54], G: ['M.74-.82A.45.5 0 1 0 .8-.19V-.44H.5', .8], H: ['M0-1V0M.64-1V0M0-.5H.64', .64], U: ['M0-1V-.31A.31.31 0 0 0 .62-.31V-1', .62], V: ['M0-1L.38 0L.76-1', .76], Z: ['M0-1H.6L0 0H.62', .62],
  // Turkish
  ı: ['M0-.56V0', 0], ö: [O + 'M.1-.93V-.92M.46-.93V-.92', .56], ü: ['M0-.56V-.25A.25.25 0 0 0 .5-.25M.5-.56V0M.07-.93V-.92M.43-.93V-.92', .5], ç: ['M.48-.478A.28.28 0 1 0 .48-.082M.3 0V.2A.12.12 0 0 1 .16.32', .48], ğ: [O + 'M.56-.56V.1A.26.26 0 0 1 .3.36H.12M.08-1Q.28-.84 .48-1', .56], ş: ['M.4-.48C.3-.6 .02-.58 .03-.42C.04-.24 .42-.32 .42-.14C.42.03 .1.04 0-.09M.22 .02V.2A.12.12 0 0 1 .08.32', .42],
  İ: ['M0-.78V0M0-1.16V-1.15', 0], Ö: ['M0-.42A.44.42 0 1 1 .88-.42A.44.42 0 1 1 0-.42M.24-1.18V-1.17M.64-1.18V-1.17', .88], Ü: ['M0-.82V-.3A.31.3 0 0 0 .62-.3V-.82M.1-1.18V-1.17M.52-1.18V-1.17', .62], Ç: ['M.74-.82A.45.5 0 1 0 .74-.18M.46 0V.2A.12.12 0 0 1 .32.32', .74], Ş: ['M.56-.84C.44-1.06 .02-1.04 .03-.74C.04-.42 .6-.6 .6-.27C.6.07 .12.08 0-.17M.32 .04V.2A.12.12 0 0 1 .18.32', .6], Ğ: ['M.74-.74A.45.43 0 1 0 .8-.16V-.38H.5M.24-1.26Q.45-1.1 .66-1.26', .8],
  '.': ['M0-.01V0', 0], ',': ['M0-.01V0L-.05.14', 0], "'": ['M0-1V-.82', 0],
};
const PEN = .245, GAP = .13;
const NS = 'http://www.w3.org/2000/svg', probe = document.createElementNS(NS, 'path');

/** Turns the words of an element into drawn letters; screen readers still get the text. */
export function lettering(el, pen = .215) {
  const text = el.textContent.trim().replace(/\s+/g, ' '); el.setAttribute('aria-label', text); el.textContent = '';
  for (const word of text.split(' ')) {
    let x = pen / 2, d = '';
    for (const [i, ch] of [...word].entries()) { const [path, w] = GLYPHS[ch]; if ('TYF'.includes(word[i - 1])) x -= .11; d += `<path transform="translate(${x.toFixed(3)} 0)" d="${path}"/>`; x += w + pen + .09; }
    const W = (x - pen / 2 - .09).toFixed(3), sheet = (name, color, w) => `<svg class="${name}" viewBox="0 -1.12 ${W} 1.62" style="width:${W}em" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="${color}" stroke-width="${w}">${d}</svg>`;
    const s = document.createElement('span'); s.ariaHidden = 'true'; s.className = 'word'; s.innerHTML = sheet('under', '#fffdf6', pen + .22) + sheet('over', 'currentColor', pen); el.append(s, ' '); if (word.endsWith('.') && !text.endsWith(' ' + word)) el.append(document.createElement('br'));
  }
}

/** Points along the pen line, with the direction it runs in; jump: the pen was lifted before this one. */
function trail(d, gap) {
  const out = [];
  for (const part of d.match(/M[^M]*/g)) {
    probe.setAttribute('d', part); const L = probe.getTotalLength(), n = Math.max(1, Math.ceil(L / gap));
    for (let i = 0; i <= n; i++) { const p = probe.getPointAtLength(i / n * L), q = probe.getPointAtLength(Math.min(L, i / n * L + .01)), r = probe.getPointAtLength(Math.max(0, i / n * L - .01)); out.push({ x: p.x, y: p.y, a: Math.atan2(q.y - r.y, q.x - r.x), jump: !i && out.length > 0 }); }
  }
  return out;
}

const PAD = .5;
/** One letter made of a material, on a canvas of its own. */
function letter(ch, st, c, px) {
  const [d, w] = GLYPHS[ch], cv = document.createElement('canvas'), W = w + PAD * 2, H = 1.45 + PAD * 2; cv.width = Math.ceil(W * px); cv.height = Math.ceil(H * px);
  const x = cv.getContext('2d'), P = new Path2D(d); x.scale(px, px); x.translate(PAD, 1 + PAD); x.lineCap = x.lineJoin = 'round';
  const line = (color, lw, dx = 0, dy = 0) => { x.save(); x.translate(dx, dy); x.strokeStyle = color; x.lineWidth = lw; x.stroke(P); x.restore(); };
  const on = (mode, f) => { x.save(); x.globalCompositeOperation = mode; f(); x.restore(); }, all = f => { x.fillStyle = f; x.fillRect(-PAD, -1 - PAD, W, H); };
  const spot = (color, u, v, rx, ry = rx, a = 0) => { x.beginPath(); x.ellipse(u, v, rx, ry, a, 0, TAU); x.fillStyle = color; x.fill(); };
  const R = PEN / 2;

  if (st === 0) { // fur: a soft body with tufts all around, like the creature's own
    const T = trail(d, .034), tufts = (color, k, dy, seed) => { x.fillStyle = color; T.forEach((p, i) => { const end = !i || p.jump || i === T.length - 1 || T[i + 1].jump; for (let j = 0; j < (end ? 14 : 2); j++) { const a = end ? j / 14 * TAU : p.a + (j ? 1 : -1) * Math.PI / 2, q = a + (rnd(i * 3 + j + seed) - .5) * .7, L = R * k + .035 + rnd(i * 5 + j + seed) * .055, cx = p.x + Math.cos(a) * R * k * .72, cy = p.y + dy + Math.sin(a) * R * k * .72, n = .034, tx = p.x + Math.cos(q) * L, ty = p.y + dy + Math.sin(q) * L + .035; x.beginPath(); x.moveTo(cx - Math.sin(a) * n, cy + Math.cos(a) * n); x.quadraticCurveTo(tx - Math.sin(a) * n * .4, ty - .02, tx, ty); x.quadraticCurveTo(cx + Math.cos(a) * R * .3, cy + .01, cx + Math.sin(a) * n, cy - Math.cos(a) * n); x.fill(); } }); };
    line(c.d, PEN * .94, .012, .022); tufts(c.d, .98, .022, 0); line(c.b, PEN * .92); tufts(c.b, .9, -.008, 40);
    on('source-atop', () => { x.globalAlpha = .5; line(c.l, PEN * .34, -.028, -.04); x.globalAlpha = .85; for (let i = 0; i < T.length * 3; i++) { const p = T[i % T.length], o = (rnd(i) - .5) * PEN * .8, u = p.x + Math.cos(p.a + 1.57) * o, v = p.y + Math.sin(p.a + 1.57) * o; x.strokeStyle = v - p.y > .01 || u - p.x > .03 ? c.d : c.l; x.lineWidth = .013; x.beginPath(); x.moveTo(u, v); x.quadraticCurveTo(u + .008, v + .03, u - .012 + rnd(i + 9) * .03, v + .055); x.stroke(); } });
  }
  if (st === 1) { // jelly
    line(c.b, PEN * 1.12); on('source-atop', () => { x.globalAlpha = .6; line(c.d, PEN * .8, .05, .06); x.globalAlpha = .55; line(c.l, PEN * .5, -.02, -.03); }); on('source-atop', () => { x.globalAlpha = .9; line(c.b, PEN * .5); });
    on('destination-out', () => { x.globalAlpha = .2; all('#000'); }); on('source-atop', () => { for (let i = 0; i < 9; i++) { x.globalAlpha = .5; const p = trail(d, .09), q = p[Math.floor(rnd(i + 3) * p.length)]; spot('#fff', q.x + (rnd(i) - .5) * .14, q.y + (rnd(i + 8) - .5) * .14, .008 + rnd(i + 5) * .014); } });
    x.globalAlpha = .8; line('rgba(255,255,255,.85)', .035, -.055, -.062); x.globalAlpha = 1;
  }
  if (st === 2) { // mochi, dusted with flour
    line(c.d, PEN * 1.22); on('source-atop', () => { line(c.b, PEN * 1.16, -.016, -.022); line(c.l, PEN * .62, -.03, -.04); }); on('source-atop', () => trail(d, .02).forEach((p, i) => { for (let j = 0; j < 3; j++) spot(j ? 'rgba(255,255,255,.9)' : 'rgba(214,190,160,.5)', p.x + (rnd(i + j * 50) - .5) * PEN * 1.2, p.y + (rnd(i + 70 + j * 9) - .5) * PEN * 1.2, .006 + rnd(i + j) * .008); }));
  }
  if (st === 3) { // pixel
    const n = 21, s = document.createElement('canvas'); s.width = Math.ceil(W * n); s.height = Math.ceil(H * n); const q = s.getContext('2d', { willReadFrequently: true }); q.scale(n, n); q.translate(PAD, 1 + PAD); q.lineCap = 'square'; q.lineJoin = 'miter'; q.lineWidth = PEN * 1.05; q.stroke(P);
    const D = q.getImageData(0, 0, s.width, s.height).data, at = (i, j) => i >= 0 && j >= 0 && i < s.width && j < s.height && D[(j * s.width + i) * 4 + 3] > 120; x.setTransform(1, 0, 0, 1, 0, 0); const k = px / n;
    for (let j = 0; j < s.height; j++) for (let i = 0; i < s.width; i++) { const b = (f, dx = 0, dy = 0) => { x.fillStyle = f; x.fillRect(Math.floor((i + dx) * k), Math.floor((j + dy) * k), Math.ceil(k), Math.ceil(k)); }; if (at(i, j)) b(!at(i, j - 1) || !at(i - 1, j) ? c.l : !at(i, j + 1) || !at(i + 1, j) ? c.d : c.b); else if (at(i - 1, j) || at(i + 1, j) || at(i, j - 1) || at(i, j + 1) || at(i - 1, j - 1)) b('#261430'); }
  }
  if (st === 4) { // origami: a strip of paper, folded wherever it turns
    const T = trail(d, .16), side = PEN * .56; x.lineJoin = 'miter'; if (/[ij]/.test(ch)) { const [a, b, e] = [ch === 'i' ? 0 : .14, -.92, .16]; for (const [f, p] of [[c.l, [[a, b - e], [a - e, b], [a, b + e]]], [c.d, [[a, b - e], [a + e, b], [a, b + e]]]]) { x.fillStyle = f; x.beginPath(); p.forEach(q => x.lineTo(...q)); x.fill(); } }
    for (let i = 0; i < T.length - 1; i++) { const a = T[i], b = T[i + 1]; if (b.jump || Math.hypot(a.x - b.x, a.y - b.y) > .24) continue; const t = Math.atan2(b.y - a.y, b.x - a.x), nx = -Math.sin(t) * side, ny = Math.cos(t) * side, ex = Math.cos(t) * .035, ey = Math.sin(t) * .035, A = [a.x + nx - ex, a.y + ny - ey], B = [b.x + nx + ex, b.y + ny + ey], C = [b.x - nx + ex, b.y - ny + ey], E = [a.x - nx - ex, a.y - ny - ey], tri = (f, ...p) => { x.fillStyle = x.strokeStyle = f; x.lineWidth = .004; x.beginPath(); p.forEach((q, j) => (j ? x.lineTo(...q) : x.moveTo(...q))); x.closePath(); x.fill(); x.stroke(); }; tri(i % 2 ? c.b : c.l, A, B, E); tri(i % 2 ? c.d : c.b, B, C, E); x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = .009; x.beginPath(); x.moveTo(...B); x.lineTo(...E); x.stroke(); }
  }
  if (st === 5) { // knit
    line(c.d, PEN * 1.28); on('source-atop', () => { const q = .088; for (const [f, odd] of [[c.b, 0], [c.p, 1]]) { x.fillStyle = f; x.beginPath(); for (let v = -1.3, j = 0; v < .6; v += q * .9, j++) for (let u = -.3; u < w + .3; u += q) if ((j % 7 === 3 ? 1 : 0) === odd) for (const s of [-1, 1]) { const X = u + s * q * .24; x.moveTo(X, v); x.ellipse(X, v, q * .21, q * .54, -s * .5, 0, TAU); } x.fill(); } x.globalAlpha = .28; line(c.d, PEN * .7, .1, .1); });
  }
  if (st === 6) { // doodle
    line('#2b2530', PEN * 1.12); on('source-atop', () => { line('#fffdf8', PEN * .92); }); on('source-atop', () => { x.save(); x.beginPath(); x.strokeStyle = c.b; x.lineWidth = .026; for (let u = -1.4; u < w + 1.4; u += .052) { x.moveTo(u + rnd(u * 9) * .02, .5); x.lineTo(u + .95 + rnd(u * 5) * .02, -1.3); } x.stroke(); x.restore(); line('rgba(43,37,48,1)', 0.0001); });
    const ring = document.createElement('canvas'); ring.width = cv.width; ring.height = cv.height; const r = ring.getContext('2d'); r.setTransform(x.getTransform()); r.lineCap = r.lineJoin = 'round'; r.strokeStyle = '#2b2530'; r.lineWidth = PEN * 1.12; r.stroke(P); r.globalCompositeOperation = 'destination-out'; r.lineWidth = PEN * .94; r.stroke(P);
    x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(ring, 0, 0); x.translate(px * .012, -px * .014); x.rotate(.008); x.drawImage(ring, 0, 0); x.restore();
  }
  if (st === 7) { // clay: rolled between the fingers, never quite even
    const T = trail(d, .02), blob = (color, k, dx = 0, dy = 0) => T.forEach((p, i) => spot(color, p.x + dx, p.y + dy, R * k * (1.14 + Math.sin(i * .23) * .05 + rnd(Math.floor(i / 9)) * .06)));
    blob(c.d, 1); on('source-atop', () => { blob(c.b, .95, -.022, -.03); x.globalAlpha = .55; blob(c.l, .5, -.045, -.06); x.globalAlpha = .55; line('#fff', .03, -.075, -.085); x.globalAlpha = .22; x.strokeStyle = c.d; x.lineWidth = .009; for (let i = 0; i < 3; i++) { const p = T[Math.floor(rnd(i + ch.charCodeAt()) * T.length)]; for (let q = 1; q < 6; q++) { x.beginPath(); x.ellipse(p.x, p.y, q * .018, q * .026, i, .4, 4.8); x.stroke(); } } });
  }
  if (st === 8) { // flowers on a stem
    line(LEAF.d, .05); const T = trail(d, .115); T.forEach((p, i) => { for (const s of [-1, 1]) { x.save(); x.translate(p.x, p.y); x.rotate(p.a + s * 1.1 + rnd(i) * .5); spot(i % 2 ? LEAF.b : LEAF.l, .1, 0, .085, .036); x.restore(); } });
    T.forEach((p, i) => { const f = [c.b, c.l, '#fffdf6', c.b, SUN.b][i % 5], k = .056 + rnd(i + 4) * .016, a0 = rnd(i) * 6; for (const [z, col] of [[1.18, c.d], [1, f]]) for (let j = 0; j < 6; j++) { const a = a0 + j / 6 * TAU; spot(col, p.x + Math.cos(a) * k * 1.12, p.y + Math.sin(a) * k * 1.12 + (z > 1 ? .012 : 0), k * .72 * z, k * .56 * z, a); } spot(f === SUN.b ? c.d : SUN.d, p.x, p.y, k * .55); spot(f === SUN.b ? c.b : SUN.b, p.x - .006, p.y - .008, k * .42); });
  }
  if (st === 9) { // foil balloon
    line(c.d, PEN * 1.34); on('source-atop', () => { line(c.b, PEN * 1.2, -.018, -.022); x.globalAlpha = .5; line(c.d, PEN * .3, .075, .085); x.globalAlpha = .8; line(c.l, PEN * .46, -.03, -.035); x.globalAlpha = .95; line('rgba(255,255,255,.9)', .04, -.07, -.08); x.globalAlpha = .5; line(c.p, .02, .12, .13); });
  }
  return cv;
}

const cache = new Map();
const pick = (v, i) => (Array.isArray(v) ? v[i] : v);
/** A word in a material. The letters are drawn once and then only moved about. */
export function word(text, st, col, px) {
  px = clamp(Math.round(px / 8) * 8, 8, 380); const key = [text, st, col, px].join();
  if (!cache.has(key)) {
    if (cache.size > 15) cache.delete(cache.keys().next().value);
    let x = PEN * .6; const gap = PEN + GAP + (st === 5 || st === 9 ? .06 : st === 8 ? .04 : 0), set = [...text].map((ch, i) => { const w = GLYPHS[ch][1], L = { ch, x, w, at: i, get im() { return (im ??= letter(ch, pick(st, i), COATS[pick(col, i)], px)); } }; let im; x += w + gap; return L; });
    cache.set(key, { set, st, px, width: x - gap + PEN * .6 });
  }
  return cache.get(key);
}
export const measure = text => [...text].reduce((x, ch) => x + GLYPHS[ch][1] + PEN + GAP, PEN * 1.2 - PEN - GAP);

/** Draws a word with its left edge at x and its baseline at y; size is the height of a capital. */
export function write(W, x, y, size, t = 0, shown = () => 1, poke) {
  for (const L of W.set) {
    const k = shown(L.at), idle = calm() ? 0 : Math.sin(t * 1.5 + L.at * .9), p = poke?.[L.at]?.v || 0; if (k <= 0) continue;
    g.save(); g.translate(x + (L.x + L.w / 2) * size, y + idle * size * (W.st === 9 ? .035 : .012) - p * size * .16); g.rotate(idle * (W.st === 9 ? .03 : .012) + p * .14 * (L.at % 2 ? 1 : -1)); g.scale(size * k, size * k * (1 + p * .06)); g.translate(-L.w / 2, 0);
    if (S.wire) { const P = new Path2D(GLYPHS[L.ch][0]); g.strokeStyle = '#a9d4ff'; g.lineCap = 'round'; for (const [w, a] of [[PEN * 1.1, .18], [.012, .95]]) { g.globalAlpha = a; g.lineWidth = w; CanvasRenderingContext2D.prototype.stroke.call(g, P); } g.globalAlpha = 1; for (const q of trail(GLYPHS[L.ch][0], .25)) { g.fillStyle = '#fff'; CanvasRenderingContext2D.prototype.fillRect.call(g, q.x - .014, q.y - .014, .028, .028); } }
    else g.drawImage(L.im, -PAD, -1 - PAD, L.im.width / W.px, L.im.height / W.px);
    g.restore();
  }
}
