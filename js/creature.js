/* Picnom itself: ten bodies, one face, and the springs that make it feel alive. */
import { say } from './words.js';
import { g, use, S, TAU, calm, clamp, mix, ease, mod, rnd, layer, paint, ink, within, box, dot, glow, poly, open, smooth, curve, ell, arc, quad, round, heart, star, twinkle, mirror, fur } from './core.js';
import { mat, COATS, HOT, SUN, SEA, SNOW, RED, LEAF, POT, PETAL, TONE, SMALL } from './materials.js';
import { hat, wearBehind, wear, glasses, costume, COVERS, FEELERS, EXTRA_INKS } from './costumes.js';
import { BITES, PRINTS, eat, flat, gape } from './photos.js';

export const STYLES = ['Fluffy', 'Jelly', 'Mochi', 'Pixel', 'Origami', 'Knit', 'Doodle', 'Clay', 'Flower', 'Balloon'].map(q => say(q));
/* Right half of the outline, then where things sit: top, ey/ex/er eyes, my mouth, ny/nw neck, hw hat width. Feet are at 0, up is negative. */
export const FORMS = [
  { pts: [[0, -2], [.52, -1.88], [.8, -1.34], [1, -.66], [.88, -.1], [.4, 0]], top: -1.97, ey: -1.38, ex: .36, er: .215, my: -1.08, ny: -.84, nw: .93, hw: .56, belly: [0, -.44, .6, .36], arm: 1, foot: 1 },
  { pts: [[0, -1.62], [.54, -1.56], [.78, -1.14], [1, -.42], [1.1, -.08], [.9, 0]], top: -1.6, ey: -.98, ex: .38, er: .2, my: -.7, ny: -.44, nw: 1, hw: .54 },
  { pts: [[0, -1.36], [.74, -1.26], [1.2, -.74], [1.12, -.15], [.6, 0]], top: -1.34, ey: -.76, ex: .56, er: .15, my: -.62, ny: -.3, nw: 1.16, hw: .6 },
  { pts: [[0, -1.74], [.7, -1.62], [1, -1.05], [1, -.32], [.74, 0]], top: -1.72, ey: -1.06, ex: .42, er: .24, my: -.72, ny: -.44, nw: 1, hw: .58, arm: 1, foot: 1 },
  { pts: [[0, -1.86], [.62, -1.72], [1, -1.08], [.86, -.34], [.44, 0]], top: -1.8, ey: -1.14, ex: .4, er: .2, my: -.8, ny: -.5, nw: .9, hw: .58, arm: 1 },
  { pts: [[0, -1.86], [.5, -1.74], [.86, -1.28], [1, -.68], [.86, -.12], [.42, 0]], top: -1.82, ey: -1.12, ex: .42, er: .19, my: -.82, ny: -.52, nw: .99, hw: .58, belly: [0, -.36, .52, .3], arm: 1, foot: 1 },
  { pts: [[0, -2], [.56, -1.88], [.76, -1.28], [.84, -.55], [.76, -.05], [.3, 0]], top: -1.97, ey: -1.36, ex: .34, er: .2, my: -1.05, ny: -.78, nw: .82, hw: .56, arm: 1, foot: 1 },
  { pts: [[0, -1.8], [.46, -1.68], [.78, -1.2], [1.04, -.52], [.86, -.06], [.35, 0]], top: -1.76, ey: -1.1, ex: .38, er: .21, my: -.8, ny: -.52, nw: 1.02, hw: .56, belly: [0, -.34, .58, .28], arm: 1, foot: 1 },
  { pts: [[0, -2.2], [.5, -2.05], [.7, -1.54], [.5, -1.03], [0, -.88]], top: -2.16, ey: -1.6, ex: .29, er: .17, my: -1.34, ny: -.8, nw: .2, hw: .46 },
  { pts: [[0, -2.06], [.62, -1.92], [.96, -1.32], [.72, -.64], [.16, -.24]], top: -2.04, ey: -1.4, ex: .38, er: .2, my: -1.1, ny: -.78, nw: .8, hw: .56, arm: 1 },
];
export const EARS = ['None', 'Bear', 'Cat', 'Bunny', 'Antenna', 'Horns', 'Mouse'].map(q => say(q)), EYES = ['Shiny', 'Round', 'Sleepy', 'Dots', 'Stars', 'Hearts', 'Cat eyes'].map(q => say(q)), PATTERNS = ['Plain', 'Spots', 'Stripes', 'Hearts', 'Confetti', 'Stars'].map(q => say(q));
/** How each style is born: colour, ears, eyes, pattern, hat. */
export const born = (st, more) => ({ st, col: [0, 1, 6, 4, 3, 5, 2, 3, 1, 0][st], ear: [1, 0, 2, 4, 2, 1, 2, 4, 0, 3][st], eye: [1, 0, 3, 0, 0, 0, 1, 0, 0, 0][st], pat: st === 7 ? 1 : 0, hat: st ? 0 : 1, acc: 0, cos: 0, sp: 0, ...more });
/** Standing still: squash, mouth, belly, gaze, lean, blink, chew, happy, asleep, grown, time. */
export const REST = { sq: 0, m: 0, b: 0, lx: 0, ly: .1, lean: 0, bl: 1, chew: 0, happy: 0, nap: 0, grown: 1, t: 1 };
/* What growing does: a young one is smaller and rounder, with a large face, and has no arms or feet yet. */
export const build = n => { n = clamp(n, 0, 1.06); return { size: mix(.68, 1, n), squat: mix(.84, 1, n), face: mix(1.24, 1, n), dummy: n < .3, foot: n >= .3, arm: n >= .6 }; };
export const mouthY = (st, grown = 1) => { const f = FORMS[st], b = build(grown), mid = (f.ey + f.my) / 2; return mid * b.squat * b.size + (f.my - f.ey) / 2 * b.face * b.size; };

