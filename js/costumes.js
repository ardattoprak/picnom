/* Hats, things to wear and the seventeen characters. Everything is placed by the measures of the body,
   so each piece fits every style and every age. */
import { say } from './words.js';
import { g, S, TAU, calm, clamp, mix, rnd, layer, paint, ink, within, box, dot, poly, open, curve, ell, arc, quad, round, heart, star, twinkle } from './core.js';
import { mat, COATS, HOT, SUN, SEA, SNOW, RED, STRAW, LEAF, COAL, STEEL, TONE, CLOTH, SMALL } from './materials.js';

const SIDES = [-1, 1], PINK = '#e0447a', SOOT = '#33231f', GOLD = '#ffd34e', GLASS = '#bfe9ff', AMBER = '#ff8a3c', CREAM = '#fffdf6';
const NAVY = TONE('#2b3a67', '#1a2445', '#4d5f96'), PLUM = TONE('#6b4fc0', '#46308c', '#9880e0'), HONEY = TONE('#ffc93c', '#d99a12', '#ffe38a');
const TEAL = TONE('#1fa5a0', '#12736f', '#5fd3cc'), SHELL = TONE('#e23b3b', '#b01f2a', '#ff6a5c'), POND = TONE('#6cc04a', '#3f8f2c', '#a4e07a');
const NIGHT = TONE('#2a2233', '#15101c', '#4a3d5c'), LINEN = TONE('#f3ead6', '#cdbf9f', '#fffaf0'), BRAVE = TONE('#e5484d', '#b22a35', '#ff7a7a');
const DUSK = TONE('#27306b', '#171d47', '#4a56a0'), MINT = TONE('#5fe3c0', '#2fb292', '#b6f7e4'), RUSH = TONE('#18b6c9', '#0e8796', '#6fe0ea');
const GRAPE = TONE('#8e5bd6', '#6a3fb0', '#b794f0'), BISCUIT = TONE('#e3a85f', '#b97a36', '#f5cf95'), BLACK = TONE(SOOT, '#1d1210', '#5a443c');
const ICE = TONE('#9fe3f7', '#5bb8dc', '#dcf7ff');
const pen = c => (S.st === 6 ? '#2b2530' : c);
const plain = f => { const w = S.wool; S.wool = null; f(); S.wool = w; };

