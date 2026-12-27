/* The wardrobe. Each thumbnail is the creature itself, drawn small with that one thing changed. */
import { say } from './words.js';
import { use } from './core.js';
import { COATS } from './materials.js';
import { STYLES, EARS, EYES, PATTERNS, SPECIALS, born, creature, REST, FORMS } from './creature.js';
import { HATS, EXTRAS, CAST } from './costumes.js';

export const look = born(5, { hat: 15, acc: 11, eye: 4 });
const COLORS = ['Orange', 'Raspberry', 'Mint', 'Blue', 'Lemon', 'Lilac', 'Milk', 'Night', 'Peach', 'Teal', 'Cocoa', 'Neon', 'Silver', 'Gold'].map(q => say(q));
const TABS = [['Style', 'st', STYLES], ['Colour', 'col', COLORS], ['Hat', 'hat', HATS], ['Ears', 'ear', EARS], ['Eyes', 'eye', EYES], ['Pattern', 'pat', PATTERNS], ['Extra', 'acc', EXTRAS], ['Only here', 'sp', null], ['Costume', 'cos', CAST]].map(([n, ...more]) => [say(n), ...more]);
export function closet(el, changed) {
  const tabs = el.querySelector('[role=tablist]'), grid = el.querySelector('.grid'), tag = el.querySelector('#wearing'); let tab = 2, jobs = [], timer = 0;
  const thumb = (c, d, head) => { const k = 2, n = 76; c.width = c.height = n * k; use(c.getContext('2d')).scale(k, k); const F = FORMS[d.st]; if (head) { const r = 21 / F.hw; creature(d, REST, n / 2, n * .62 - F.ey * r, r); } else creature(d, REST, n / 2, n * (d.st === 9 ? .88 : .93), (d.cos || d.hat ? 23 : 27) * Math.min(1.15, 1.95 / -F.top)); };
  function work() { const end = performance.now() + 7; while (jobs.length && performance.now() < end) thumb(...jobs.shift()); timer = jobs.length ? requestAnimationFrame(work) : 0; }
  const list = () => TABS[tab][2] ?? SPECIALS[look.st].slice(1);
  function put(key, i) { look[key] = i; if (key === 'st') { look.sp = 0; } if (key !== 'cos' && ['hat', 'ear', 'eye', 'pat', 'acc'].includes(key)) look.cos = 0; }
  function wear(i) { put(TABS[tab][1], i); changed(); fill(false); tell(); }
  const tell = () => { tag.textContent = [COLORS[look.col], STYLES[look.st], look.cos ? CAST[look.cos] : [look.hat && HATS[look.hat], look.acc && EXTRAS[look.acc]].filter(Boolean).join(say(' and '))].filter(Boolean).join(', '); };
  function fill(top = true) {
    const [, key] = TABS[tab]; tabs.querySelectorAll('button').forEach((b, i) => { b.ariaSelected = i === tab; b.tabIndex = i === tab ? 0 : -1; if (i === 7) b.textContent = SPECIALS[look.st][0]; }); grid.setAttribute('aria-labelledby', 'tab' + tab);
    const L = list(); jobs = []; if (grid.dataset.tab !== tab + '' || grid.children.length !== L.length) { grid.dataset.tab = tab; grid.replaceChildren(...L.map((_, i) => { const b = document.createElement('button'), c = document.createElement('canvas'), s = document.createElement('span'); b.type = 'button'; c.ariaHidden = 'true'; b.append(c, s); b.onclick = () => wear(i); return b; })); }
    L.forEach((n, i) => { const b = grid.children[i]; b.lastChild.textContent = n; b.ariaPressed = look[key] === i; const d = { ...look, [key]: i }; if (key === 'st') d.sp = 0; if (['hat', 'ear', 'eye', 'pat', 'acc', 'sp'].includes(key)) d.cos = 0; if (key === 'ear') d.hat = 0; jobs.push([b.firstChild, d, ['hat', 'ear', 'eye'].includes(key)]); }); if (top) grid.scrollTop = 0; if (!timer) timer = requestAnimationFrame(work);
  }
  TABS.forEach(([n], i) => { const b = document.createElement('button'); b.type = 'button'; b.role = 'tab'; b.id = 'tab' + i; b.setAttribute('aria-controls', 'pieces'); b.textContent = n; b.onclick = () => { tab = i; fill(); b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }; tabs.append(b); });
  tabs.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); tab = (tab + d + TABS.length) % TABS.length; fill(); tabs.children[tab].focus(); };
  el.querySelector('#surprise').onclick = () => { const any = n => Math.floor(Math.random() * n); Object.assign(look, { st: any(10), col: any(14), hat: any(18), ear: any(7), eye: any(7), pat: Math.random() < .5 ? any(6) : 0, acc: any(12), cos: Math.random() < .25 ? 1 + any(17) : 0 }); look.sp = any(SPECIALS[look.st].length - 1); changed(); fill(false); tell(); };
  const see = new IntersectionObserver(e => { if (e.some(q => q.isIntersecting)) { see.disconnect(); fill(); tell(); } }, { rootMargin: '100%' }); see.observe(el);
}