const INK = '#3a1420', SIDES = [-1, 1], PHOTO = ['#ff8fa3', '#6fa8c9', '#f1c45a', '#6b3558'];
const SPOT = [[-.74, .3, .15], [.78, .44, .12], [-.66, .64, .11], [.62, .76, .11], [.06, .94, .12], [.84, .14, .1], [-.86, .08, .09], [-.3, .86, .07]];

/* ---------- face ---------- */
function eyes(d, f, s) {
  const night = d.col === 7 && d.st !== 8, line = night ? '#fff8e8' : INK, r = f.er, c = COATS[d.col];
  for (const k of SIDES) {
    const x = k * f.ex, y = f.ey, lx = s.lx * r * .3, ly = s.ly * r * .3;
    g.save(); g.translate(x, y);
    if (s.nap > .5) ink(arc(0, -r * .2, r * .75, r * .75, 0, .3, Math.PI - .3), line, .06);
    else if (s.happy) ink(arc(0, r * .4, r * .75, r * .75, 0, Math.PI + .3, TAU - .3), line, .06);
    else {
      g.scale(1, Math.max(s.bl, .08));
      if (d.eye === 0) { if (night) dot(c.p, 0, 0, r * 1.2, r * 1.32); dot(INK, lx * .3, ly * .3, r, r * 1.14); dot(night ? '#5b4a9a' : '#7a3a4c', lx * .3, ly * .3 + r * .55, r * .62, r * .4); dot('#fff', lx * .4 - r * .3, ly * .4 - r * .42, r * .36); dot('#fff', lx * .4 + r * .36, ly * .4 + r * .36, r * .16); }
      if (d.eye === 1 || d.eye === 2) { dot('#fffdf8', 0, 0, r * 1.08, r * 1.16); if (S.st === 6) ink(arc(0, 0, r * 1.08, r * 1.16, 0, 0, TAU), INK, .03); dot(INK, lx, ly, r * .64); dot('#fff', lx - r * .2, ly - r * .24, r * .21); }
      if (d.eye === 2) { within(arc(0, 0, r * 1.14, r * 1.22, 0, 0, TAU), () => box(d.st === 8 ? PETAL.d : c.d, -r * 1.3, -r * 1.4, r * 2.6, r * 1.34)); ink(open([[-r * 1.12, -r * .04], [r * 1.12, -r * .04]]), INK, .035); }
      if (d.eye === 3) { dot(line, lx * .4, ly * .4, r * .52, r * .62); if (!night) dot('#fff', lx * .4 - r * .15, ly * .4 - r * .2, r * .15); }
      if (d.eye === 4) { dot('#fffdf8', 0, 0, r * 1.12, r * 1.2); dot(INK, lx * .6, ly * .6, r * .92, r * .98); paint(star(lx * .8, ly * .8 + r * .03, r * .72), '#ffd34e'); dot('#fff', lx * .8 - r * .36, ly * .8 - r * .42, r * .17); }
      if (d.eye === 5) { const h = heart(lx * .4, ly * .4 + r * .02, r * 1.12); ink(h, '#fffdf8', r * .34); paint(h, '#f0305e'); dot('rgba(255,255,255,.85)', lx * .4 - r * .5, ly * .4 - r * .42, r * .2, r * .14, -.6); }
      if (d.eye === 6) { dot(INK, 0, 0, r * 1.16, r * 1.2); dot(d.col === 11 || d.col === 4 ? '#46b4f2' : '#c6e84a', 0, 0, r * 1.02, r * 1.06); dot('rgba(255,255,255,.35)', 0, r * .5, r * .7, r * .42); dot(INK, lx, ly * .6, r * .26, r * .86); dot('#fff', lx - r * .34, ly * .6 - r * .4, r * .22); }
    }
    g.restore();
    if (!s.happy || s.nap > .5) dot(d.col === 1 && d.st !== 8 ? 'rgba(255,255,255,.42)' : 'rgba(255,72,96,.36)', x + k * r * .75, y + r * 1.5, r * .62, r * .38);
  }
  const m = clamp(s.m, 0, 1.15), y = f.my + m * .05, k = f.er / .2;
  if (m <= .08 && s.chew <= 0 && build(s.grown).dummy) { // a baby has a dummy until it opens its mouth
    const c = [3, 5, 7].includes(d.col) ? COATS[4] : COATS[3];
    ink(arc(0, y + .15 * k, .07 * k, .07 * k, 0, 0, TAU), c.d, .04 * k); dot(c.b, 0, y + .02 * k, .17 * k, .11 * k); dot(c.l, 0, y + .02 * k, .065 * k, .05 * k);
  } else if (m > .08) {
    const w = mix(.1, .36, m) * k, h = .33 * m * k, hole = ell(0, y, w, h);
    paint(hole, '#6e1628'); within(hole, () => { dot('#ff6f7d', 0, y + h * .85, w * .75, h * .55); if (d.st === 0 || d.st === 8) for (const q of SIDES) box('#fffdf8', q * w * .36 - .045, y - h - .02, .09, .12); });
  } else {
    const q = Math.sin(s.chew * 20) * .5 + .5, u = .075 * k;
    ink(s.chew > 0 ? quad(-.1 * k, y + q * .02, 0, y + .08 - q * .13, .1 * k, y + q * .02)
      : d.ear === 2 || d.st === 2 ? () => { g.arc(-u, y - .02, u, .1, Math.PI - .1); g.moveTo(u * 2, y - .01); g.arc(u, y - .02, u, .1, Math.PI - .1); }
        : arc(0, y - .08, .13 * k, .13 * k, 0, .45, Math.PI - .45), night ? '#fff8e8' : '#6e1628', .045);
  }
}

