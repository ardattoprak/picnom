/* The ten materials. One shape comes out as fur, jelly, wool, clay... */
import { g, S, TAU, rnd, poly, box } from './core.js';

const tone = (b, d, l, p = '#ffffff') => ({ b, d, l, p });
/** base, dark, light and pale of every colour it can have */
export const COATS = [
  ['Orange', '#ff8a3c', '#dc5f22', '#ffb173', '#ffe3bc'], ['Raspberry', '#f2638a', '#c43a66', '#ff9cb5', '#ffe3e6'],
  ['Mint', '#4fc3a1', '#2a9377', '#8fe3c6', '#e6fbe9'], ['Blue', '#5b9bf0', '#2f6bc4', '#9cc6ff', '#e4f1ff'],
  ['Lemon', '#f7c93e', '#cf9512', '#ffe585', '#fff8d8'], ['Lilac', '#a986e6', '#7a55bd', '#cdb5f7', '#f3eaff'],
  ['Milk', '#fbeedd', '#dcbd9b', '#fffaf2', '#ffffff'], ['Night', '#4a4560', '#2c2840', '#76709a', '#d9d3ec'],
  ['Peach', '#ffb79a', '#e88a6b', '#ffd9c8', '#fff4ec'], ['Teal', '#1f9aa8', '#116c7a', '#5fc8d2', '#ddf7f7'],
  ['Cocoa', '#9a6242', '#6b3f27', '#c48f6c', '#f6e0c8'], ['Neon', '#b9f03a', '#7fb80f', '#e0ff8f', '#f8ffe0'],
  ['Silver', '#c3cbd8', '#8b95a8', '#eef2f8', '#ffffff'], ['Gold', '#f3b52c', '#b5760a', '#ffe48c', '#fff4c9'],
].map(([n, ...c]) => ({ n, ...tone(...c) }));
export const HOT = COATS[1], SUN = COATS[4];
export const SEA = tone('#1f56bd', '#163f8c', '#4a80e4'), SNOW = tone('#fffdf6', '#d9d3c6', '#ffffff'), RED = tone('#c8264f', '#8d1536', '#e04a70');
export const STRAW = tone('#f0c25c', '#c18a2a', '#fbdf95'), LEAF = tone('#4aa65a', '#2c7a3e', '#86cf7c'), POT = tone('#d9734a', '#a84d2a', '#f09a70');
export const PETAL = tone('#ffeaae', '#e8c05f', '#fff8dc'), COAL = tone('#3a3550', '#241f36', '#635b85'), STEEL = tone('#b9c4d0', '#8794a5', '#e3e9ef');
export const TONE = tone;

/** pens of the doodle: fine, marker, crayon, ballpoint */
export const PENS = [['#2b2530', .038], ['#2b2530', .085], ['', .075], ['#2446a8', .028]];
/** how clothes are finished */
export const CLOTH = { small: 1, solid: 1, q: .09 }, SMALL = { small: 1 };