/* ---------- hats ---------- */
export const HATS = ['None', 'Beret', 'Straw hat', 'Party hat', 'Crown', 'Daisy', 'Bow', 'Chef hat', 'Cap', 'Beanie', 'Sprout', 'Pirate hat', 'Headphones', 'Top hat', 'Propeller cap', 'Viking helmet', 'Halo', 'Tiara'].map(q => say(q));
const o = CLOTH;
const hats = {
  1(d) { const c = d.col === 1 ? SEA : RED; g.rotate(-.12); ink(open([[.04, -.28], [.09, -.45]]), c.d, .07); mat(curve([[-.62, .05], [-.52, -.2], [-.05, -.36], [.5, -.24], [.7, -.02], [.4, .1], [-.3, .13]]), [0, -.12, .68, .25], c, o); },
  2() { mat(ell(0, .05, .98, .19), [0, .05, .98, .19], STRAW, o); mat(curve([[-.46, .04], [-.4, -.34], [0, -.5], [.4, -.34], [.46, .04], [0, .13]]), [0, -.2, .46, .33], STRAW, o); ink(quad(-.46, -.04, 0, .12, .46, -.04), pen(PINK), .13, 'butt'); },
  3(d) {
    const cone = poly([[-.36, .1], [0, -.84], [.36, .1]]); mat(cone, [0, -.36, .36, .48], d.col === 3 ? HOT : COATS[3], o);
    within(cone, () => { for (const y of [-.55, -.28, 0]) ink(open([[-.5, y + .12], [.5, y - .1]]), CREAM, .08); }); mat(ell(0, -.86, .13, .13), [0, -.86, .13, .13], SUN, o);
  },
  4() {
    mat(poly([[-.44, .1], [-.5, -.38], [-.23, -.14], [0, -.5], [.23, -.14], [.5, -.38], [.44, .1]]), [0, -.18, .5, .32], SUN, o);
    for (const [x, y, f] of [[-.24, -.01, PINK], [0, -.04, '#1f56bd'], [.24, -.01, PINK], [-.5, -.4, '#fff6d6'], [0, -.53, '#fff6d6'], [.5, -.4, '#fff6d6']]) dot(f, x, y, .055);
  },
  5() { g.translate(.3, 0); g.rotate(.15); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, x = Math.cos(a) * .2, y = Math.sin(a) * .2; mat(ell(x, y, .15, .08, a), [x, y, .15, .1], SNOW, { ...o, thin: 1 }); } mat(ell(0, 0, .13, .13), [0, 0, .13, .13], SUN, o); },
  6(d) { g.translate(.26, -.02); g.rotate(.16); const c = d.col === 1 ? SEA : HOT; for (const s of SIDES) mat(curve([[s * .04, 0], [s * .36, -.25], [s * .44, 0], [s * .36, .22]]), [s * .24, 0, .22, .25], c, o); mat(ell(0, 0, .1, .12), [0, 0, .1, .12], { ...c, b: c.d }, o); },
  7() { for (const [x, y, r] of [[-.34, -.42, .27], [.34, -.42, .27], [0, -.56, .32]]) mat(ell(x, y, r, r * .9), [x, y, r, r], SNOW, o); mat(poly([[-.42, .08], [-.46, -.34], [.46, -.34], [.42, .08]]), [0, -.13, .46, .22], SNOW, o); },
  8(d) {
    const c = d.col === 3 || d.col === 9 ? RED : SEA; mat(curve([[-.52, .08], [-.46, -.26], [0, -.44], [.44, -.26], [.5, .08], [0, .12]]), [0, -.16, .52, .28], c, o);
    mat(curve([[.1, -.03], [.56, -.06], [.98, .1], [.62, .17], [.12, .14]]), [.55, .05, .42, .12], { ...c, b: c.l, d: c.b, l: c.p }, o); dot(CREAM, -.02, -.16, .12); paint(heart(-.02, -.16, .06), c.b); dot(c.d, 0, -.45, .05);
  },
  9(d) {
    const c = d.col === 1 ? COATS[9] : HOT; mat(ell(0, -.6, .15, .15), [0, -.6, .15, .15], SNOW, o); mat(curve([[-.52, 0], [-.44, -.34], [0, -.52], [.44, -.34], [.52, 0], [0, .06]]), [0, -.22, .52, .3], c, o);
    for (const x of [-.26, 0, .26]) ink(quad(x * 1.2, -.08, x * 1.1, -.34, x * .3, -.47), c.d, .035); mat(round(-.57, -.1, 1.14, .22, .1), [0, .01, .57, .11], SNOW, o);
  },
  10() { ink(quad(0, .06, -.04, -.14, .02, -.32), LEAF.d, .07); for (const k of SIDES) { mat(curve([[.02, -.3], [k * .2, -.52], [k * .5, -.5], [k * .36, -.28]]), [k * .25, -.4, .26, .14], LEAF, o); ink(open([[.02 + k * .05, -.32], [k * .32, -.43]]), LEAF.l, .025); } },
  11() {
    mat(curve([[-.92, .02], [-.56, -.24], [-.3, -.52], [0, -.62], [.3, -.52], [.56, -.24], [.92, .02], [.45, .02], [0, .13], [-.45, .02]]), [0, -.24, .9, .38], COAL, o);
    ink(() => { g.moveTo(-.8, -.02); g.quadraticCurveTo(-.4, -.04, 0, .05); g.quadraticCurveTo(.4, -.04, .8, -.02); }, '#f3c23c', .055); dot(CREAM, 0, -.31, .14, .13); paint(round(-.075, -.23, .15, .1, .03), CREAM); for (const k of SIDES) dot('#241f36', k * .055, -.3, .035);
  },
  12(d) { ink(arc(0, .34, .76, .62, 0, Math.PI, TAU), '#3a3550', .13); ink(arc(0, .34, .76, .62, 0, Math.PI + .5, TAU - .5), '#7c72a8', .05); for (const k of SIDES) { mat(ell(k * .8, .42, .2, .29), [k * .8, .42, .2, .29], d.col === 1 ? SEA : HOT, o); dot(CREAM, k * .82, .42, .085, .13); } },
  13() {
    mat(poly([[-.4, .04], [-.44, -.72], [.44, -.72], [.4, .04]]), [0, -.34, .44, .4], COAL, o); mat(ell(0, -.72, .44, .09), [0, -.72, .44, .09], { ...COAL, b: COAL.l, d: COAL.b }, o);
    paint(poly([[-.408, -.06], [-.42, -.24], [.42, -.24], [.408, -.06]]), RED.b); mat(ell(0, .05, .76, .13), [0, .05, .76, .13], COAL, o);
  },
  14(d, s) {
    const dome = curve([[-.5, .08], [-.44, -.24], [0, -.42], [.44, -.24], [.5, .08], [0, .12]]); mat(dome, [0, -.15, .5, .27], SUN, o);
    within(dome, () => { for (const [x, c] of [[-.4, RED.b], [.4, SEA.b]]) paint(curve([[0, -.46], [x * .5, .2], [x * 1.5, .2], [x * 1.3, -.3]]), c); });
    ink(open([[0, -.4], [0, -.62]]), '#8794a5', .06); const w = calm() ? 1 : Math.cos(s.t * 9); for (const [k, c] of [[-1, RED], [1, SEA]]) mat(ell(k * .28 * w, -.65, .29 * Math.abs(w) + .02, .09, -.12), [k * .28 * w, -.65, .29, .09], c, o); dot('#ffe585', 0, -.65, .07);
  },
  15() {
    for (const k of SIDES) mat(curve([[k * .4, -.02], [k * .78, -.12], [k * .86, -.56], [k * 1.04, -.2], [k * .86, .12], [k * .46, .16]]), [k * .72, -.12, .32, .36], SNOW, o);
    mat(curve([[-.54, .1], [-.46, -.3], [0, -.52], [.46, -.3], [.54, .1], [0, .14]]), [0, -.2, .54, .32], STEEL, o); mat(round(-.58, -.06, 1.16, .19, .06), [0, .03, .58, .1], SUN, o); paint(round(-.065, -.48, .13, .5, .05), SUN.b); for (const x of [-.4, -.2, 0, .2, .4]) dot(SUN.d, x, .035, .035);
  },
  16() { ink(ell(0, -.5, .56, .17), 'rgba(255,232,138,.4)', .26); ink(ell(0, -.5, .56, .17), '#d99a12', .13); ink(ell(0, -.515, .56, .17), '#ffd84d', .1); ink(arc(0, -.53, .56, .17, 0, Math.PI + .4, Math.PI + 1.5), '#fffbe0', .045); },
  17() {
    mat(curve([[-.62, .12], [-.66, -.12], [-.42, -.06], [-.3, -.36], [-.12, -.14], [0, -.62], [.12, -.14], [.3, -.36], [.42, -.06], [.66, -.12], [.62, .12], [0, .17]]), [0, -.16, .62, .32], STEEL, o);
    for (const [x, y, k] of [[0, -.36, 1.35], [-.3, -.18, .85], [.3, -.18, .85], [-.54, -.02, .6], [.54, -.02, .6], [0, .03, .7]]) {
      const r = .15 * k, gem = poly([[x - r, y - r * .3], [x - r * .5, y - r * .85], [x + r * .5, y - r * .85], [x + r, y - r * .3], [x, y + r]]);
      paint(gem, ICE.b); paint(poly([[x - r, y - r * .3], [x - r * .5, y - r * .85], [x, y - r * .3]]), ICE.l); paint(poly([[x + r * .35, y - r * .3], [x + r, y - r * .3], [x, y + r]]), ICE.d); ink(gem, pen('#fff'), .022);
    }
    for (const [x, y, r] of [[.17, -.66, .1], [-.5, -.36, .075], [.56, -.38, .06]]) twinkle(x, y, r);
  },
};
export const hat = (d, f, s) => d.hat && plain(() => layer(() => { g.translate(0, f.top + .08); g.scale(f.hw / .55, f.hw / .55); hats[d.hat](d, s); }));