function ears(d, f, c, front) {
  if (!d.ear || (d.ear === 4) !== front || (COVERS.includes(d.cos) && (d.ear === 3 || d.ear === 4)) || (FEELERS.includes(d.cos) && d.ear === 4)) return;
  const y = f.top + .2, inner = p => { if (S.st !== 6 && S.st !== 5) paint(p, S.st === 1 ? 'rgba(255,255,255,.35)' : d.col === 7 ? c.l : '#ffb3b0'); };
  for (const s of SIDES) {
    const x = s * f.hw * .92;
    if (d.ear === 1) { mat(ell(x, y - .02, .24, .25), [x, y, .24, .25], c, SMALL); inner(ell(x, y + .01, .12, .13)); }
    if (d.ear === 2) { mat(poly([[x - s * .3, y + .12], [x + s * .1, y - .4], [x + s * .26, y + .3]]), [x, y - .05, .3, .36], c, SMALL); inner(poly([[x - s * .12, y + .02], [x + s * .08, y - .24], [x + s * .15, y + .12]])); }
    if (d.ear === 3) { const X = x * .72 + s * .08; mat(ell(X, y - .42, .17, .52, s * .16), [X, y - .42, .18, .52], c, SMALL); inner(ell(X, y - .42, .08, .36, s * .16)); }
    if (d.ear === 4) { const X = x * .62; ink(quad(X, y - .08, X, y - .36, X + s * .14, y - .48), S.st === 6 ? '#2b2530' : c.d, .055); mat(ell(X + s * .15, y - .54, .12, .12), [X + s * .15, y - .54, .12, .12], d.col === 4 ? HOT : SUN, { small: 1, q: .07 }); }
    if (d.ear === 5) { const X = x * .92; mat(curve([[X - s * .16, y + .06], [X + s * .02, y - .2], [X + s * .2, y - .38], [X + s * .24, y - .1], [X + s * .12, y + .18]]), [X, y - .1, .22, .28], SNOW, { small: 1, q: .07 }); }
    if (d.ear === 6) { mat(ell(x + s * .14, y - .1, .34, .35), [x + s * .14, y - .1, .34, .35], c, SMALL); inner(ell(x + s * .14, y - .07, .2, .21)); }
  }
}

function pattern(d, f, c, body) {
  if (!d.pat || S.st === 5) return;
  const X = Math.max(...f.pts.map(p => p[0])), o = d.st === 8 ? -.88 : 0, H = d.st === 8 ? 1.3 : -f.top, tint = d.col === 7 ? c.l : c.d;
  within(body, () => {
    if (d.pat < 3) g.globalAlpha *= S.st === 2 ? .75 : .6;
    if (d.pat === 1) for (const [x, y, r] of SPOT) paint(ell(x * X, o - y * H, r, r * .92), tint);
    if (d.pat === 2) { for (const s of SIDES) for (const y of [.16, .34, .52, .7]) ink(quad(s * X * 1.1, o - H * (y + .06), s * X * .86, o - H * y, s * X * .68, o - H * (y + .03)), tint, .11); for (const x of [-.16, 0, .16]) ink(open([[x, o - H * 1.02], [x * .8, o - H * .9]]), tint, .11); }
    if (d.pat === 3) for (const [x, y, r] of SPOT) paint(heart(x * X, o - y * H, r * .95), tint);
    if (d.pat === 4) for (let i = 0; i < 34; i++) { const x = (rnd(i + 2) * 2 - 1) * X, y = o - rnd(i + 60) * H, a = rnd(i) * TAU; if (Math.abs(x) < f.ex + f.er * 1.5 && y > f.ey - f.er * 1.6 && y < f.my + .22) continue; ink(open([[x, y], [x + Math.cos(a) * .08, y + Math.sin(a) * .08]]), ['#fff', '#ffd34e', '#ff5c8a', '#4bb8f0', '#7bd88f'][i % 5], .05); }
    if (d.pat === 5) SPOT.forEach(([x, y, r], i) => paint(star(x * X, o - y * H, r * 1.3, rnd(i) * .8), d.st === 8 ? tint : d.col === 4 || d.col === 13 ? '#fffdf6' : '#ffd84d'));
  });
}

/* ---------- the one extra only this style has: fillings, toppings, prints ---------- */
export const SPECIALS = [['Fur', 'Short', 'Long', 'Curly', 'Spiky'], ['Inside', 'Empty', 'Berries', 'Stars', 'Fish'], ['Topping', 'Plain', 'Sesame', 'Chocolate', 'Matcha'], ['Pixels', 'Medium', 'Big', 'Fine', 'Old screen'], ['Paper', 'Plain', 'Polka dots', 'Stripes', 'Newspaper'],
  ['Stitch', 'Plain', 'Zigzag', 'Heart', 'Cable'], ['Pen', 'Fine', 'Marker', 'Crayon', 'Ballpoint'], ['Trim', 'Plain', 'Buttons', 'Beads', 'Two-tone'], ['Petals', 'Round', 'Daisy', 'Heart', 'Sunflower'], ['Kind', 'Plain', 'Confetti', 'Foil', 'Glow']].map(l => l.map(q => say(q)));
