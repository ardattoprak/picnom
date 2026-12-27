/* The page. One canvas stays behind everything; every section of the page is a scene on it.
   Scrolling is the clock: go back up and everything that was eaten comes out again. */
import { say, num } from './words.js';
import { g, use, S, TAU, calm, clamp, mix, ease, span, rnd, layer, paint, ink, within, box, dot, glow, poly, open, star, twinkle, wired } from './core.js';
import { COATS } from './materials.js';
import { PRINTS, PICS, BITES, eat, flat, gape } from './photos.js';
import { STYLES, FORMS, born, build, mouthY, creature, shadow, egg, actor, feed, gulp, hop, step, pose, meal } from './creature.js';
import { word, write, measure, lettering } from './letters.js';
import { world, alive, hill, lock } from './worlds.js';
import { CAST } from './costumes.js';
import { sound, play } from './sound.js';
import { phone } from './phone.js';
import { closet, look } from './closet.js';

const $ = q => document.querySelector(q), all = q => [...document.querySelectorAll(q)];
const canvas = $('#stage'), ctx = canvas.getContext('2d', { alpha: false }), real = CanvasRenderingContext2D.prototype;
document.documentElement.classList.add('js');
all('[data-letters]').forEach(el => lettering(el));

let W, H, u, r, f, cx, small, dpr = 1, sharp = 2;
const sections = all('[data-scene]').map(el => ({ id: el.dataset.scene, el, top: 0, len: 1, food: all(`[data-scene="${el.dataset.scene}"] [data-eat]`).map(e => ({ e, from: +e.dataset.eat })) }));
const at = id => sections.find(s => s.id === id);

function measureAll() {
  W = innerWidth; H = canvas.clientHeight; small = W < 800 || W / H < .9; dpr = Math.min(devicePixelRatio || 1, sharp); u = Math.min(W, H * 1.1); cx = W / 2;
  r = small ? Math.min(W * .29, H * .15) : Math.min(W * .17, H * .235); f = H * (small ? .6 : .85);
  canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
  for (const s of sections) {
    s.top = s.el.offsetTop; s.len = Math.max(1, s.el.offsetHeight - innerHeight);
    const pin = s.el.querySelector('.pin').getBoundingClientRect();
    for (const x of s.food) { x.e.style.transform = ''; x.e.style.opacity = ''; const b = x.e.getBoundingClientRect(); x.x = b.left - pin.left + b.width / 2; x.y = b.top - pin.top + b.height / 2; x.was = -1; }
  }
}

/* ---------- who lives here ---------- */
const me = actor(born(0), { want: 0 }), pointer = { x: 0, y: 0, seen: 0 }, bits = [];
let time = 0, spot = { x: 0, y: 0, r: 1 };
function who(d, x, y, size, more) {
  me.d = d; const s = { ...pose(me), grown: 1, nap: 0, gold: 0, ...more }; if (S.st !== 6 || !S.wire) shadow(d.st, x, y, size, s); creature(d, s, x, y, size);
}
const lips = (d, x, y, size, grown = 1) => [x, y + mouthY(d.st, grown) * size];
const burst = (x, y, n, colors, power = 1) => { if (!calm()) for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = (80 + Math.random() * 320) * power; bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 180 * power, c: colors[i % colors.length], life: 1, k: 3 + Math.random() * 6, a }); } };
const CRUMBS = ['#fffdf8', '#ff8fa3', '#6fa8c9', '#f1c45a'], PARTY = ['#ffd34e', '#f2638a', '#fffdf6', '#5b9bf0', '#7bd88f'];
const swallow = (big = 1) => { gulp(me, big); burst(spot.x, spot.y, 9, CRUMBS, .7 * u / 800); play('chomp'); };

/* the wall of the page: x-ray mode has nothing but lines on it */
const wall = () => { if (!S.wire) return; g.fillStyle = '#10276b'; real.fillRect.call(g, -9, -9, W + 18, H + 18); g.save(); g.globalAlpha = .12; g.strokeStyle = '#a9d4ff'; g.lineWidth = 1; g.beginPath(); for (let x = 0; x < W; x += 40) { g.moveTo(x, 0); g.lineTo(x, H); } for (let y = 0; y < H; y += 40) { g.moveTo(0, y); g.lineTo(W, y); } real.stroke.call(g); g.restore(); };
const place = (id, y = f, x = cx) => { wall(); world(id, W, H, y, x, dpr); if (!S.wire) alive(id, W, H, y, x, time); };