/* ---------- things to wear ---------- */
export const EXTRAS = ['None', 'Scarf', 'Glasses', 'Heart glasses', 'Bow tie', 'Bib', 'Sunglasses', 'Medal', 'Cape', 'Butterfly wings', 'Flower garland', 'Angel wings'].map(q => say(q));
export const wearBehind = (d, f, s) => plain(() => {
  const n = Math.max(f.nw, .46), y = f.ny, beat = calm() ? 0 : Math.sin(s.t * 2.6) * .07;
  if (d.acc === 8) cape(f, s, d.col === 1 ? SEA : RED);
  if (d.acc === 9) for (const k of SIDES) for (const [dx, dy, rx, ry, turn, c] of [[.36, .3, .38, .3, .55, COATS[5]], [.48, -.32, .6, .42, -.62, HOT]]) {
    const x = k * n * .8, a = k * (turn + beat), v = y + dy + (turn < 0 ? -.12 : .08);
    mat(ell(x + k * dx, y + dy, rx, ry, a), [x + k * dx, y + dy, rx, Math.max(ry, .36)], c, o); dot('#ffe27a', x + k * (dx + rx * .3), v, rx * .34, ry * .36, a); dot(CREAM, x + k * (dx + rx * .3), v, rx * .15, ry * .16, a);
  }
  if (d.acc === 11) for (const k of SIDES) {
    for (let i = 4; i >= 0; i--) { const a = -.98 + i * .4 - beat * (1 - i * .15), L = [.62, .6, .52, .42, .32][i], x = k * (n * .72 + Math.cos(a) * L), v = y + .02 + i * .05 + Math.sin(a) * L; mat(ell(x, v, L, .165, k * a), [x, v, L, .3], TONE('#ffffff', '#c9d6ee', '#ffffff'), o); }
    paint(ell(k * (n * .72 + .12), y, .2, .26), '#fff');
  }
});
export const wear = (d, f, s) => plain(() => {
  const y = f.ny, n = f.nw;
  if (d.acc === 1) {
    const c = d.col === 3 ? RED : SEA, tx = n * .45; mat(poly([[tx - .12, y + .06], [tx + .13, y + .03], [tx + .2 + s.lean * .1, y + .56], [tx - .07 + s.lean * .1, y + .6]]), [tx, y + .3, .16, .3], c, o);
    mat(() => { g.moveTo(-n - .03, y - .1); g.quadraticCurveTo(0, y + .12, n + .03, y - .1); g.lineTo(n + .04, y + .1); g.quadraticCurveTo(0, y + .36, -n - .04, y + .1); g.closePath(); }, [0, y + .03, n, .2], c, o);
  }
  if (d.acc === 4) { const c = d.col === 1 ? SEA : RED; for (const k of SIDES) mat(poly([[0, y + .08], [k * .32, y - .09], [k * .32, y + .25]]), [k * .18, y + .08, .17, .18], c, o); mat(ell(0, y + .08, .08, .1), [0, y + .08, .08, .1], { ...c, b: c.d }, o); }
  if (d.acc === 5) { const b = Math.min(n * .62, .52); ink(quad(-n, y - .12, 0, y + .04, n, y - .12), PINK, .05); mat(curve([[-b, y - .04], [0, y + .02], [b, y - .04], [b * .86, y + .32], [0, y + .5], [-b * .86, y + .32]]), [0, y + .22, b, .28], SNOW, o); paint(heart(0, y + .24, .1), PINK); }
  if (d.acc === 7) { const c = d.col === 3 ? RED : SEA, w = Math.min(n * .55, .4); for (const k of SIDES) paint(poly([[k * w, y - .12], [k * (w - .17), y - .08], [k * -.04, y + .34], [k * .1, y + .36]]), k < 0 ? c.b : c.d); mat(ell(0, y + .42, .2, .2), [0, y + .42, .2, .2], SUN, o); paint(star(0, y + .42, .12), '#fff6d6'); }
  if (d.acc === 8) { ink(quad(-n * .95, y - .12, 0, y + .12, n * .95, y - .12), (d.col === 1 ? SEA : RED).d, .09); mat(ell(0, y + .01, .12, .12), [0, y + .01, .12, .12], SUN, o); }
  if (d.acc === 10) { const N = n < .4 ? 5 : 9; for (let i = 0; i < N; i++) { const t = i / (N - 1), x = mix(-n, n, t) * 1.02, v = y - .1 + Math.sin(t * Math.PI) * .24, c = ['#ff5c8a', GOLD, CREAM, '#ff8a5c', '#b48cf2'][i % 5]; for (let q = 0; q < 5; q++) { const a = q / 5 * TAU + i; dot(c, x + Math.cos(a) * .075, v + Math.sin(a) * .075, .07); } dot(i % 5 === 1 ? '#ff8a5c' : '#ffe27a', x, v, .05); } }
});
export const glasses = (d, f) => {
  if (d.acc === 2 || d.acc === 3) {
    const r = f.er * 1.42, c = d.acc === 2 ? '#3a1f14' : '#c8264f', q = f.ex - r;
    for (const k of SIDES) { const lens = d.acc === 2 ? arc(k * f.ex, f.ey, r, r, 0, 0, TAU) : heart(k * f.ex, f.ey + .02, r * 1.22); if (d.acc === 3) paint(lens, 'rgba(255,92,138,.38)'); ink(lens, c, .05); }
    if (q > 0) ink(quad(-q, f.ey, 0, f.ey - .06, q, f.ey), c, .05);
  }
  if (d.acc === 6) {
    const r = f.er * 1.4, y = f.ey;
    for (const k of SIDES) { const x = k * f.ex, lens = curve([[x - r, y - r * .72], [x + r, y - r * .72], [x + r * .92, y + r * .35], [x, y + r * .86], [x - r * .92, y + r * .35]]); paint(lens, '#241f36'); within(lens, () => { ink(open([[x - r * .9, y + r * .5], [x + r * .1, y - r]]), 'rgba(255,255,255,.32)', r * .3); ink(open([[x - r * .25, y + r * .6], [x + r * .55, y - r * .7]]), 'rgba(255,255,255,.2)', r * .12); }); ink(lens, '#3a3550', .045); }
    ink(open([[-f.ex + r * .7, y - r * .62], [f.ex - r * .7, y - r * .62]]), '#3a3550', .075);
  }
};