const LN = p => poly(p)(), oval = (x, y, rx, ry, a = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(rx, .001), Math.max(ry, .001), a, 0, TAU); };
const KNIT=[null,(x,y)=>mod(y+Math.abs(mod(x,.75)-.375)*.9,.62)<.2,(x,y)=>{const X=x/.37,Y=-(y+.4)/.37,Q=X*X+Y*Y-1;return Q*Q*Q-X*X*Y*Y*Y<0||(y<-1.5&&y>-1.7)},(x,y)=>Math.abs(mod(x+Math.sin(y*7)*.09+.25,.5)-.25)<.085];
function special(d,F,c,s,body){const k=d.sp;if(!k)return;g.save();g.beginPath();body();g.clip();g.lineCap=g.lineJoin='round';const H=-F.top;
 if(S.st===1){g.globalAlpha*=.85;const P=[[-.72,-.3],[.7,-.36],[-.3,-.24],[.28,-.2],[-.5,-1.2],[.46,-1.26],[0,-1.38]];P.slice(0,k===3?4:7).forEach(([x,y],i)=>{const v=y+Math.sin(s.t*1.3+i*2)*.025;
   if(k===1){g.save();g.translate(x,v);g.rotate((rnd(i)-.5)*.9);g.fillStyle=d.col===1?'#b3163f':'#e8304f';g.beginPath();heart(0,0,.13)();g.fill();g.fillStyle='#4aa65a';g.beginPath();star(0,-.1,.08)();g.fill();for(const[a,b]of[[-.05,0],[.05,0],[0,.06]])dot('#ffe9a0',a,b,.012);g.restore()}
   if(k===2){g.fillStyle=d.col===4?'#ff5c8a':'#ffe14a';g.beginPath();star(x,v,.13,rnd(i)+s.t*.2)();g.fill()}
   if(k===3){const q=i%2?-1:1,X=x+Math.sin(s.t*.8+i*1.7)*.12;g.fillStyle=i%2?'#ff8a3c':'#ffd34e';if(d.col===0)g.fillStyle=i%2?'#2f6bc4':'#fff';g.beginPath();g.ellipse(X,v,.15,.09,0,0,TAU);g.moveTo(X-q*.12,v);g.lineTo(X-q*.25,v-.09);g.lineTo(X-q*.25,v+.09);g.fill();dot(INK,X+q*.08,v-.015,.018)}})}
 if(S.st===2){if(k===1)for(let i=0;i<34;i++){const x=(rnd(i+3)*2-1)*1.02,y=F.top+.06+x*x*.42+rnd(i+41)*.3;g.save();g.translate(x,y);g.rotate(rnd(i)*TAU);dot(i%3?'#3d2a22':'#fff4d8',0,0,.05,.026);g.restore()}
  if(k===2){g.fillStyle='#6b3a26';g.beginPath();g.moveTo(-1.3,-1.6);const E=[[-1.3,-.7],[-1.12,-.42],[-.98,-.72],[-.86,-.92],[-.7,-1],[-.56,-.98],[-.42,-1.04],[-.26,-1.0],[-.12,-.93],[.02,-1.03],[.2,-1.05],[.36,-.98],[.5,-1.02],[.68,-1],[.82,-.86],[.94,-.5],[1.06,-.62],[1.3,-.75]];for(let i=0;i<E.length-1;i++)g.quadraticCurveTo(E[i][0],E[i][1],(E[i][0]+E[i+1][0])/2,(E[i][1]+E[i+1][1])/2);g.lineTo(1.3,-1.6);g.fill();g.fillStyle='rgba(255,255,255,.45)';oval(-.42,-1.17,.2,.035,-.22);g.fill()}
  if(k===3){for(let i=0;i<240;i++){const x=(rnd(i+7)*2-1)*1.15,t=rnd(i+300)**1.7;oval(x,F.top+x*x*.5+t*.62,.03,.024);g.fillStyle=i%3?'#7fae4e':'#a5cc72';g.globalAlpha=1-t*.55;g.fill()}}}
 if(S.st===4){g.globalAlpha*=d.col===6?.55:.5;g.fillStyle=g.strokeStyle=d.col===6?c.d:'#fffdf6';
  if(k===1)for(let j=0;j<9;j++)for(let i=-5;i<6;i++){oval(i*.25+(j%2)*.125,-.08-j*.23,.05,.05);g.fill()}
  if(k===2){g.lineWidth=.07;for(let i=-9;i<10;i++){g.beginPath();g.moveTo(i*.25,.1);g.lineTo(i*.25+1.1,-2.1);g.stroke()}}
  if(k===3){g.globalAlpha=.86;g.fillStyle='#f4efe2';g.fillRect(-2,-3,4,4);g.globalAlpha=.5;g.fillStyle=c.d;g.rotate(-.1);for(let j=0;j<22;j++)for(let i=0;i<4;i++){const x=-1.1+i*.56,w=.46*(j%5===4?.5:1);g.fillRect(x,-1.95+j*.09,w,j%11===0?.06:.022)}g.rotate(.1);g.globalAlpha=.22;g.fillStyle=c.d;g.beginPath();LN([[.12,-2],[1.3,-2],[1.3,.1],[-.2,.1],[.3,-.83]]);g.fill()}}
 if(S.st===7){if(k===1)for(const y of[-.42,-.17]){mat(ell(0,y,.1,.1),[0,y,.1,.1],d.col===1?SUN:HOT,SMALL);for(const[a,b]of[[-.03,-.03],[.03,-.03],[-.03,.03],[.03,.03]])dot('rgba(60,20,40,.6)',a,y+b,.013)}
  if(k===2)SPOT.concat([[-.45,.26,.1],[.4,.2,.1],[.3,.95,.1],[-.94,.42,.1],[.95,.4,.1]]).forEach(([x,y],i)=>{const B=[SUN,HOT,COATS[2],COATS[6],COATS[3]][i%5];mat(ell(x*.94,-y*H,.085,.085),[x*.94,-y*H,.085,.085],B===c?COATS[5]:B,SMALL)});
  if(k===3){const o=COATS[[4,6,6,6,1,6,1,5][d.col]??6];g.globalAlpha*=.8;g.strokeStyle=o.b;for(let i=0;i<5;i++){g.lineWidth=.1+rnd(i)*.07;g.beginPath();g.moveTo(-1.2,-.1-i*.44);g.bezierCurveTo(-.5,-.75-i*.44,.35,.35-i*.44,1.2,-.42-i*.44);g.stroke()}}}
 if(S.st===9){if(k===1)for(let i=0;i<30;i++){const x=(rnd(i+2)*2-1)*.85,y=-.35-rnd(i+60)*1.6,a=rnd(i)*TAU+Math.sin(s.t+i)*.3;if(Math.abs(x)<F.ex+F.er*1.4&&y>F.ey-F.er*1.5&&y<F.my+.2)continue;g.save();g.translate(x,y+Math.sin(s.t*1.2+i)*.02);g.rotate(a);box(['#f2638a','#ffc21f','#1f56bd','#a986e6','#2fae7c'][i%5],-.075,-.045,.15,.09);g.restore()}
  if(k===2){g.fillStyle='#fff';g.globalAlpha=.5;g.beginPath();LN([[-1.1,-1.72],[.1,-2.2],[.35,-2.2],[-1.1,-1.5]]);g.fill();g.globalAlpha=.3;g.beginPath();LN([[-1,-.72],[1.1,-1.62],[1.1,-1.3],[-.75,-.5]]);g.fill();g.globalAlpha=.55;g.strokeStyle=c.d;g.lineWidth=.03;for(let i=0;i<13;i++){const a=i/13*TAU,x=Math.cos(a)*.9,y=-1.3+Math.sin(a)*.72;g.beginPath();g.moveTo(x*1.2,-1.3+(y+1.3)*1.2);g.lineTo(x*.86,-1.3+(y+1.3)*.88);g.stroke()}}
  if(k===3){const G=g.createRadialGradient(0,-1.1,.05,0,-1.2,1.05);G.addColorStop(0,'rgba(255,248,190,.95)');G.addColorStop(.45,'rgba(255,240,160,.5)');G.addColorStop(1,'rgba(255,240,160,0)');g.fillStyle=G;g.fillRect(-1.5,-2.4,3,3)}}
 g.restore()}