/* ---------- the big words behind it ---------- */
function headline(text, st, col, top) { // top: where the creature's head is
  const base = top + r * (small ? -.24 : .32), size = Math.min(W * (small ? .92 : .81) / measure(text), (base - H * (small ? .1 : .12)) / 1.06, H * .34);
  return { w: word(text, st, col, size * dpr), x: cx - measure(text) * size / 2, y: base, size };
}
/* every word in a colour that stands out from whoever is in front of it */
const TINT = [3, 9, 8, 1, 9, 4, 1, 5, 0, 1], LENT = [3, 9, 8, 1, 1, 9, 1, 5, 1, 1], MIX = [[0, 9, 5, 3, 8, 4], [1, 9, 5, 4, 1, 3]];
const LOGO = 'Picnom', pokes = [...LOGO].map(() => ({ v: 0, s: 0 }));
const crown = k => f + FORMS[k].top * r;

/* ---------- a wipe in the shape of a bite ---------- */
function bitten(t, x, y, draw) {
  if (t <= 0) return; if (t >= 1) return draw();
  const far = Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) * 1.12, R = Math.max(1, far * (t * t * .6 + t * .4)), n = 13, hole = k => () => { for (let i = 0; i <= n; i++) { const a = i / n * TAU + t * .5, q = R * (.93 + rnd(i % n) * .1) + k, X = x + Math.cos(a) * q, Y = y + Math.sin(a) * q, b = a - TAU / n / 2, c = R * 1.22 + k; if (!i) g.moveTo(X, Y); else g.quadraticCurveTo(x + Math.cos(b) * c, y + Math.sin(b) * c, X, Y); } g.closePath(); };
  if (!S.wire) { paint(hole(u * .034), 'rgba(58,31,20,.18)'); paint(hole(u * .022), '#fffdf6'); }
  within(hole(0), draw); if (S.wire) ink(hole(0), '#fff', 2);
}