/* ---------- characters ---------- */
export const CAST = ['None', 'Snow day', 'Astronaut', 'Bee', 'Mushroom', 'Pirate', 'Wizard', 'Knight', 'Diver', 'Ladybug', 'Frog', 'Vampire', 'Ghost', 'Mummy', 'Captain Nom', 'Midnight Snack', 'Tin Tummy', 'Quick Bite'].map(q => say(q));
/** no room for long ears; brings feelers of its own */
export const COVERS = [2, 7, 16, 12, 10], FEELERS = [3, 9];

const band = (y0, y1, sag, w) => () => { g.moveTo(-w, y0); g.quadraticCurveTo(0, y0 + sag, w, y0); g.lineTo(w, y1); g.quadraticCurveTo(0, y1 + sag, -w, y1); g.closePath(); };
const collar = (f, c, deep = .03) => mat(band(f.ny - .12, f.ny + deep, .22, f.nw + .03), [0, f.ny, f.nw, .16], c, o);
const wide = f => Math.max(f.nw, .46), width = f => Math.max(...f.pts.map(p => p[0]));
function cape(f, s, c, waves) {
  const n = wide(f), y = f.ny, hem = Math.min(-.02, y + 1.1), sway = s.lean * .12, top = Math.min(y - .16, hem - .75), m = mix(top, hem, .45);
  const e = [[-n * .7, top], [n * .7, top], [n + .17, m], [n + .36 + sway, hem]];
  if (waves) for (const i of [2, 1, 0, -1, -2]) e.push([i / 3 * (n + .36) + sway, hem + (i % 2 ? .03 : -.16)]); else e.push([0, hem + .03]);
  e.push([-n - .36 + sway, hem], [-n - .17, m]); mat(curve(e), [0, (top + hem) / 2, n + .36, (hem - top) / 2 + .1], c, o);
}
const tank = (f, c, dx, dy) => { const n = wide(f) + dx, y = f.ny - dy, h = Math.min(.8, -f.ny + .2); mat(round(-n, y, n * 2, h, .2), [0, y + h / 2, n, h / 2], c, o); };