/* ---------- body ---------- */
/** One creature, feet at 0,0 and about two units tall. */
export function pic(d, s) {
  const grown = build(s.grown), F = FORMS[d.st], f = { ...F, arm: F.arm && grown.arm, foot: F.foot && grown.foot }, c = COATS[d.col], st = (S.st = d.st);
  S.jit = st === 6 && !calm() ? Math.floor(s.t * 6) : 0; S.pen = st === 6 ? d.sp : 0;
  g.save();
  const q = clamp(s.sq, -.28, .28), sway = calm() ? 0 : 1;
  if (st === 9) g.translate(0, -.1 + sway * Math.sin(s.t * 1.8) * .05);
  g.scale(1 - q * .7, (1 + q) * grown.squat);
  if (st === 1 || st === 8) g.transform(1, 0, -s.lean * .16 - q * .12, 1, 0, 0);
  const fat = y => 1 + s.b * (st === 8 ? 0 : .26) * clamp(1 - y / f.ey), pts = mirror(f.pts).map(([x, y]) => [x * fat(y), y]), body = st === 0 ? fur(pts, d.sp) : curve(pts);
  S.wool = null;
  if (st === 5) {
    if (d.pat) S.wool = (x, y) => (d.pat === 2 ? mod(Math.floor((y + 9) / .34), 2) === 0 : d.pat === 4 ? rnd(Math.round(x * 40) * 3 + Math.round(y * 40) * 7) > .86 : SPOT.some(([a, b, r]) => Math.hypot(x - a, y + b * 1.8) < r * (d.pat === 3 ? 1.25 : 1.1)));
    if (d.sp) { const w = S.wool, k = KNIT[d.sp]; S.wool = (x, y) => w?.(x, y) || (!(y > f.ey - .24 && y < f.my + .16 && Math.abs(x) < .74) && k(x, y)); }
  }
  d.cos ? costume.behind(d, f, s) : wearBehind(d, f, s);
  if (st === 8) plant(d, f, c, s); else ears(d, f, c, false);
  if (st === 9) { ink(() => { g.moveTo(0, -.12); g.bezierCurveTo(.12, .1, -.1, .18, .04, .34); }, '#fffdf6', .03); mat(poly([[0, -.26], [.14, -.06], [-.14, -.06]]), [0, -.13, .14, .1], c, SMALL); }
  if (f.foot) for (const k of SIDES) mat(ell(k * .42, -.01, .27, .12), [k * .42, -.01, .27, .12], { ...c, b: st === 5 ? c.b : c.d }, SMALL);
  if (st === 1) for (let i = 0; i < Math.min(7, Math.round(s.b * 8)); i++) layer(() => { // what it ate floats inside
    g.translate((rnd(i + 4) - .5) * 1.3, -.22 - rnd(i + 9) * .35 + Math.sin(s.t * 1.4 + i) * .02); g.rotate(rnd(i) * 3); box('#fffdf8', -.09, -.11, .18, .22); box(PHOTO[i % 4], -.07, -.09, .14, .13);
  });
  const yarn = S.wool;
  if (st === 5 && f.belly && !d.sp) { const [, y0, rx, ry] = f.belly; S.wool = (x, y) => yarn?.(x, y) || (x / (rx * (1 + s.b * .2))) ** 2 + ((y - y0) / ry) ** 2 < 1; }
  if (st === 9 && d.sp === 3) glow(0, -1.2, 1.7, 'rgba(255,240,160,.55)', .7);
  layer(() => {
    if (st === 9 && d.sp === 1) { paint(body, 'rgba(255,255,255,.85)'); g.globalAlpha *= .4; }
    mat(body, [0, f.top / 2, 1, -f.top / 2], st === 8 ? PETAL : c);
  });
  S.wool = yarn;
  if (st === 1) within(body, () => { for (const x of [-.55, -.2, .2, .55]) ink(quad(x * .75, f.top * .86, x * 1.1, f.top * .4, x * 1.7, 0), 'rgba(255,255,255,.22)', .05); });
  if (st === 2) within(body, () => { for (let i = 0; i < 26; i++) dot('rgba(255,255,255,.55)', (rnd(i) * 2 - 1) * 1.1, f.top * (.6 + rnd(i + 30) * .42), .022, .018); });
  if (st === 4) within(body, () => { for (const L of [[[0, -1.86], [-.45, -.95], [0, 0]], [[-1, -1.08], [-.45, -.95]], [[1, -1.08], [.3, -.83], [0, 0]], [[0, -1.86], [.3, -.83]]]) ink(open(L), 'rgba(255,255,255,.5)', .02); });
  if (f.belly && st !== 5 && st !== 6) { const [x, y, rx, ry] = f.belly; paint(ell(x, y, rx * (1 + s.b * .24), ry * (1 + s.b * .14)), c.p); }
  if (![0, 3, 5, 6, 8].includes(st)) special(d, f, c, s, body);
  pattern(d, f, c, body);
  if (d.col > 11) within(body, () => { // silver and gold have light running over them
    const w = Math.max(...f.pts.map(p => p[0])), at = calm() ? .28 : mod(s.t * .3, 1.7);
    for (const [dx, k] of [[0, .26], [.3, .09]]) { const x = -w * 1.7 + (at + dx * .4) * w * 3; ink(open([[x - .4, .1], [x + .5, f.top - .1]]), 'rgba(255,255,255,.45)', k); }
  });
  d.cos ? costume.body(d, f, s, body) : wear(d, f, s);
  if (f.arm) for (const k of SIDES) {
    const a = mix(1.15, -1, Math.max(clamp(s.m), s.up || 0)), n = s.nap;
    const x = mix(k * (f.nw * .93 + Math.cos(a) * .2), k * f.nw * .62, n), y = mix(f.ny + .06 + Math.sin(a) * .22, f.my * .38, n);
    mat(ell(x, y, .29, .125, mix(k * a, k * (Math.PI - .45), n)), [x, y, .24, .22], st === 5 ? { ...c, b: c.l } : c, { small: 1, q: .1 });
  }
  layer(() => { // the face stays round on a squat body, and is larger on a young one
    const mid = (f.ey + f.my) / 2; g.translate(0, mid); g.scale(grown.face, grown.face / grown.squat); g.translate(0, -mid);
    eyes(d, f, s); d.cos ? costume.face(d, f, s) : glasses(d, f);
  });
  ears(d, f, c, true);
  d.cos ? costume.head(d, f, s) : hat(d, f, s);
  S.wool = null;
  g.restore();
}