/* ---------- 1. hello ---------- */
const birth = { t: 0, on: true }, snacks = []; let eaten = 0, idle = 0, fallen = 0, way = 0;
function lay() {
  const S0 = small ? [[-.35, .07, -.2], [.36, .08, .16], [.33, .3, -.1]] : [[.42, -.1, -.16], [.58, -.13, .12], [.93, -.11, .2]];
  snacks.length = 0; S0.forEach(([x, y, a], i) => snacks.push({ i: [0, 6, 4][i], hx: cx + Math.min(x * u, W / 2 - u * .1), hy: f + y * u, x: cx + x * u, y: f + y * u, w: u * (small ? .2 : .145), a, wait: 0, drop: 0 }));
}
const eatSnack = s => {
  if (!s || s.wait || me.mv || birth.on) return; way = (way + 1 + Math.floor(Math.random() * 8)) % 10; const kind = way; s.wait = 3.4; s.held = false; feed(me, kind, PRINTS[s.i], s.x, s.y, s.w);
  me.done = () => { burst(spot.x, spot.y, 9, CRUMBS, u / 1100); play('chomp'); me.b.t = Math.min(1.1, me.b.v + .16); eaten += PICS[s.i].mb; $('#eaten').textContent = num(Math.round(eaten * 10) / 10) + ' MB'; $('#way').textContent = say(BITES[kind][0]); s.i = [0, 1, 2, 4, 5, 6][Math.floor(Math.random() * 6)]; s.drop = 1; };
};
const hello = {
  update(p, dt, front) {
    if (birth.on) { birth.t += dt; const t = birth.t; if (calm() || scrollY > H * .3) birth.t = 9; if (t > .62 && !birth.a) { birth.a = 1; play('crack'); } if (birth.t > 2.05) { birth.on = false; me.grown.v = .2; me.grown.s = 9; hop(me, 1.6); burst(cx, f - r, 26, PARTY, u / 700); play('yay'); document.documentElement.classList.add('born'); } }
    if (!front) return;
    const n = [...LOGO].filter((_, i) => span(p, .24 + order[i] * .085, .4 + order[i] * .085) >= 1).length; if (n > fallen) swallow(1.2); if (n !== fallen) { fallen = n; me.b.t = n * .2; }
    const busy = [...LOGO].some((_, i) => { const q = span(p, .24 + order[i] * .085, .4 + order[i] * .085); return q > .05 && q < .97; }); me.want = busy ? 1 : 0;
    idle += dt; if (p > .02) idle = 0; if (idle > 5 && !calm() && p < .02) { idle = 0; eatSnack(snacks.find(s => !s.wait)); }
    for (const s of snacks) { if (s.wait) { s.wait = Math.max(0, s.wait - dt); if (!s.wait) s.drop = 1; } if (s.drop > 0 && !s.wait) s.drop = Math.max(0, s.drop - dt * 2.2); if (!s.held) { s.x += (s.hx - s.x) * Math.min(1, dt * 9); s.y += (s.hy - s.y) * Math.min(1, dt * 9); } else me.want = clamp(1.6 - Math.hypot(s.x - spot.x, s.y - spot.y) / (r * 1.6)); }
    for (const k of pokes) { k.s += (-k.v * 160 - k.s * 7) * Math.min(dt, .03); k.v += k.s * Math.min(dt, .03); }
  },
  draw(p) {
    place(0); const d = born(0), [mx, my] = lips(d, cx, f, r); spot = { x: mx, y: my, r };
    const L = headline(LOGO, ...MIX, crown(0) - r * (small ? .12 : .2)); L0 = L;
    if (birth.on) {
      const t = birth.t, fall = clamp(t / .45), y = f - (1 - fall * fall) * H, shake = t > .5 ? Math.sin(t * 34) * .5 * span(t, .5, 1.5) : 0, open_ = span(t, 1.55, 2.4);
      if (t > 1.5) { me.grown.v = .2; } egg(COATS[0], span(t, .6, 1.45), open_, shake * (1 - open_), cx, y, r * 1.25 * (1 - .12 * Math.sin(clamp((t - .45) / .2) * Math.PI))); return;
    }
    const since = time - (birth.at ??= time);
    write(L.w, L.x, L.y, L.size, time, i => calm() ? (p < .24 + order[i] * .085 ? 1 : 0) : (span(p, .24 + order[i] * .085, .4 + order[i] * .085) > 0 ? 0 : pop(since - .15 - i * .07)), pokes);
    who(d, cx, f, r, { grown: Math.min(1.06, me.grown.v), up: clamp(1 - since * .8) });
    // the logo goes in, letter by letter
    if (!calm()) L.w.set.forEach(q => { const k = span(p, .24 + order[q.at] * .085, .4 + order[q.at] * .085); if (k <= 0 || k >= 1) return; const e = k * k * (1.6 - .6 * k), X = L.x + (q.x + q.w / 2) * L.size, Y = L.y - L.size * .4, side = X < cx ? -1 : 1, bx = X + side * r * .3, by = Y - r * .9, m = 1 - e, x = m * m * X + 2 * m * e * bx + e * e * mx, y = m * m * Y + 2 * m * e * by + e * e * my, s = L.size * mix(1, .12, e); g.save(); g.translate(x, y); g.rotate(side * -e * 2.2); g.scale(s * (1 - Math.sin(k * 3.1) * .25), s * (1 + Math.sin(k * 3.1) * .35)); g.translate(-q.w / 2, .4); g.drawImage(q.im, -.5, -1.5, q.im.width / L.w.px, q.im.height / L.w.px); g.restore(); });
    const out = span(p, .04, .2);
    for (const s of snacks) if (!s.wait) { const y = s.y - ease(s.drop) * H * .9; flat(PRINTS[s.i], mix(s.x, mx, ease(out)), mix(y, my, ease(out)), s.w * (1 - out), s.w * (1 - out) * 1.08, s.a * (s.held ? .3 : 1) + (hover === s ? Math.sin(time * 9) * .05 : 0)); }
    meal(me, cx, f, r);
  },
};
const pop = t => (t <= 0 ? 0 : 1 + Math.exp(-t * 5.5) * Math.sin(t * 13 - 1.2) * .9 - Math.exp(-t * 16) * .2);
/* the letters nearest to the mouth go first */
const order = [5, 2, 0, 1, 3, 4]; let L0, hover = null;