const behind = {
  2: f => tank(f, STEEL, .2, .26),
  3(f, s) { const n = wide(f), y = f.ny, beat = calm() ? 0 : Math.sin(s.t * 22) * .1; for (const k of SIDES) for (const [dy, rx, ry, a] of [[-.34, .46, .27, -.5], [.02, .34, .2, .15]]) { const w = ell(k * (n + rx * .6), y + dy, rx, ry, k * (a + beat)); paint(w, S.st === 3 ? '#e2f4fc' : 'rgba(226,244,252,.88)'); ink(w, pen('#9ccbe0'), .035); } },
  6: (f, s) => cape(f, s, PLUM), 8: f => tank(f, SUN, .17, .3),
  11(f, s) { cape(f, s, NIGHT); const n = wide(f), y = f.ny; for (const k of SIDES) mat(poly([[k * n * .45, y - .02], [k * (n + .4), y - .7], [k * (n + .22), y + .14]]), [k * n, y - .3, .34, .44], BRAVE, o); },
  12: (f, s) => cape(f, s, SNOW, true), 14: (f, s) => cape(f, s, GRAPE),
  16(f) { const n = wide(f), y = f.ny; for (const k of SIDES) mat(ell(k * (n + .1), y - .04, .26, .18), [k * (n + .1), y - .04, .26, .18], STEEL, o); },
};
const body = {
  1(d, f, s) {
    const n = f.nw, y = f.ny, x = -n * .45, w = s.lean * .1, end = Math.min(y + .6, -.02), b = band(y - .1, y + .1, .24, n + .03);
    mat(poly([[x - .13, y + .03], [x + .12, y + .06], [x + .07 + w, end], [x - .2 + w, end - .04]]), [x, (y + end) / 2, .16, (end - y) / 2], LEAF, o); mat(b, [0, y + .03, n, .2], LEAF, o);
    within(b, () => { for (let i = -4; i < 5; i++) ink(open([[i * .24 - .06, y - .2], [i * .24 + .06, y + .4]]), CREAM, .07); });
  },
  2(d, f) { const n = f.nw, y = f.ny; mat(band(y - .12, y + .14, .24, n + .05), [0, y + .03, n, .22], SNOW, o); ink(quad(-n - .05, y + .13, 0, y + .37, n + .05, y + .13), AMBER, .06, 'butt'); if (y < -.6) paint(heart(n * .62, y + .42, .1), PINK); },
  3(d, f, s, out) {
    const y = f.ny, low = -y, w = width(f) + .4; if (d.st === 8) return ink(open([[-.52, -.38], [.52, -.38]]), SOOT, .13);
    within(out, () => { for (const [a, b, c] of [[0, .24, HONEY], [.24, .5, BLACK], [.5, .75, HONEY], [.75, 1.1, BLACK]]) { const A = y + .12 + low * a, B = y + .12 + low * b; mat(band(A, B, .1, w), [0, (A + B) / 2, w, (B - A) / 2 + .05], c, o); } });
  },
  4(d, f) { const n = f.nw, y = f.ny; for (const i of [-2, 2, -1, 1, 0]) { const u = i * n * .42, v = Math.min(y + .1, -.33) - Math.abs(i) * .045; mat(curve([[u - .2, v - .1], [u + .2, v - .1], [u + .13, v + .16], [u, v + .32], [u - .13, v + .16]]), [u, v + .08, .2, .22], LEAF, o); } },
  5(d, f) { const n = f.nw, y = f.ny; mat(poly([[-n * .66, y - .02], [n * .66, y - .02], [.05, Math.min(y + .5, -.02)]]), [0, y + .2, n * .6, .28], RED, o); mat(band(y - .12, y + .03, .22, n + .03), [0, y, n, .16], RED, o); for (const [u, v] of [[-.3, .12], [.02, .16], [.32, .12]]) dot(CREAM, u * n, y + v, .035); },
  6(d, f) { const n = f.nw, y = f.ny; mat(band(y - .13, y + .02, .22, n + .04), [0, y, n, .16], PLUM, o); mat(star(0, y + .12, .19), [0, y + .12, .19, .19], SUN, o); },
  7(d, f) {
    collar(f, STEEL, .1); const v = f.ny + .22; if (f.ny >= -.5) return;
    mat(() => { g.moveTo(-.18, v); g.lineTo(.18, v); g.lineTo(.18, v + .16); g.quadraticCurveTo(.16, v + .31, 0, v + .4); g.quadraticCurveTo(-.16, v + .31, -.18, v + .16); g.closePath(); }, [0, v + .2, .18, .2], SEA, o); paint(heart(0, v + .17, .085), CREAM);
  },
  8(d, f) { collar(f, TEAL); const n = f.nw, y = f.ny; ink(quad(-n - .03, y + .07, 0, y + .29, n + .03, y + .07), GOLD, .05, 'butt'); },
  9(d, f, s, out) {
    const y = f.ny, low = -y, W = width(f), w = W + .4, top = y + .1; if (d.st === 8) return ink(open([[-.52, -.38], [.52, -.38]]), SHELL.b, .15);
    within(out, () => { mat(band(top, .3, .12, w), [0, (top + .3) / 2, w, (.3 - top) / 2], SHELL, o); ink(open([[0, top + .07], [0, .2]]), SOOT, .05, 'butt'); const z = clamp(low + .25, .5, 1); for (const [u, v, r] of [[.34, .34, .13], [.72, .5, .11], [.4, .78, .12], [.8, .9, .09]]) for (const k of SIDES) dot(SOOT, k * u * W, top + .04 + (low - .1) * v, r * z); });
  },
  10(d, f) { collar(f, POND); const u = f.nw * .5, v = f.ny + .06; paint(star(u, v, .12), '#ff9ac1'); dot(GOLD, u, v, .04); },
  11(d, f) { collar(f, SNOW, .02); const v = f.ny + .1; for (const k of SIDES) mat(poly([[0, v], [k * .26, v - .13], [k * .26, v + .15]]), [k * .13, v, .13, .14], RED, o); dot(GOLD, 0, v, .06); },
  12: (d, f) => collar(f, SNOW, .08),
  13(d, f, s, out) {
    const y = f.ny, low = -y, w = width(f) + .4; if (d.st === 8) return ink(open([[-.52, -.38], [.52, -.38]]), LINEN.b, .15);
    within(out, () => { for (let i = 0; i < 4; i++) { const a = y + .06 + low * i * .26, b = a + low * .17 + .02, t = i % 2 ? -.08 : .1; mat(poly([[-w, a + t], [w, a - t], [w, b - t], [-w, b + t]]), [0, (a + b) / 2, w, (b - a) / 2 + .12], LINEN, o); ink(open([[-w, b + t], [w, b - t]]), LINEN.d, .03, 'butt'); } });
  },
  14(d, f) { collar(f, MINT); const v = Math.min(f.ny + .36, -.22); mat(ell(0, v, .2, .2), [0, v, .2, .2], BISCUIT, o); for (const [x, y, r] of [[-.08, -.06, .035], [.05, .07, .04], [-.07, .09, .028], [.02, -.1, .026]]) dot(SOOT, x, v + y, r); dot(COATS[d.col].b, .17, v - .15, .095); },
  15(d, f) { collar(f, DUSK); dot(GOLD, 0, f.ny + .1, .1); dot(DUSK.b, .05, f.ny + .08, .085); },
  16(d, f, s) { const n = f.nw, y = f.ny, v = Math.min(y + .36, -.2), k = calm() ? 1 : 1 + Math.sin(s.t * 3) * .07; mat(band(y - .13, y + .16, .24, n + .05), [0, y + .02, n, .24], STEEL, o); dot(STEEL.d, 0, v, .19); dot(MINT.b, 0, v, .15 * k); dot(MINT.l, 0, v, .09 * k); dot('#fff', 0, v, .04); },
  17(d, f, s) { const y = f.ny, x = f.nw * .5, w = calm() ? .02 : Math.sin(s.t * 9) * .05; mat(curve([[x, y - .06], [x + .42, y - .22 + w], [x + .82, y - .14 - w], [x + .86, y + .02 - w], [x + .42, y - .04 + w], [x + .04, y + .14]]), [x + .44, y - .04, .46, .2], RUSH, o); collar(f, RUSH); },
};
const face = {
  5(d, f) {
    const x = f.ex, y = f.ey, r = f.er * 1.28; ink(quad(-f.hw * 1.15, f.top + .3, 0, y - r * .9, x + r * .4, y - r * .5), SOOT, .05); ink(open([[x + r * .5, y], [x + r + .34, y + .1]]), SOOT, .05);
    paint(() => { g.moveTo(x - r, y - r * .72); g.quadraticCurveTo(x, y - r * 1.05, x + r, y - r * .72); g.bezierCurveTo(x + r * 1.02, y + r * .7, x + r * .4, y + r * 1.08, x, y + r * 1.08); g.bezierCurveTo(x - r * .4, y + r * 1.08, x - r * 1.02, y + r * .7, x - r, y - r * .72); }, SOOT); paint(heart(x, y, r * .42), CREAM);
  },
  8(d, f) {
    const x = f.ex, y = f.ey, r = f.er, w = x + r * 1.55, h = r * 1.5, u = w + .13, pane = round(-w, y - h, w * 2, h * 2, h * .7); for (const k of SIDES) ink(open([[k * w, y], [k * (w + .2), y - .02]]), SOOT, .08, 'butt');
    ink(open([[u, y + h * .8], [u, f.top - .26]]), AMBER, .1); ink(open([[u, f.top - .3], [u, f.top - .4]]), BRAVE.b, .1); if (S.st !== 3) paint(pane, 'rgba(191,233,255,.26)'); ink(pane, pen(TEAL.b), .075); ink(arc(-x, y, r * 1.2, r * 1.2, 0, 3.5, 4.3), 'rgba(255,255,255,.75)', .05);
  },
  11(d, f, s) { if (s.m < .12) for (const k of SIDES) paint(poly([[k * .05, f.my + .035], [k * .15, f.my + .035], [k * .1, f.my + .15]]), CREAM); },
  15(d, f) {
    const x = f.ex, y = f.ey, r = f.er, w = x + r * 1.7, h = r * 1.32;
    paint(() => { g.moveTo(-w, y - h * .5); g.quadraticCurveTo(-x, y - h * 1.3, 0, y - h * .72); g.quadraticCurveTo(x, y - h * 1.3, w, y - h * .5); g.quadraticCurveTo(w + r * .3, y + h * .6, x, y + h); g.quadraticCurveTo(x * .3, y + h, 0, y + h * .4); g.quadraticCurveTo(-x * .3, y + h, -x, y + h); g.quadraticCurveTo(-w - r * .3, y + h * .6, -w, y - h * .5); g.closePath(); for (const k of SIDES) { g.moveTo(k * x + r * 1.07, y); g.arc(k * x, y, r * 1.07, 0, TAU); } }, DUSK.b, 'evenodd');
  },
};
const dome = t => curve([[-.64, .08], [-.62, -.3 * t], [-.34, -.6 * t], [0, -.68 * t], [.34, -.6 * t], [.62, -.3 * t], [.64, .08], [0, 0]]);
const cap = t => curve([[-.63, .1], [-.58, -.6 * t], [0, -t], [.58, -.6 * t], [.63, .1], [0, 0]]);
const head = {
  1() { mat(curve([[-.58, .02], [-.53, -.36], [0, -.62], [.53, -.36], [.58, .02], [0, .1]]), [0, -.26, .58, .36], RED, o); for (const [x, y] of [[-.3, -.3], [.02, -.4], [.33, -.28]]) paint(star(x, y, .09), CREAM); mat(round(-.67, -.13, 1.34, .26, .13), [0, 0, .67, .13], SNOW, o); mat(ell(0, -.68, .18, .18), [0, -.68, .18, .18], SNOW, o); },
  3() { mat(curve([[-.6, .06], [-.5, -.12], [0, -.2], [.5, -.12], [.6, .06], [0, -.05]]), [0, -.06, .6, .13], HONEY, o); for (const k of SIDES) { ink(quad(k * .24, -.14, k * .24, -.42, k * .4, -.48), SOOT, .06); mat(ell(k * .42, -.5, .12, .12), [k * .42, -.5, .12, .12], BLACK, o); } },
  4() {
    mat(ell(0, .08, .8, .16), [0, .08, .8, .16], TONE('#ffeccb', '#e5c594', '#fff8e6'), o); const c = curve([[-.98, .06], [-.86, -.36], [-.44, -.68], [0, -.78], [.44, -.68], [.86, -.36], [.98, .06], [.5, .05], [0, .02], [-.5, .05]]); mat(c, [0, -.34, .98, .44], RED, o);
    within(c, () => { for (const [x, y, r] of [[-.02, -.42, .17], [-.52, -.3, .13], [.5, -.34, .14], [-.86, -.05, .1], [.84, -.04, .1], [.24, -.1, .09], [-.24, -.07, .08], [-.3, -.62, .08], [.32, -.64, .08]]) paint(ell(x, y, r, r * .88), CREAM); });
  },
  5() { const h = curve([[-.94, -.02], [-.78, -.3], [-.4, -.34], [0, -.62], [.4, -.34], [.78, -.3], [.94, -.02], [.5, .06], [0, .02], [-.5, .06]]); mat(h, [0, -.26, .94, .36], NAVY, o); ink(h, pen('#f0c25c'), .055); for (const k of SIDES) ink(open([[-.17 * k, -.06], [.17 * k, -.24]]), CREAM, .055); paint(heart(0, -.27, .15), CREAM); },
  6() {
    mat(ell(0, .05, .92, .17), [0, .05, .92, .17], PLUM, o); const c = curve([[-.5, .04], [-.34, -.42], [-.12, -.84], [.2, -1.08], [.42, -.94], [.22, -.86], [.3, -.5], [.5, .04], [0, .12]]); mat(c, [0, -.45, .5, .58], PLUM, o);
    within(c, () => ink(quad(-.56, -.05, 0, .1, .56, -.05), GOLD, .13, 'butt')); for (const [x, y, r, a] of [[-.12, -.34, .1, .2], [.16, -.62, .08, -.2], [.24, -.2, .06, 0]]) paint(star(x, y, r, a), '#ffe889');
  },
  7() { mat(curve([[0, -.6], [-.14, -.9], [.1, -1.12], [.44, -1], [.54, -.74], [.3, -.8], [.14, -.62]]), [.2, -.86, .36, .28], BRAVE, o); mat(dome(1), [0, -.3, .64, .4], STEEL, o); ink(open([[0, -.64], [0, -.04]]), STEEL.d, .05, 'butt'); mat(round(-.7, -.06, 1.4, .2, .1), [0, .04, .7, .1], STEEL, o); for (const u of [-.44, 0, .44]) dot(STEEL.d, u, .04, .035); },
  9() { mat(cap(.2), [0, -.04, .63, .14], BLACK, o); for (const k of SIDES) { ink(quad(k * .2, -.14, k * .2, -.36, k * .34, -.42), SOOT, .055); dot(SOOT, k * .36, -.44, .085); } },
  10() { mat(cap(.3), [0, -.1, .63, .2], POND, o); for (const k of SIDES) { mat(ell(k * .34, -.34, .25, .25), [k * .34, -.34, .25, .25], POND, o); dot(CREAM, k * .34, -.36, .17); dot(SOOT, k * .34, -.36, .09); dot('#fff', k * .34 + .035, -.4, .03); } },
  11() { mat(curve([[-.63, .1], [-.6, -.2], [-.3, -.38], [0, -.42], [.3, -.38], [.6, -.2], [.63, .1], [.3, -.02], [0, 0], [-.3, -.02]]), [0, -.16, .63, .28], NIGHT, o); paint(poly([[-.2, -.03], [.2, -.03], [0, .24]]), NIGHT.b); ink(arc(0, -.04, .44, .3, 0, 3.7, 4.5), NIGHT.l, .05); },
  12() { mat(curve([[-.66, .1], [-.6, -.3], [-.22, -.56], [.14, -.62], [.4, -.88], [.64, -.8], [.5, -.62], [.56, -.3], [.66, .1], [0, 0]]), [0, -.36, .66, .5], SNOW, o); },
  13(s) { const w = s.lean * .1, c = cap(.36); mat(poly([[.5, -.04], [.7, 0], [.8 + w, .4], [.66 + w, .38]]), [.66, .18, .16, .24], LINEN, o); mat(c, [0, -.13, .64, .24], LINEN, o); within(c, () => { for (const v of [-.22, -.08]) ink(quad(-.7, v + .12, 0, v - .1, .7, v + .16), LINEN.d, .03, 'butt'); }); },
  14() { mat(curve([[-.14, .06], [-.2, -.22], [.04, -.42], [.32, -.32], [.26, -.14], [.12, -.22], [.1, .05]]), [.05, -.18, .26, .24], SUN, o); },
  15(s) { const w = s.lean * .1; for (const [v, L] of [[0, .5], [.13, .36]]) mat(poly([[.52, v - .04], [.6, v + .08], [.6 + L, v + .3 + w], [.56 + L, v + .12 + w]]), [.56 + L / 2, v + .12, L / 2 + .06, .2], DUSK, o); mat(curve([[-.62, .12], [-.57, -.04], [0, -.14], [.57, -.04], [.62, .12], [0, .02]]), [0, 0, .62, .14], DUSK, o); },
  16() { mat(curve([[-.1, -.46], [.06, -.78], [.16, -1], [.3, -.7], [.34, -.46]]), [.12, -.72, .22, .28], MINT, o); const h = dome(.9); mat(h, [0, -.28, .64, .36], STEEL, o); within(h, () => ink(quad(-.7, -.12, 0, .02, .7, -.12), MINT.b, .1, 'butt')); for (const k of SIDES) mat(ell(k * .66, 0, .13, .13), [k * .66, 0, .13, .13], MINT, o); },
  17() { ink(quad(-.62, .1, 0, -.1, .62, .1), SOOT, .09, 'butt'); ink(open([[-.08, -.03], [.08, -.03]]), AMBER, .08, 'butt'); for (const k of SIDES) { dot(AMBER, k * .25, -.03, .21); dot(GLASS, k * .25, -.03, .15); ink(arc(k * .25, -.03, .1, .1, 0, 3.6, 4.4), 'rgba(255,255,255,.9)', .04); } },
};
/** A glass bubble. It lifts when the mouth opens, or the photo could not get in. */
function helmet(f, s) {
  const b = f.ny + .12, t = f.top - .24, ry = (b - t) / 2, y = (t + b) / 2 - s.m * .62, rx = Math.max(Math.max(f.nw, .6) + .14, ry * .98), stem = y - ry, bubble = arc(0, y, rx, ry, 0, 0, TAU);
  if (S.st === 3) ink(bubble, '#bfe3f5', .09); else { paint(bubble, 'rgba(223,243,255,.09)'); ink(bubble, pen('rgba(255,255,255,.92)'), .065); }
  ink(arc(0, y, rx * .84, ry * .84, 0, 3.5, 4.25), 'rgba(255,255,255,.8)', .08); dot('rgba(255,255,255,.8)', -rx * .24, y - ry * .82, .045); ink(open([[0, stem], [0, stem - .16]]), pen('#b9c4d0'), .05); mat(ell(0, stem - .22, .09, .09), [0, stem - .22, .09, .09], RED, o);
}
export const costume = {
  behind: (d, f, s) => plain(() => behind[d.cos]?.(f, s)),
  body: (d, f, s, out) => plain(() => body[d.cos]?.(d, f, s, out)),
  face: (d, f, s) => plain(() => face[d.cos]?.(d, f, s)),
  head: (d, f, s) => plain(() => (d.cos === 2 ? helmet(f, s) : head[d.cos] && layer(() => { g.translate(0, f.top + .08); g.scale(f.hw / .55, f.hw / .55); head[d.cos](s); }))),
};
export const EXTRA_INKS = [SOOT, GOLD, GLASS, AMBER, NAVY.b, PLUM.b, PLUM.d, HONEY.b, TEAL.b, SHELL.b, POND.b, POND.d, NIGHT.b, LINEN.b, LINEN.d, DUSK.b, MINT.b, RUSH.b, GRAPE.b, BISCUIT.b, STEEL.b, STEEL.d, LEAF.b, LEAF.d, STRAW.b, COAL.b];