/** Pot, stem, leaves and petals. */
function plant(d, f, c, s) {
  ink(quad(0, -.6, .06, -.8, 0, -1), LEAF.d, .13);
  const u = s.m * .35, kind = d.sp, n = [10, 16, 8, 13][kind], L = [.36, .42, .37, .4][kind] * (1 + s.b * .3);
  for (const k of SIDES) mat(curve([[k * .02, -.66], [k * .3, -.92 - u * .7], [k * .74, -.98 - u], [k * .5, -.72 - u * .4]]), [k * .36, -.8, .36, .2], LEAF, SMALL);
  mat(poly([[-.5, -.62], [.5, -.62], [.4, 0], [-.4, 0]]), [0, -.31, .5, .31], POT, SMALL);
  mat(round(-.58, -.7, 1.16, .2, .06), [0, -.6, .58, .1], POT, SMALL);
  if (s.b > .02) for (let i = 0; i < 5; i++) dot(['#fffdf8', ...PHOTO][i % 4], -.36 + i * .18, -.72, .05 * clamp(s.b * 3));
  const light = { b: c.l, d: c.b, l: c.p, p: c.p };
  for (let v = kind === 3 ? 0 : 1; v < 2; v++) for (let i = 0; i < n; i++) {
    const a = (i + (v ? 0 : .5)) / n * TAU + Math.sin(s.t * 1.1) * .05, R = v ? .84 : 1, x = Math.cos(a) * R, y = -1.54 + Math.sin(a) * R * .98, m = (kind === 3 ? !v : i % 2) ? c : light;
    if (kind < 2) mat(ell(x, y, L, kind ? .12 : .24, a), [x, y, L, .26], m, SMALL);
    else layer(() => { g.translate(x, y); g.rotate(a + Math.PI / 2); mat(kind === 2 ? heart(0, -.02, L) : () => { g.moveTo(0, -L); g.quadraticCurveTo(.26, -.02, .1, L); g.lineTo(-.1, L); g.quadraticCurveTo(-.26, -.02, 0, -L); g.closePath(); }, [0, 0, L, L], m, SMALL); });
  }
  ears(d, f, c, false);
}

