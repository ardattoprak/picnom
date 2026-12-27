/* The brush: one canvas context that everything draws with, plus a little maths and the basic shapes.
   A shape is a function that adds itself to the current path, so any shape can be made of any material. */

export let g;
export const use = c => (g = c);

/** What is being drawn right now: material, pen, wool pattern, blueprint mode. */
export const S = { st: 0, jit: 0, pen: 0, wool: null, wire: false };

const quiet = matchMedia('(prefers-reduced-motion: reduce)');
export const calm = () => quiet.matches;

export const TAU = Math.PI * 2;
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const mix = (a, b, t) => a + (b - a) * t;
export const ease = t => t * t * (3 - 2 * t);
export const span = (v, a, b) => clamp((v - a) / (b - a));
export const mod = (a, b) => ((a % b) + b) % b;
/** The same "random" number for the same input, so nothing flickers between frames. */
export const rnd = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
export const blend = (a, b, t) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(mix(v, y[i], t))).join()})`; };

/* painting */
export const layer = f => { g.save(); f(); g.restore(); };
export const paint = (path, c, rule) => { g.beginPath(); path(); g.fillStyle = c; g.fill(rule || 'nonzero'); };
export const ink = (path, c, w, cap = 'round') => { g.beginPath(); path(); g.strokeStyle = c; g.lineWidth = w; g.lineCap = cap; g.lineJoin = 'round'; g.stroke(); };
export const within = (path, f) => layer(() => { g.beginPath(); path(); g.clip(); f(); });
export const box = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
export const dot = (c, x, y, rx, ry = rx, a = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(rx, .0001), Math.max(ry, .0001), a, 0, TAU); g.fillStyle = c; g.fill(); };
export const fade = (y0, y1, ...stops) => { const G = g.createLinearGradient(0, y0, 0, y1); stops.forEach((c, i) => G.addColorStop(i / (stops.length - 1), c)); return G; };
export const glow = (x, y, r, c, r0 = 0) => { const G = g.createRadialGradient(x, y, r0, x, y, r); G.addColorStop(0, c); G.addColorStop(1, c.replace(/[\d.]+\)$/, '0)')); g.fillStyle = G; g.fillRect(x - r, y - r, r * 2, r * 2); };

/* shapes */
const join = p => p.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])));
export const poly = p => () => { join(p); g.closePath(); };
export const open = p => () => join(p);
/** A soft closed curve through every point. */
export const smooth = p => () => {
  const n = p.length, P = i => p[(i + n) % n];
  g.moveTo(p[0][0], p[0][1]);
  for (let i = 0; i < n; i++) {
    const a = P(i - 1), b = P(i), c = P(i + 1), d = P(i + 2);
    g.bezierCurveTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]);
  }
  g.closePath();
};
/** Paper has no curves: in origami every curve becomes a set of folds. */
export const curve = p => () => (S.st === 4 ? poly(p) : smooth(p))();
export const ell = (x, y, rx, ry, a = 0) => () => {
  if (S.st === 4) {
    const n = 7;
    poly([...Array(n)].map((_, i) => {
      const t = i / n * TAU - Math.PI / 2, c = Math.cos(t) * rx, s = Math.sin(t) * ry;
      return [x + c * Math.cos(a) - s * Math.sin(a), y + c * Math.sin(a) + s * Math.cos(a)];
    }))();
    return;
  }
  g.moveTo(x + Math.cos(a) * rx, y + Math.sin(a) * rx);
  g.ellipse(x, y, Math.max(rx, .0001), Math.max(ry, .0001), a, 0, TAU);
};
export const arc = (x, y, rx, ry, a, from, to) => () => g.ellipse(x, y, rx, ry, a, from, to);
export const quad = (x0, y0, cx, cy, x, y) => () => { g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x, y); };
export const round = (x, y, w, h, r) => () => g.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2));
export const heart = (x, y, s) => () => {
  g.moveTo(x, y + s);
  g.bezierCurveTo(x - s * 1.7, y - s * .1, x - s * .85, y - s * 1.25, x, y - s * .38);
  g.bezierCurveTo(x + s * .85, y - s * 1.25, x + s * 1.7, y - s * .1, x, y + s);
  g.closePath();
};
export const star = (x, y, r, a = 0) => poly([...Array(10)].map((_, i) => {
  const t = a + i / 10 * TAU - Math.PI / 2, q = i % 2 ? r * .48 : r;
  return [x + Math.cos(t) * q, y + Math.sin(t) * q];
}));
export const twinkle = (x, y, r, c = '#fff') => paint(poly([...Array(8)].map((_, i) => {
  const a = i / 8 * TAU, q = i % 2 ? r * .28 : r;
  return [x + Math.sin(a) * q, y - Math.cos(a) * q];
})), c);
/** Bodies are written as their right half; this adds the left half. */
export const mirror = r => [...r, ...r.slice(1).filter(p => p[0]).reverse().map(([x, y]) => [-x, y])];
/** The body outline with hair on it: 0 short, 1 long, 2 curly, 3 spiky. */
export const fur = (p, kind = 0) => () => {
  const n = p.length, P = i => p[(i + n) % n], o = [], N = [7, 6, 4, 5][kind];
  for (let i = 0; i < n; i++) for (let k = 0; k < N; k++) {
    const t = k / N, a = P(i - 1), b = P(i), c = P(i + 1), d = P(i + 2);
    const f = q => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t ** 3);
    o.push([f(0), f(1)]);
  }
  o.forEach((e, i) => {
    const h = o[(i + 1) % o.length], x = (e[0] + h[0]) / 2, y = (e[1] + h[1]) / 2 + .9, q = Math.hypot(x, y) || 1;
    const L = (.055 + .05 * rnd(i)) * [1, 2.5, 1, 2.7][kind] * (e[1] > -.05 ? .25 : 1);
    if (!i) g.moveTo(e[0], e[1]);
    if (kind === 2) {
      const a = Math.atan2(h[1] - e[1], h[0] - e[0]);
      g.arc((e[0] + h[0]) / 2, (e[1] + h[1]) / 2, Math.hypot(h[0] - e[0], h[1] - e[1]) / 2, a + Math.PI, a + TAU);
    } else if (kind === 3) {
      g.lineTo(x + x / q * L, y - .9 + y / q * L);
      g.lineTo(h[0], h[1]);
    } else {
      g.quadraticCurveTo(x + x / q * L * .8, y - .9 + y / q * L * .8, h[0] + x / q * L * .9, h[1] + y / q * L * .9 + (kind === 1 ? .26 : .03));
      g.lineTo(h[0], h[1]);
    }
  });
  g.closePath();
};

/** Blueprint mode: the very same drawing code, but every fill becomes its outline. */
export function wired(f) {
  const c = g, line = () => {
    const m = c.getTransform(), k = Math.hypot(m.a, m.b) || 1;
    c.save(); c.globalAlpha = .8; c.strokeStyle = '#a9d4ff'; c.lineWidth = 1.5 / k; c.setLineDash([]);
    CanvasRenderingContext2D.prototype.stroke.call(c); c.restore();
  };
  S.wire = true;
  c.fill = c.stroke = line;
  c.fillRect = (x, y, w, h) => { c.beginPath(); c.rect(x, y, w, h); line(); };
  c.drawImage = (im, ...a) => { const [x, y, w, h] = a.length > 4 ? a.slice(4) : a; c.beginPath(); c.rect(x, y, w ?? im.width, h ?? im.height); line(); };
  f();
  for (const k of ['fill', 'stroke', 'fillRect', 'drawImage']) delete c[k];
  S.wire = false;
}