/* ---------- 2. ten worlds ---------- */
const MENU = [0, 1, 4, 6, 2, 5, 4, 2, 0, 1], caption = $('#bite'), rail = $('#rail'); let now = -1, done = false, fresh = 0;
STYLES.forEach((n, i) => { const b = document.createElement('button'); b.type = 'button'; b.ariaLabel = n; b.style.setProperty('--c', COATS[born(i).col].b); b.onclick = () => scrollTo({ top: at('ten').top + (i + .12) / 10 * at('ten').len, behavior: calm() ? 'auto' : 'smooth' }); const li = document.createElement('li'); li.append(b); rail.append(li); });
const ten = {
  bite: false, // it is still the same place, so nothing has to be wiped away
  part(p) { const P = clamp(p, 0, .99999) * 10, k = Math.floor(P), q = P - k; return [k, span(q, .14, .6), k < 9 ? span(q, .72, 1) : 0]; },
  update(p, dt, front) {
    if (!front) return; const [k, e, t] = this.part(p); fresh = Math.min(1, fresh + dt * 1.4);
    if (k !== now) { now = k; done = e >= 1; caption.textContent = say(BITES[k][2]); rail.querySelectorAll('button').forEach((b, i) => (i === k ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'))); play('tick'); }
    if (e >= 1 && !done) { done = true; swallow(); } if (e < .9) done = false;
    me.want = e > 0 && e < 1 ? gape(k, e) : t > 0 && t < .5 ? 1 : 0; me.b.t = k === 0 && e < 1 ? (e ? .5 : fallen * .2) : e >= 1 ? .5 : 0; caption.classList.toggle('on', e > .02 && t < .5);
    if (e > 0 && e < 1) { me.gx = .6 * (1 - e); me.gy = mix(-.6, .7, e); }
  },
  one(k, e, enter = 1) {
    place(k); const d = born(k), L = headline(STYLES[k], k, TINT[k], crown(k)), [mx, my] = lips(d, cx, f, r), w = r * (small ? .74 : .92), h = w * 1.08, x = cx + r * (small ? 1.12 : 2.05), y = f - r * (small ? 2.05 : 1.55);
    write(L.w, L.x, L.y, L.size, time, i => (calm() ? 1 : pop(enter * 1.6 - i * .07))); who(d, cx, f, r); spot = { x: mx, y: my, r };
    const im = PRINTS[MENU[k]]; if (e <= 0) flat(im, x, y + (calm() ? 0 : Math.sin(time * 2) * r * .03) - (1 - ease(clamp(enter * 1.4))) * H, w, h, .08 * Math.sin(time * 1.3)); else if (e < 1) eat(k, im, e, x, y, w, h, mx, my, f - r * .42, r);
  },
  draw(p, t0) { const [k, e, t] = this.part(p); this.one(k, e, k ? 1 : span(t0, .35, 1)); if (t > 0) bitten(t, spot.x, spot.y, () => this.one(k + 1, 0)); },
};

/* ---------- 3. try it ---------- */
const deck = phone($('#phone'), { burst: () => play('yay') });
const tryit = {
  update(p, dt, front) { me.want = 0; }, // it is on the phone now
  draw() {
    wall(); world('cloth', W, H, f, cx, dpr); const b = $('#phone').getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2; spot = { x, y, r };
    (small ? [[.08, .2, -.3, 1], [.95, .5, .2, 5]] : [[.045, .86, -.25, 1], [.42, .14, .2, 5], [.965, .16, .3, 0], [.95, .84, -.2, 3], [.4, .9, -.12, 7]]).forEach(([X, Y, a, i]) => { const w = u * .2; flat(PRINTS[i], X * W, Y * H, w, w * 1.08, a); });
    if (!S.wire) { g.fillStyle = 'rgba(58,31,20,.22)'; g.beginPath(); g.roundRect(b.left + 10, b.top + 18, b.width, b.height, b.width * .15); g.fill(); }
  },
};

/* ---------- 4. growing up ---------- */
const AGES = ['Egg', 'Baby', 'Kid', 'Teen', 'Grown-up', 'Golden'], tall = l => (l < 4 ? (l - 1) * .06 : l < 8 ? .36 + (l - 4) * .05 : l < 15 ? .68 + (l - 8) * .03 : 1), age = l => (l < 1 ? 0 : l < 4 ? 1 : l < 8 ? 2 : l < 15 ? 3 : l < 30 ? 4 : 5);
let years = -1; const N = 34;
const grow = {
  level: p => (p < .2 ? 0 : clamp(Math.floor(mix(1, 30.99, span(p, .22, .9))), 1, 30)),
  update(p, dt, front) {
    if (!front) return; const l = this.level(p), a = age(l); me.grown.t = l ? tall(l) : 0; if (!l) me.grown.v = 0; me.b.t = .25; let chewing = false; for (let i = 0; i < N; i++) { const q = this.crumb(p, i); if (q > .25 && q < 1) chewing = true; } me.want = chewing ? .9 : 0; me.up.t = l >= 30 ? 1 : 0;
    if (a !== years) { if (a > years && years >= 0) { hop(me, 1.4); burst(cx, f - r, a === 5 ? 50 : 22, PARTY, u / 700); play(a === 1 ? 'crack' : 'yay'); } years = a; $('#age').textContent = say(AGES[a]); }
    $('#level').textContent = l || 1; $('#bar').style.width = span(p, .2, .9) * 100 + '%';
  },
  crumb: (p, i) => span(p, .26 + i / N * .6, .33 + i / N * .6),
  draw(p) {
    wall(); hill(p, W, H, f, cx, time); const d = born(0), l = this.level(p), R = r * 1.16, G = me.grown.v, [mx, my] = lips(d, cx, f, R, G); spot = { x: mx, y: my, r };
    const o = span(p, .15, .22), c = span(p, .02, .14); if (o < 1 && l === 0 || o < 1) { if (o > .35) who(d, cx, f, R, { grown: G }); egg(COATS[0], c, o, calm() ? 0 : Math.sin(time * 9) * .5 * c * (1 - o) + Math.sin(p * 160) * .6 * c * (1 - o), cx, f, R * .72); if (o <= .35) return; }
    else who(d, cx, f, R, { grown: G, gold: span(p, .88, .95) });
    if (!calm()) for (let i = 0; i < N; i++) { const q = this.crumb(p, i); if (q <= 0 || q >= 1) continue; const s = i % 2 ? 1 : -1, e = q * q, x0 = cx + s * u * (.35 + rnd(i) * .4), x = mix(x0, mx, e), y = mix(-u * .15, my, q) - Math.sin(q * Math.PI) * u * .1, w = u * .13 * mix(1, .16, e); flat(PRINTS[[0, 1, 2, 4, 5, 6][i % 6]], x, y, w, w * 1.08, s * (1 - q) * 2.4); }
  },
};

/* ---------- 5. the parade ---------- */
const PARADE = [[3, 0, 4], [4, 5, 5], [9, 7, 1], [10, 1, 2], [5, 9, 4], [8, 2, 8], [7, 3, 3], [2, 0, 0], [12, 9, 6], [6, 5, 7], [11, 0, 1], [13, 6, 9], [17, 1, 3], [14, 3, 4], [16, 7, 9], [15, 4, 5], [1, 0, 0]].map(([cos, st, col]) => born(st, { cos, col, ear: st === 9 ? 0 : born(st).ear }));
const GOALS = ['Eat 50 photos', 'Come 3 days in a row', 'Eat 250 photos', 'Free up 500 MB', 'Reach level 5', 'Clear 100 screenshots', 'Come 7 days in a row', 'Free up 2 GB', 'Tidy 25 lookalikes', 'Reach level 10', 'Eat 30 videos', 'Eat 1,000 photos', 'Come 14 days in a row', 'Reach level 20', 'Free up 10 GB', 'Come 30 days in a row', 'Visit in December'];
let star_ = -1;
const cast = {
  at(p) { const v = span(p, .03, .97) * 16, k = Math.floor(v); return k + ease(span(v - k, .2, .8)); },
  update(p, dt, front) { if (!front) return; me.want = 0; me.b.t = 0; const k = Math.round(this.at(p)); if (k !== star_) { star_ = k; me.joy = .5; me.sq.s = 2.4; $('#name').textContent = CAST[PARADE[k].cos]; $('#goal').textContent = say(GOALS[k]); $('#count').textContent = k + 1 + ' / 17'; play('tick'); } },
  draw(p) {
    const floor = small ? f : H * .77; place('city', floor); const v = this.at(p), R = r * (small ? .8 : .64), gap = small ? W * .62 : Math.max(r * 2.35, W * .235), y0 = floor + H * .035;
    if (!S.wire) { const G = g.createLinearGradient(0, 0, 0, y0); G.addColorStop(0, 'rgba(255,246,207,.5)'); G.addColorStop(1, 'rgba(255,246,207,.16)'); paint(poly([[cx - r * .16, 0], [cx + r * .16, 0], [cx + r * 1.35, y0], [cx - r * 1.35, y0]]), G); dot('rgba(255,246,207,.35)', cx, y0, r * 1.35, r * .2); }
    const L = PARADE.map((d, i) => ({ d, i, o: i - v })).filter(q => Math.abs(q.o) * gap < W / 2 + r * 1.6).sort((a, b) => Math.abs(b.o) - Math.abs(a.o));
    for (const q of L) { const k = clamp(1 - Math.abs(q.o)), s = R * (1 + k * .5), x = cx + q.o * gap * (1 + (1 - k) * .12), walk = calm() ? 0 : Math.abs(Math.sin(v * Math.PI * 2 + q.i)) * r * .06 * (Math.abs(v - Math.round(v)) > .02 ? 1 : 0); if (k > .5) who(q.d, x, y0 - walk, s); else { me.d = q.d; const e = pose(me); shadow(q.d.st, x, y0, s, { ...e, grown: 1 }); creature(q.d, { ...e, grown: 1, nap: 0, gold: 0, happy: false, m: 0, sq: Math.sin(time * 1.9 + q.i) * .012, t: time + q.i }, x, y0 - walk, s); } }
    spot = { x: cx, y: y0 - r * 1.2, r };
  },
};

/* ---------- 6. the wardrobe ---------- */
closet($('#closet'), () => { hop(me, 1); play('pop'); });
const dress = {
  where: () => (small ? [cx, H * .47, Math.min(W * .27, H * .145)] : [W * .28, f, r * 1.06]),
  update(p, dt, front) { me.want = 0; me.b.t = 0; },
  draw() { const [x, y, R] = this.where(); place('dress', y, x); who(look, x, y + u * .03, R); const m = lips(look, x, y, R); spot = { x: m[0], y: m[1], r: R }; },
};

/* ---------- 7. how it is made ---------- */
let model = 0; const lens = { x: 0, y: 0 };
const made = {
  update(p, dt, front) { me.want = 0; me.b.t = 0; const on = pointer.seen && time - pointer.seen < 4, a = time * .55, R = r * 1.2, x = on ? pointer.x : cx + Math.cos(a) * R * .75, y = on ? pointer.y : f - R + Math.sin(a * 1.7) * R * .6, k = calm() ? 1 : 1 - Math.exp(-dt * 7); lens.x += (x - lens.x) * k; lens.y += (y - lens.y) * k; },
  scene() { place('made'); const d = born(model), L = headline(STYLES[model], model, LENT[model], crown(model)); write(L.w, L.x, L.y, L.size, time); who(d, cx, f + u * .04, r * 1.08); },
  draw() {
    this.scene(); const d = born(model), m = lips(d, cx, f, r * 1.08); spot = { x: m[0], y: m[1], r }; if (S.wire) return;
    const R = r * .72, hole = () => g.arc(lens.x, lens.y, R, 0, TAU);
    layer(() => { g.translate(lens.x, lens.y); g.rotate(.8); paint(() => g.roundRect(R * .98, -R * .1, R * .95, R * .2, R * .1), '#3a1f14'); paint(() => g.roundRect(R * 1.12, -R * .07, R * .7, R * .05, R * .02), 'rgba(255,255,255,.25)'); });
    within(hole, () => { wired(() => this.scene()); layer(() => { const b = build(1).size * r * 1.08; g.translate(cx, f + u * .04); for (const s of [-1, 1]) for (const [x, y] of FORMS[model].pts) { g.fillStyle = '#ffd34e'; g.fillRect(s * x * b - 3.5, y * b - 3.5, 7, 7); } }); });
    ink(hole, '#3a1f14', R * .1); ink(hole, '#fffdf6', R * .055); ink(() => g.arc(lens.x, lens.y, R * .86, 3.6, 4.4), 'rgba(255,255,255,.35)', R * .05);
  },
};

/* ---------- 8. good night ---------- */
let awake = 0;
const safe = {
  update(p, dt, front) { me.want = 0; me.b.t = .3; awake = Math.max(0, awake - dt); me.nap.t = front && !awake ? 1 : 0; },
  draw(p) {
    const low = small && H < 700, y = small ? H * (low ? .345 : .4) : f, x = small ? cx : W * .7; place('safe', small ? H * .56 : f); const s = small ? Math.min(W * .22, H * (low ? .08 : .1)) : r * .95, top = y - s * .95, d = born(0), R = s * .78, sway = calm() ? 0 : Math.sin(time * .9) * s * .03;
    layer(() => { g.translate(0, sway); lock.back(x, top, s); who(d, x, top + s * .07, R, { nap: me.nap.v }); lock.front(x, top, s); });
    if (!calm() && me.nap.v > .7) for (let i = 0; i < 3; i++) { const q = (time * .28 + i / 3) % 1, k = s * (.1 + q * .14), X = x + s * (.75 + q * .6) + Math.sin(q * 6 + i) * s * .08, Y = top - s * (1.3 + q * 1.1); g.globalAlpha = Math.sin(q * Math.PI); ink(open([[X - k, Y - k], [X + k, Y - k], [X - k, Y + k], [X + k, Y + k]]), '#fff6cf', k * .42); g.globalAlpha = 1; }
    spot = { x, y: top - R, r: R };
  },
};

/* the bars of a phone browser take the colour of the place */
const SKY = ['#ffd98a', '#ffd3dc', '#8fc985', '#1b2468', '#ff8a5c', '#2a7a80', '#fbfaf4', '#ffc48a', '#fbeee0', '#4ea8e6'], AIR = { hello: SKY[0], try: '#e08a9c', cast: '#15163f', dress: '#8f1f4d', made: '#ffd34e', safe: '#141a4a' }; let air = '';
const tint = c => { if (c === air) return; air = c; document.documentElement.style.backgroundColor = c; $('meta[name=theme-color]').content = c; };

/* ---------- the loop ---------- */
const scenes = { hello, ten, try: tryit, grow, cast, dress, made, safe };
let y = scrollY, last = 0, xray = false, slow = 0, front_ = '', dirty = true;
function frame(ms) {
  requestAnimationFrame(frame); const dt = Math.min(.05, (ms - last) / 1000 || .016); last = ms; if (document.hidden) return; const still = calm(); if (still && !dirty) return; dirty = false; if (!still) time += dt;
  y = still || Math.abs(scrollY - y) > H * 2.5 ? scrollY : y + (scrollY - y) * (1 - Math.exp(-dt * 13)); if (Math.abs(scrollY - y) < .3) y = scrollY;
  let i = sections.findLastIndex(s => y > s.top - innerHeight); if (i < 0) i = 0; const b = sections[i], t = i ? clamp((y - b.top) / innerHeight + 1) : 1, a = i && t < 1 ? sections[i - 1] : null, main = a && t < .5 ? a : b, prog = s => clamp((y - s.top) / s.len);
  if (main.id !== front_) { front_ = main.id; document.documentElement.dataset.on = front_; all('nav a[href^="#"]').forEach(l => l.toggleAttribute('data-on', l.hash === '#' + front_)); if (front_ !== 'hello') me.mv = null; }
  if (!me.mv) { const near = pointer.seen && time - pointer.seen < 6; me.gx = near ? clamp((pointer.x - spot.x) / (u * .4), -1, 1) : 0; me.gy = near ? clamp((pointer.y - spot.y) / (u * .4), -1, 1) : .1; }
  for (const s of a ? [a, b] : [b]) scenes[s.id].update(prog(s), dt, s === main);
  if (a && scenes[b.id].bite !== false && t > .02 && t < .45 && a.id !== 'try') me.want = 1;
  if (still) { me.m.v = me.want; me.nap.v = me.nap.t; me.grown.v = me.grown.t; me.b.v = me.b.t; } step(me, still ? .0001 : dt);
  use(ctx); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const paintAll = () => {
    if (a && scenes[b.id].bite === false) { if (t < .4) scenes[a.id].draw(1); else scenes[b.id].draw(prog(b), t); }
    else { if (a) { scenes[a.id].draw(1); const { x, y: v } = spot; if (still) { if (t > .5) scenes[b.id].draw(prog(b), t); } else bitten(t, x, v, () => scenes[b.id].draw(prog(b), t)); } else scenes[b.id].draw(prog(b), 1); }
  };
  if (xray) wired(paintAll); else paintAll();
  for (let n = bits.length; n--;) { const q = bits[n]; q.life -= dt * 1.1; if (q.life <= 0) { bits.splice(n, 1); continue; } q.vy += 900 * dt; q.x += q.vx * dt; q.y += q.vy * dt; layer(() => { g.translate(q.x, q.y); g.rotate(q.a + time * 6); g.globalAlpha = clamp(q.life * 2); box(q.c, -q.k, -q.k * .6, q.k * 2, q.k * 1.2); }); }
  tint(xray ? '#10276b' : main.id === 'ten' ? SKY[Math.max(now, 0)] : main.id === 'grow' ? ['#ffb7a8', '#a0b8d0', '#66b8ee', '#66b8ee', '#66b8ee', '#10163f'][Math.max(years, 0)] : AIR[main.id]);
  suck(a, b, t, prog); if (b.id === 'try' || a?.id === 'try') deck.frame(dt, xray); 
  // on a slow machine it is better to be smooth than sharp
  if (!still && time > 4) { slow = mix(slow, ms - prev > 24 ? 1 : 0, .02); if (slow > .6 && sharp > 1) { sharp = Math.max(1, sharp - .5); slow = 0; measureAll(); lay(); } } prev = ms;
}
let prev = 0;
/** The words on the page are food as well. */
function suck(a, b, t, prog) {
  if (calm()) return;
  for (const s of sections) { if (s !== a && s !== b) continue; const p = s === a ? 1 : prog(s), top = s.el.querySelector('.pin').getBoundingClientRect().top; for (const x of s.food) { const q = span(p, x.from, x.from + (+x.e.dataset.len || .1)), e = q * q; if (q === x.was && !q) continue; x.was = q; x.e.style.transform = q ? `translate(${(spot.x - x.x) * e}px,${(spot.y - top - x.y) * e}px) rotate(${e * (x.x < spot.x ? 50 : -50)}deg) scale(${Math.max(.001, 1 - e)})` : ''; x.e.style.opacity = q > .96 ? 0 : ''; if (x.e.matches('.meter')) x.e.inert = q > .5; } }
}

/* What comes next is painted while nobody is waiting for it: one letter or one place at a time. */
const jobs = [];
function ahead() {
  if (!document.hidden && !xray && !birth.on) {
    if (!jobs.length) {
      const n = front_ === 'ten' ? Math.max(now, 0) : front_ === 'hello' ? 0 : 99, spell = (k, tint) => headline(STYLES[k], k, tint, crown(k)).w.set.forEach(q => jobs.push(() => q.im));
      for (const k of [n + 1, n + 2]) if (k < 10) { spell(k, TINT[k]); jobs.push(() => world(k, W, H, f, cx, dpr, true)); }
      const city = ['city', small ? f : H * .77, cx], next = { ten: n > 7 && ['cloth', f, cx], try: city, grow: city, cast: ['dress', dress.where()[1], dress.where()[0]], dress: ['made', f, cx], made: ['safe', small ? H * .56 : f, cx] }[front_];
      if (next) jobs.push(() => world(next[0], W, H, next[1], next[2], dpr, true)); if (front_ === 'dress') spell(model, LENT[model]);
    }
    const end = performance.now() + 5; while (jobs.length && performance.now() < end) jobs.shift()();
  }
  setTimeout(ahead, jobs.length ? 30 : 500);
}

/* ---------- hands ---------- */
const over = e => snacks.find(s => !s.wait && Math.abs(e.clientX - s.x) < s.w * .6 && Math.abs(e.clientY - s.y) < s.w * .65), touching = (x, yy) => Math.hypot(x - spot.x, (yy - spot.y) * .8) < spot.r * 1.25; let grab = null, from = null;
addEventListener('pointermove', e => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.seen = time || .01; if (grab) { grab.x = e.clientX; grab.y = e.clientY; } else if (e.target === canvas) { hover = front_ === 'hello' && y < H * .1 ? over(e) : null; canvas.style.cursor = hover ? 'grab' : front_ !== 'try' && touching(e.clientX, e.clientY) ? 'pointer' : ''; if (front_ === 'hello' && L0 && !birth.on) L0.w.set.forEach(q => { const X = L0.x + (q.x + q.w / 2) * L0.size; if (Math.abs(e.clientX - X) < L0.size * .4 && e.clientY < L0.y && e.clientY > L0.y - L0.size && pokes[q.at].v < .2) pokes[q.at].s = 6; }); } }, { passive: true });
canvas.addEventListener('mousedown', e => e.preventDefault());
canvas.addEventListener('pointerdown', e => { from = { x: e.clientX, y: e.clientY }; if (front_ === 'hello' && y < H * .1 && e.pointerType === 'mouse') { grab = over(e) || null; if (grab) { grab.held = true; canvas.setPointerCapture(e.pointerId); } } });
canvas.addEventListener('pointerup', e => {
  const moved = from ? Math.hypot(e.clientX - from.x, e.clientY - from.y) : 99; idle = 0;
  if (grab) { const s = grab; grab = null; s.held = false; if (moved < 8 || Math.hypot(s.x - spot.x, s.y - spot.y) < r * 1.5) eatSnack(s); return; }
  if (moved > 12) return; if (front_ === 'hello' && y < H * .1 && over(e)) return eatSnack(over(e));
  if (front_ === 'try' || !touching(e.clientX, e.clientY)) return; if (front_ === 'safe') { awake = 3.5; hop(me); play('pop'); return; } if (front_ === 'made') { model = (model + 1) % 10; } hop(me, 1.2); me.lean.s = (Math.random() - .5) * 8; burst(e.clientX, e.clientY, 8, ['#f2638a', '#ffd34e'], .6); play('pop'); dirty = true;
});
canvas.addEventListener('pointercancel', () => { if (grab) grab.held = false; grab = null; });
$('#feed').onclick = () => { idle = 0; eatSnack(snacks.find(s => !s.wait)); };
$('#next').onclick = () => { model = (model + 1) % 10; hop(me, 1.2); play('pop'); dirty = true; };
$('#xray').onclick = e => { xray = !xray; e.currentTarget.ariaPressed = xray; document.documentElement.classList.toggle('xray', xray); dirty = true; };
$('#sound').onclick = e => { const v = e.currentTarget.ariaPressed !== 'true'; e.currentTarget.ariaPressed = v; sound(v); if (v) setTimeout(() => play('pop'), 60); };
addEventListener('keydown', e => { if (front_ === 'try' && !e.metaKey && !e.altKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); deck.decide(e.key === 'ArrowLeft'); } });
let size = ''; const fit = () => { const k = innerWidth + 'x' + canvas.clientHeight; if (k === size) return; size = k; jobs.length = 0; measureAll(); lay(); deck.fit(); dirty = true; };
addEventListener('resize', fit); addEventListener('scroll', () => (dirty = true), { passive: true }); addEventListener('load', () => { measureAll(); dirty = true; }); fit(); lens.x = cx; lens.y = f - r; requestAnimationFrame(frame); ahead();