/* ---------- pixel style: draw it tiny, snap the colours, blow it up ---------- */

const sheets = {}, rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const sheet = n => (sheets[n] ??= (() => { const c = document.createElement('canvas'); c.width = c.height = n; return [c, c.getContext('2d', { willReadFrequently: true })]; })());
const FIXED = [INK, '#ffffff', '#6e1628', '#ff6f7d', '#ff9a9a', RED.b, RED.d, SUN.b, SUN.d, SEA.b, SEA.d, '#e0447a', '#fbeedd', '#7bd88f'].map(rgb), CAST_INKS = EXTRA_INKS.map(rgb), OLD = [[24, 58, 44], [52, 112, 72], [122, 180, 92], [214, 238, 160]];
function pixel(d, s) {
  const c = COATS[d.col], main = g, u = [16, 10, 26, 16][d.sp], N = Math.round(u * 3.5), B = Math.round(u * 3.25), [img, ctx] = sheet(N), old = d.sp === 3;
  const inks = [c.b, c.d, c.l, c.p].map(rgb).concat(FIXED, d.cos || d.hat > 7 || d.acc > 5 ? CAST_INKS : []);
  use(ctx); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, N, N); g.translate(N / 2, B); g.scale(u, u); pic(d, { ...s, sq: Math.round(s.sq * 8) / 8 });
  const I = ctx.getImageData(0, 0, N, N), D = I.data, solid = new Uint8Array(N * N);
  for (let i = 0; i < N * N; i++) {
    const k = i * 4; if (D[k + 3] < 128) { D[k + 3] = 0; continue; }
    solid[i] = 1; let q;
    if (old) { const y = (D[k] * .3 + D[k + 1] * .59 + D[k + 2] * .11) / 255; q = OLD[y > .86 ? 3 : y > .55 ? 2 : y > .3 ? 1 : 0]; }
    else { let far = 1e9; for (const z of inks) { const e = (z[0] - D[k]) ** 2 + (z[1] - D[k + 1]) ** 2 + (z[2] - D[k + 2]) ** 2; if (e < far) { far = e; q = z; } } }
    D[k] = q[0]; D[k + 1] = q[1]; D[k + 2] = q[2]; D[k + 3] = 255;
  }
  for (let i = 0; i < N * N; i++) if (!solid[i] && ((i % N && solid[i - 1]) || (i % N < N - 1 && solid[i + 1]) || solid[i - N] || solid[i + N])) D.set(old ? [16, 40, 32, 255] : [38, 20, 48, 255], i * 4);
  ctx.putImageData(I, 0, 0); use(main);
  g.imageSmoothingEnabled = false; g.drawImage(img, -N / 2 / u, -B / u, N / u, N / u); g.imageSmoothingEnabled = true;
}

export function creature(d, s, x, y, r) {
  layer(() => { g.translate(x, y); const k = r * build(s.grown).size; g.scale(k, k); if (s.gold) shine(s); d.st === 3 && !S.wire ? pixel(d, s) : pic(d, s); });
}
/** Warm light and a ring of small stars around a Picnom that has seen a lot. */
function shine(s) {
  g.globalAlpha = s.gold; glow(0, -1, 2.3, 'rgba(255,226,122,.75)', .1);
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + (calm() ? 0 : s.t * .22); paint(star(Math.cos(a) * 1.55, -1 + Math.sin(a) * 1.4, .085 + Math.sin(s.t * 2.2 + i * 1.9) * .03, a), '#ffd34e'); }
  g.globalAlpha = 1;
}
export const shadow = (st, x, y, r, s) => { if (st !== 3 && !S.wire) { const k = r * build(s.grown).size; dot(st === 6 ? 'rgba(43,37,48,.14)' : 'rgba(30,20,50,.22)', x + k * .08, y + k * (st === 9 ? .36 : .02), k * (st === 8 ? .6 : 1.08) * (1 - s.sq * .5) * (st === 9 ? .6 : 1), k * .15); } };

