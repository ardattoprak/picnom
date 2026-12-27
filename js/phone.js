/* A small working copy of the app's main screen. */
import { say, num } from './words.js';
import { g, use, S, clamp, mix, ease, calm, layer, paint, box, dot, poly, round, wired } from './core.js';
import { PRINTS, PICS, flat } from './photos.js';
import { actor, born, step, pose, creature, shadow, feed, gulp, hop, meal, mouthY } from './creature.js';
import { world } from './worlds.js';
import { play } from './sound.js';

const DECK = [0, 1, 3, 2, 4, 7, 5, 6], RED = '#c22f4e', GREEN = '#23784a';
export function phone(el, { burst }) {
  const canvas = el.querySelector('canvas'), ctx = canvas.getContext('2d'), $ = q => el.querySelector(q), tell = $('[role=status]');
  let W = 0, H = 0, dpr = 2, k = 0, log = [], card = { x: 0, y: 0, s: 1 }, drag = null, gone = null, done = false, t = 0;
  const me = actor(born(0));
  const kept = () => log.filter(v => !v).length, eaten = () => DECK.filter((_, i) => log[i]), mb = () => Math.round(eaten().reduce((s, i) => s + PICS[i].mb, 0) * 10) / 10;
  const home = () => ({ x: W / 2, y: H * .37, w: W * .66 }), feet = () => ({ y: H * .79, r: W * .15 });
  function fit() { W = canvas.clientWidth; H = canvas.clientHeight; dpr = Math.min(3, (devicePixelRatio || 1) * 1.2); canvas.width = W * dpr; canvas.height = H * dpr; }
  function show() {
    $('.bar i').style.width = k / DECK.length * 100 + '%'; $('#kept').textContent = kept(); $('#undo').disabled = !log.length || done; const end = k >= DECK.length; el.classList.toggle('end', end); el.classList.toggle('done', done); $('#no').disabled = $('#yes').disabled = end;
    if (end) { const n = eaten().length; $('#sum').textContent = n ? say(n > 1 ? '{n} photos, {mb} MB' : '{n} photo, {mb} MB', { n, mb: num(mb()) }) : say('All kept'); $('#really').textContent = n ? say('Delete {n}', { n }) : say('Start again'); $('#light').textContent = say('{mb} MB lighter', { mb: num(mb()) }); }
  }
  /** Fast fingers do not have to wait for it to chew. */
  const hurry = () => { gone = null; if (me.mv) { me.mv = null; gulp(me); me.done(); } };
  function decide(del) {
    if (k >= DECK.length) return; hurry(); const h = home(), im = PRINTS[DECK[k]]; log.push(del); tell.textContent = say(del ? 'Delete: ' : 'Keep: ') + say(PICS[DECK[k]].n);
    if (del) { feed(me, 0, im, h.x + card.x, h.y + card.y, h.w); me.done = () => { me.b.t = Math.min(1, me.b.v + .13); play('chomp'); show(); }; } else { gone = { im, x: h.x + card.x, y: h.y + card.y, t: 0 }; hop(me, .6); play('pop'); }
    k++; card = { x: 0, y: 0, s: .8 }; show(); if (k >= DECK.length && document.activeElement?.closest('.keys')) setTimeout(() => $('#really').focus({ preventScroll: true }), 50);
  }
  const again = () => { k = 0; log = []; done = false; me.b.t = 0; show(); };
  $('#no').onclick = () => decide(true); $('#yes').onclick = () => decide(false);
  $('#undo').onclick = () => { if (!log.length) return; hurry(); k--; if (log.pop()) me.b.t = Math.max(0, me.b.t - .13); card = { x: 0, y: H * .3, s: .2 }; play('back'); tell.textContent = say('Undone'); show(); };
  $('#really').onclick = () => { if (!eaten().length) return again(); done = true; hop(me, 2); burst(); show(); tell.textContent = $('#light').textContent; $('#more').focus({ preventScroll: true }); }; $('#more').onclick = again;
  canvas.addEventListener('pointerdown', e => { if (k >= DECK.length) return; drag = { x: e.clientX, y: e.clientY }; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => { if (drag) { card.x = e.clientX - drag.x; card.y = (e.clientY - drag.y) * (e.pointerType === 'mouse' ? .6 : .15); } });
  const end = () => { if (!drag) return; drag = null; if (Math.abs(card.x) > W * .2) decide(card.x < 0); }; canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', () => (drag = null));
  const trash = (x, y, s) => { paint(round(x - s * .6, y - s * .45, s * 1.2, s * 1.35, s * .16), '#fff'); paint(round(x - s * .8, y - s * .78, s * 1.6, s * .24, s * .1), '#fff'); paint(round(x - s * .26, y - s * 1, s * .52, s * .3, s * .1), '#fff'); for (const d of [-.26, 0, .26]) box(RED, x + d * s - s * .045, y - s * .2, s * .09, s * .8); };
  const heart_ = (x, y, s) => paint(() => { g.moveTo(x, y + s * .9); g.bezierCurveTo(x - s * 1.6, y - s * .1, x - s * .8, y - s * 1.2, x, y - s * .34); g.bezierCurveTo(x + s * .8, y - s * 1.2, x + s * 1.6, y - s * .1, x, y + s * .9); }, '#fff');
  function frame(dt, xray) {
    if (!W) fit(); if (!calm()) t += dt; const h = home(), ft = feet(), near = clamp(-card.x / (W * .3)); me.want = near * .9; me.gx = clamp(card.x / W); me.gy = -.7; if (calm()) { me.m.v = me.want; if (me.mv) me.mv.p = 1; }
    step(me, dt); if (!drag) { const q = 1 - Math.exp(-dt * 12); card.x += (0 - card.x) * q; card.y += (0 - card.y) * q; card.s += (1 - card.s) * q; }
    if (gone && (gone.t += dt * 2.6) >= 1) gone = null;
    use(ctx); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const draw = () => {
      if (S.wire) { g.fillStyle = '#10276b'; CanvasRenderingContext2D.prototype.fillRect.call(g, 0, 0, W, H); } world(0, W, H, ft.y, W / 2, dpr); const s = { ...pose(me), grown: 1, nap: 0 }; shadow(0, W / 2, ft.y, ft.r, s); creature(me.d, s, W / 2, ft.y, ft.r);
      const print = (i, x, y, w, a, tint) => { layer(() => { g.translate(x, y); g.rotate(a); const H1 = w * 184 / 170; flat(PRINTS[DECK[i]], 0, 0, w, H1); if (tint) { g.globalAlpha = Math.min(.82, Math.abs(tint) * 1.1); box(tint < 0 ? RED : GREEN, -w / 2, -H1 / 2, w, H1); g.globalAlpha = Math.min(1, Math.abs(tint) * 1.6); (tint < 0 ? trash : heart_)(0, 0, w * .17); g.globalAlpha = 1; } }); };
      if (k + 1 < DECK.length) print(k + 1, h.x, h.y + H * .012, h.w * .94, .035); if (k < DECK.length) print(k, h.x + card.x, h.y + card.y, h.w * card.s, card.x / W * .35, drag || Math.abs(card.x) > 4 ? clamp(card.x / (W * .28), -1, 1) : 0);
      if (gone) { const e = ease(gone.t); flat(gone.im, mix(gone.x, W * .88, e), mix(gone.y, H * .07, e) - Math.sin(e * 3.1) * H * .05, h.w * mix(1, .08, e), h.w * 1.08 * mix(1, .08, e), e * .6); } meal(me, W / 2, ft.y, ft.r);
    };
    if (xray) wired(draw); else draw();
  }
  show(); return { frame, decide, fit };
}