/** Paints `path` with the current material. The box is its middle and half its size. */
export function mat(path, [x, y, w, h], c, o = {}) {
  const P = () => { g.beginPath(); path(); };
  const fill = f => { P(); g.fillStyle = f; g.fill(); };
  const E = (f, ex, ey, rx, ry, a = 0) => { g.beginPath(); g.ellipse(ex, ey, Math.max(rx, .001), Math.max(ry, .001), a, 0, TAU); g.fillStyle = f; g.fill(); };
  const st = S.st;
  g.lineCap = g.lineJoin = 'round';

  if (st === 1 && !o.solid) { // jelly: see-through, with a wet shine
    g.save(); g.globalAlpha *= .74; fill(c.b); P(); g.clip(); g.globalAlpha *= .55;
    E(c.d, x + w * .15, y + h * .95, w * 1.1, h * .55); E(c.l, x - w * .1, y - h * .5, w * .8, h * .5); g.restore();
    g.save(); P(); g.clip(); g.lineWidth = .07; g.strokeStyle = c.l; P(); g.stroke();
    E('rgba(255,255,255,.75)', x - w * .52, y - h * .5, w * .1, h * .24, .45); E('rgba(255,255,255,.75)', x - w * .6, y - h * .12, w * .045, h * .06, .3);
    g.restore(); return;
  }
  if (st === 4) { // origami: flat planes of light and shade
    fill(c.b); g.save(); P(); g.clip();
    g.fillStyle = c.d; g.beginPath(); poly([[x + w * .12, y - h * 1.1], [x + w * 1.2, y - h * 1.1], [x + w * 1.2, y + h * 1.1], [x - w * .2, y + h * 1.1], [x + w * .3, y + h * .1]])(); g.fill();
    g.fillStyle = c.l; g.beginPath(); poly([[x - w * 1.1, y - h * 1.1], [x + w * .12, y - h * 1.1], [x - w * .45, y - h * .1], [x - w * 1.1, y + h * .1]])(); g.fill();
    g.restore(); return;
  }
  if (st === 5) { // knit: every stitch is two leaning loops
    fill(c.d); g.save(); P(); g.clip();
    const q = o.q || .125, a = [], b = [];
    for (let yy = y - h - q; yy < y + h + q; yy += q * .92) for (let xx = x - w - q; xx < x + w + q; xx += q) (S.wool?.(xx, yy) ? b : a).push([xx, yy]);
    for (const [L, f] of [[a, c.b], [b, o.alt || c.p]]) {
      g.beginPath();
      for (const [u, v] of L) for (const s of [-1, 1]) { const X = u + s * q * .24; g.moveTo(X, v); g.ellipse(X, v, q * .2, q * .52, -s * .5, 0, TAU); }
      g.fillStyle = f; g.fill();
    }
    g.globalAlpha *= .22; E(c.d, x + w * .95, y + h * .3, w * .55, h * 1.1, .1); g.restore(); return;
  }
  if (st === 6) { // doodle: hatching, then the line twice, never quite the same
    const pen = S.pen, J = S.jit;
    g.save(); g.translate(.05, .035); P(); g.clip(); fill(pen > 1 ? '#fffdf8' : c.b);
    g.strokeStyle = pen > 1 ? c.b : c.l; g.lineWidth = pen === 2 ? w * .17 : pen === 3 ? .045 : .035; g.beginPath();
    for (let i = pen === 3 ? -14 : -8; i < (pen === 3 ? 15 : 9); i += pen === 3 ? .7 : 1) { const k = x + i * w * .24 + rnd(i + J) * .03; g.moveTo(k - h * .4, y + h); g.lineTo(k + h * .4, y - h); }
    g.stroke(); g.restore();
    g.strokeStyle = PENS[pen][0] || c.d; g.lineWidth = PENS[pen][1] * (o.thin ? .65 : 1);
    for (let k = 0; k < 2; k++) { g.save(); g.translate((rnd(J * 7 + k * 3 + x * 9) - .5) * .035, (rnd(J * 5 + k * 11 + y * 7) - .5) * .035); g.rotate((rnd(J * 3 + k + w * 5) - .5) * .016); P(); g.stroke(); g.restore(); }
    return;
  }
  if (st === 7 || st === 9) { // clay and balloon: round light from the upper left
    const R = Math.max(w, h), G = g.createRadialGradient(x - w * .35, y - h * .42, R * .05, x - w * .1, y - h * .1, R * 1.28);
    G.addColorStop(0, c.l); G.addColorStop(st === 7 ? .42 : .3, c.b); if (st === 9) G.addColorStop(.78, c.b); G.addColorStop(1, c.d);
    fill(G); g.save(); P(); g.clip();
    if (st === 7) { // fingerprints
      g.strokeStyle = c.d; g.globalAlpha *= .2; g.lineWidth = .016;
      for (let k = 0; k < (w > .5 ? 3 : 1); k++) { const u = x + (rnd(k + 3) - .45) * w * 1.2, v = y + (rnd(k + 8) - .4) * h * 1.3; for (let r = 1; r < 5; r++) { g.beginPath(); g.ellipse(u, v, r * .035, r * .05, .5 + k, .4, 4.6); g.stroke(); } }
      g.globalAlpha *= 2; E('#fff', x - w * .42, y - h * .62, w * .24, h * .1, -.45);
    } else {
      g.lineWidth = .05; g.strokeStyle = c.l; g.beginPath(); g.ellipse(x, y, w * .86, h * .88, 0, .15, 1.25); g.stroke();
      E('rgba(255,255,255,.85)', x - w * .46, y - h * .5, w * .13, h * .26, .6); E('rgba(255,255,255,.85)', x - w * .2, y - h * .76, w * .06, h * .05, .4);
    }
    g.restore(); return;
  }
  // fur, mochi, pixel and petals: a soft shadow at the edge
  fill(c.b); g.save(); P(); g.clip(); g.fillStyle = c.d; if (st === 2) g.globalAlpha *= .5;
  g.beginPath(); g.rect(x - w * 2, y - h * 2, w * 4, h * 4); g.ellipse(x - w * .16, y - h * .1, w * 1.04, h * 1.02, 0, 0, TAU, true); g.fill('evenodd');
  if (!o.small) { g.globalAlpha = 1; E(c.l, x - w * .42, y - h * .66, w * .3, h * .13, -.5); }
  g.restore();
}