/* ---------- the egg ---------- */
/** crack and open run from 0 to 1; the spots have the colour of who is inside. */
export function egg(c, crack, open_, tilt, x, y, r) {
  const shell = smooth([[0, -1.76], [.44, -1.56], [.7, -1.08], [.78, -.56], [.6, -.14], [0, 0], [-.6, -.14], [-.78, -.56], [-.7, -1.08], [-.44, -1.56]]);
  const teeth = [...Array(11)].map((_, i) => [-.95 + i * .19, -.95 + (i % 2 ? -.09 : .09) + Math.sin(i * 1.7) * .03]), k = ease(open_);
  layer(() => {
    g.translate(x, y); g.scale(r, r); g.rotate(tilt * .12);
    for (const top of [false, true]) layer(() => {
      g.globalAlpha *= 1 - clamp((open_ - .45) / .55);
      if (top) { g.translate(.55 * k, -1.3 * k); g.rotate(.9 * k); } else g.translate(0, .06 * k);
      within(poly([...teeth, [1.2, top ? -2 : .3], [-1.2, top ? -2 : .3]]), () => {
        paint(shell, '#fff6e3');
        within(shell, () => {
          [[-.42, -.5, .17], [.4, -1.2, .14], [.14, -.3, .12], [-.24, -1.38, .1], [.56, -.5, .09], [-.56, -1.1, .08]].forEach(([a, b, z], i) => dot(i % 2 ? c.l : c.b, a, b, z, z * .9));
          glow(-.28, -1.26, .6, 'rgba(255,255,255,.55)');
          const G = g.createRadialGradient(-.1, -1, .1, 0, -.86, 1.16); G.addColorStop(.72, 'rgba(138,106,74,0)'); G.addColorStop(1, 'rgba(138,106,74,.3)'); box(G, -1, -2, 2, 2.2);
        });
        ink(shell, '#d9c7a3', .035);
      });
    });
    if (crack > .02 && open_ <= 0) within(shell, () => ink(open(teeth.slice(0, 2 + Math.floor(crack * 9))), '#6e5238', .04));
  });
}

/* ---------- life ---------- */
const spring = (v, k, d) => ({ v, t: v, s: 0, step(h) { this.s += ((this.t - this.v) * k - this.s * d) * h; this.v += this.s * h; } });
export const actor = (d, more) => ({ d, t: rnd(d.st + 3) * 5, sq: spring(0, 260, 11), m: spring(0, 320, 24), b: spring(0, 70, 9), lean: spring(0, 60, 5), nap: spring(0, 40, 12), grown: spring(1, 22, 5.5), up: spring(0, 90, 9), lx: 0, ly: .1, gx: 0, gy: .1, bk: 1 + rnd(d.st) * 3, chew: 0, joy: 0, mv: null, n: 0, ...more });
/** Starts eating a photo that lies at x, y and is w wide. */
export const feed = (a, kind, im, x, y, w) => { if (a.mv) return false; a.mv = { kind, im, x, y, w, p: 0 }; a.chew = 0; return true; };
export const gulp = (a, big = 1) => { a.chew = .75; a.m.t = 0; a.m.v = .15; a.sq.s = -3 * big; a.lean.s = (a.n++ % 2 ? 3 : -3) * big; };
export const hop = (a, k = 1) => { a.sq.s = 3 * k; a.joy = .9; };
export function step(a, dt) {
  for (let i = 0, n = Math.ceil(dt / .008), h = dt / n; i < n; i++) {
    a.t += h; a.bk -= h; if (a.bk < 0) a.bk = 2 + Math.random() * 3; if (a.joy > 0) a.joy -= h;
    let lx = a.gx, ly = a.gy;
    if (a.mv) {
      const m = a.mv; m.p += h / BITES[m.kind][1]; a.m.t = gape(m.kind, m.p); lx = Math.sin(m.p * 7) * .2; ly = mix(1, .2, clamp(m.p));
      if (m.p >= 1) { a.mv = null; gulp(a); a.done?.(m); }
    } else if (!a.held) a.m.t = a.want || 0;
    if (a.chew > 0 && (a.chew -= h) <= 0) a.sq.s = 1.7;
    a.lx = mix(a.lx, lx, 1 - Math.exp(-h * 9)); a.ly = mix(a.ly, ly, 1 - Math.exp(-h * 9));
    for (const k of ['sq', 'm', 'b', 'lean', 'nap', 'grown', 'up']) a[k].step(h);
  }
}
export function pose(a) {
  const s = { sq: a.sq.v + (calm() ? 0 : Math.sin(a.t * 1.9) * .008), m: a.m.v, b: clamp(a.b.v, 0, 1.6), lean: clamp(a.lean.v, -.6, .6), lx: a.lx, ly: a.ly, bl: a.bk < .13 ? Math.abs(a.bk - .065) / .065 : 1, chew: a.chew, happy: a.chew > 0 || a.joy > 0, nap: clamp(a.nap.v), grown: a.grown.v, up: clamp(a.up.v), gold: a.gold || 0, t: a.t };
  if (a.d.st !== 7) return s;
  if (!a.keep || a.t - a.at > .09 || a.t < a.at) { a.keep = s; a.at = a.t; } // clay moves in steps, like stop motion
  return { ...a.keep, m: s.m, grown: s.grown };
}
/** Draws the photo that is being eaten. */
export const meal = (a, x, y, r) => { const m = a.mv; if (m) eat(m.kind, m.im, clamp(m.p), m.x, m.y, m.w, m.w * m.im.height / m.im.width, x, y + mouthY(a.d.st, a.grown.v) * r, y - r * .42, r); };
