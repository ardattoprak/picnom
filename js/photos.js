/* The photos on this site are drawn too. So are the ten ways to eat one. */
import { say, num } from './words.js';
import { g, S, TAU, clamp, mix, ease, rnd, poly, box, dot } from './core.js';

export const FONT = 'ui-rounded,"SF Pro Rounded",system-ui,sans-serif';
const B = (c, f, x, y, w, h) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const D = (c, f, x, y, rx, ry = rx, a = 0) => { c.beginPath(); c.ellipse(x, y, rx, ry, a, 0, TAU); c.fillStyle = f; c.fill(); };
const line = p => poly(p)();

/** Eight photos everybody has. `keep` marks the ones worth keeping. */
export const PICS=[
 {n:'Blurry thumb',mb:3.1,d(c){B(c,'#7fa6b8',0,0,150,118);B(c,'#5f8496',0,70,150,48);D(c,'#f2b49a',108,92,72,62,-.5);D(c,'#f7c9b4',92,72,44,36,-.5);D(c,'#fbdccd',74,56,20,14,-.6)}},
 {n:'Sunset, copy 4 of 6',mb:4.2,d(c){const s=c.createLinearGradient(0,0,0,80);s.addColorStop(0,'#f2637e');s.addColorStop(1,'#ffc46b');c.fillStyle=s;c.fillRect(0,0,150,80);D(c,'#fff1c2',76,72,19);B(c,'#3b4f8f',0,78,150,40);for(let i=0;i<6;i++)B(c,'#ffc46b',62-i*3+rnd(i)*8,83+i*6,30-i*2,2.4)}},
 {n:'Parking spot B2-41',mb:2.8,d(c){B(c,'#c9c4ba',0,0,150,118);B(c,'#8d887f',0,82,150,36);B(c,'#f4f1e8',48,0,54,96);B(c,'#f0b429',48,56,54,26);c.fillStyle='#2b2721';c.font='800 21px '+FONT;c.textAlign='center';c.fillText('B2-41',75,40);B(c,'#fff',12,92,5,26);B(c,'#fff',130,92,5,26)}},
 {n:'Cat, looking important',keep:1,mb:3.9,d(c){B(c,'#e9c7a8',0,0,150,118);B(c,'#4f7f7a',0,88,150,30);D(c,'#44404a',75,104,40,38);D(c,'#44404a',75,56,29,25);c.fillStyle='#44404a';c.beginPath();c.moveTo(48,50);c.lineTo(50,18);c.lineTo(70,36);c.moveTo(102,50);c.lineTo(100,18);c.lineTo(80,36);c.fill();D(c,'#d7ea6b',63,54,7,8);D(c,'#d7ea6b',87,54,7,8);D(c,'#1c1a20',63,54,2.2,7);D(c,'#1c1a20',87,54,2.2,7);D(c,'#f29aa5',75,65,3.4,2.4)}},
 {n:'Screenshot: Wi-Fi code',mb:1.1,d(c){B(c,'#eceaf4',0,0,150,118);B(c,'#fff',14,16,122,86);c.fillStyle='#2b2a38';c.textAlign='left';c.font='600 11px '+FONT;c.fillText(say('Cafe guest network'),24,38,104);c.font='800 17px '+FONT;c.fillText('latte-4-you',24,62);B(c,'#1f56bd',24,76,58,14)}},
 {n:'Pasta from 2022',mb:3.4,d(c){B(c,'#8a4b32',0,0,150,118);D(c,'#fff8ec',75,62,55,47);D(c,'#efe4d2',75,62,42,35);c.strokeStyle='#f1c45a';c.lineWidth=4.5;for(let i=0;i<13;i++){c.beginPath();c.arc(62+rnd(i)*26,52+rnd(i+20)*20,8+rnd(i+9)*15,rnd(i+3)*6,rnd(i+3)*6+3.4);c.stroke()}D(c,'#cf3a2b',74,56,16,12);D(c,'#3f8f4c',80,51,7,3.6,.6)}},
 {n:'42 seconds of pocket',mb:96,d(c){B(c,'#221d26',0,0,150,118);D(c,'#2f2834',40,86,66,40,.4);D(c,'#3a3040',122,26,44,22,.6);D(c,'rgba(255,255,255,.85)',75,59,19);c.fillStyle='#221d26';c.beginPath();c.moveTo(69,49);c.lineTo(86,59);c.lineTo(69,69);c.fill()}},
 {n:"Grandma's birthday",keep:1,mb:4,d(c){B(c,'#6b3558',0,0,150,118);for(let i=0;i<9;i++)D(c,['#ffd34e','#ff8fa3','#8fd3ff'][i%3],10+i*17,14+Math.sin(i*1.3)*7,4.5);B(c,'#f7ead8',0,96,150,22);B(c,'#fff',37,58,76,40);B(c,'#ff8fa3',37,58,76,11);for(let i=0;i<7;i++)D(c,'#ff8fa3',42+i*11,69,5.5,6);for(let i=0;i<4;i++){B(c,'#8fd3ff',50+i*16,40,4,18);D(c,'#ffd34e',52+i*16,35,3.4,5.6)}}}
];
const PW = 170, PH = 184, PX = 3;
const print = p => {
  const o = document.createElement('canvas'); o.width = PW * PX; o.height = PH * PX;
  const c = o.getContext('2d'); c.scale(PX, PX); B(c, '#fffdf8', 0, 0, PW, PH);
  c.save(); c.translate(10, 10); c.beginPath(); c.rect(0, 0, 150, 118); c.clip(); p.d(c); c.restore();
  c.textAlign = 'left'; c.fillStyle = '#3a1f14'; c.font = '600 13px ' + FONT; c.fillText(say(p.n), 11, 149, 150);
  c.fillStyle = '#7a5a48'; c.font = '400 13px ' + FONT; c.fillText(num(p.mb) + ' MB', 11, 168);
  return o;
};
export const PRINTS = PICS.map(print);

/* a photo as a cloth of triangles, so that it can crease, bend and swirl */
const tri=(im,a,b,c)=>{const d=(b.u-a.u)*(c.w-a.w)-(c.u-a.u)*(b.w-a.w);if(!d)return;const mx=(a.x+b.x+c.x)/3,my=(a.y+b.y+c.y)/3,G=p=>{const q=Math.hypot(p.x-mx,p.y-my)||1;return[p.x+(p.x-mx)/q*.7,p.y+(p.y-my)/q*.7]};
 if(S.wire){g.beginPath();line([[a.x,a.y],[b.x,b.y],[c.x,c.y]]);g.stroke();return}
 g.save();g.beginPath();g.moveTo(...G(a));g.lineTo(...G(b));g.lineTo(...G(c));g.closePath();g.clip();
 const A=((b.x-a.x)*(c.w-a.w)-(c.x-a.x)*(b.w-a.w))/d,B=((b.y-a.y)*(c.w-a.w)-(c.y-a.y)*(b.w-a.w))/d,C=((c.x-a.x)*(b.u-a.u)-(b.x-a.x)*(c.u-a.u))/d,D=((c.y-a.y)*(b.u-a.u)-(b.y-a.y)*(c.u-a.u))/d;
 g.transform(A,B,C,D,a.x-A*a.u-C*a.w,a.y-B*a.u-D*a.w);g.drawImage(im,0,0);g.restore()};
export const mesh=(im,X,Y,f,k)=>{const V=[];for(let j=0;j<=Y;j++)for(let q=0;q<=X;q++){const p=f(q/X,j/Y,j*(X+2)+q);V.push({x:p[0],y:p[1],u:q/X*im.width,w:j/Y*im.height})}
 for(let j=0;j<Y;j++)for(let q=0;q<X;q++){const o=j*(X+1)+q,a=V[o],b=V[o+1],c=V[o+X+1],d=V[o+X+2];[[a,b,c],[b,d,c]].forEach((t,m)=>{tri(im,...t);if(!k)return;const l=rnd(o*2+m+5)-.5;g.fillStyle=l>0?`rgba(255,255,255,${l*k*.75})`:`rgba(45,25,30,${-l*k*.85})`;g.beginPath();g.moveTo(t[0].x,t[0].y);g.lineTo(t[1].x,t[1].y);g.lineTo(t[2].x,t[2].y);g.fill()})}};

const oval = (x, y, rx, ry, a = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(rx, .001), Math.max(ry, .001), a, 0, TAU); };
const tmp=document.createElement('canvas'),tg=tmp.getContext('2d');
const cut=(im,f)=>{tmp.width=im.width>400?360:im.width;tmp.height=Math.round(tmp.width*im.height/im.width);tg.drawImage(im,0,0,tmp.width,tmp.height);tg.globalCompositeOperation='destination-out';f(tmp.width,tmp.height);tg.globalCompositeOperation='source-over';return tmp};
export const flat=(im,x,y,w,h,r=0)=>{g.save();g.translate(x,y);g.rotate(r);g.fillStyle='rgba(20,30,60,.2)';g.fillRect(-w/2+w*.03,-h/2+w*.04,w,h);g.drawImage(im,-w/2,-h/2,w,h);g.restore()};
const crumbs=(p,x0,y0,mx,my,w,n,sp)=>{for(let i=0;i<n;i++){const q=clamp((p-rnd(i)*(1-sp))/sp);if(q<=0||q>=1)continue;const e=ease(q);dot(['#fffdf8','#ff8fa3','#6fa8c9','#f1c45a'][i%4],mix(x0+(rnd(i+5)-.5)*w,mx,e),mix(y0+(rnd(i+8)-.5)*w*.6,my,e)-Math.sin(q*3.1)*w*.15,w*.022)}};
export function eat(k,im,p,x0,y0,w,h,mx,my,by,r){const e=ease(p),L=(a,b,t)=>a+(b-a)*t;
 if(k===0){const q=Math.min(1,p*1.6),sc=mix(1,.2,e),x=L(x0,mx,e),y=L(y0,my,e);mesh(im,5,6,(u,v,n)=>{const a=u-.5,b=v-.5,f=1-q*(.42+.3*Math.hypot(a,b)*2*rnd(n)),X=(a*w*f+(rnd(n+3)-.5)*w*.26*q)*sc,Y=(b*h*f+(rnd(n+17)-.5)*h*.24*q)*sc,c=Math.cos(q*.8),s=Math.sin(q*.8);return[x+X*c-Y*s,y+X*s+Y*c]},q)}
 if(k===1){const q=ease(clamp(p/.42)),z=clamp((p-.42)/.58),x=L(x0,mx,q),y=L(y0,by,q)-Math.sin(q*Math.PI)*(y0-my)*.75,sc=mix(1,Math.min(.5,r*.85/w),q)*(1-z*.35);g.save();g.globalAlpha=1-z*z;mesh(im,4,5,(u,v)=>[x+(u-.5)*w*sc+Math.sin(p*22+v*7)*w*.05*z,y+(v-.5)*h*sc+Math.sin(p*19+u*6)*w*.05*z+Math.max(0,v-.4)*z*w*.12*(1+Math.sin(u*14))],0);g.restore();if(z)for(let i=0;i<12;i++){const t=(z*1.5+rnd(i))%1;g.strokeStyle=`rgba(255,255,255,${.9*(1-t)*(z<.95?1:0)})`;g.lineWidth=r*.025;oval(x+(rnd(i+3)-.5)*w*.55,y+h*.18-t*r*.75,r*(.03+rnd(i+6)*.05),r*(.03+rnd(i+6)*.05));g.stroke()}}
 if(k===2){const q=ease(clamp(p/.5)),z=ease(clamp((p-.5)/.5)),vis=w*(1-q),R=w*(.05+.1*q),x=L(x0-w/2+vis+R*.4*(1-q),mx,z),y=L(y0,my,z);if(vis>1){g.drawImage(im,0,0,im.width*(1-q),im.height,x0-w/2,y0-h/2,vis,h)}g.save();g.translate(x,y);g.rotate(z*Math.PI*.5);const H=h*(1-z*.72),X=R*(1-z*.3);g.beginPath();g.rect(-X,-H/2,X*2,H);g.fillStyle='#fffdf8';g.fill();g.clip();g.globalAlpha=.55;g.drawImage(im,0,0,im.width*.3,im.height,-X,-H/2,X*2,H);g.globalAlpha=1;box('rgba(60,30,40,.25)',X*.35,-H/2,X,H);box('rgba(255,255,255,.6)',-X*.6,-H/2,X*.35,H);g.restore()}
 if(k===3){const X=9,Y=10,cw=w/X,ch=h/Y;for(let j=0;j<Y;j++)for(let i=0;i<X;i++){const n=j*X+i,q=clamp((p-(j/Y)*.45-rnd(n)*.16)/.38);if(q>=1)continue;const a=ease(q),x=L(x0-w/2+(i+.5)*cw,mx,a)+Math.sin(q*3.1)*(rnd(n+4)-.5)*w*.7,y=L(y0-h/2+(j+.5)*ch,my,a),s=1-a*.45;g.drawImage(im,i/X*im.width,j/Y*im.height,im.width/X,im.height/Y,x-cw*s/2,y-ch*s/2,cw*s+.5,ch*s+.5)}}
 if(k===4){const q=ease(clamp(p/.36)),z=clamp((p-.36)/.64),B=(a,b,c,d,t)=>(1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*c+t**3*d,sd=mx>=x0?1:-1,bx=[x0,x0+w*2.1*sd,mx+w*1.3*sd,mx],yy=[y0,y0-h*.1,my-h*1.7,my],t=z*z*.45+z*.55,x=B(...bx,t),y=B(...yy,t),x2=B(...bx,t+.02),y2=B(...yy,t+.02),rot=z>0?Math.atan2(y2-y,x2-x)+Math.PI/2:0,s=mix(1,.42,z);
  if(z>.02){g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=w*.025;g.setLineDash([w*.06,w*.08]);g.beginPath();for(let i=0;i<=14;i++){const u=t*i/14;g.lineTo(B(...bx,u),B(...yy,u))}g.stroke();g.setLineDash([])}
  g.save();g.translate(x,y);g.rotate(rot*clamp(z*6));const M=(a,b)=>[mix(a[0],b[0],q)*w*s,mix(a[1],b[1],q)*h*s],A=M([-.5,-.5],[0,-.55]),C=M([.5,-.5],[0,-.55]),D=M([.5,.5],[.42,.45]),N=M([0,.5],[0,.28]),E=M([-.5,.5],[-.42,.45]);g.beginPath();line([A,C,D,N,E]);g.fillStyle='#fffdf8';g.fill();g.save();g.clip();g.globalAlpha=mix(1,.6,q);g.drawImage(im,-w*s/2,-h*s/2,w*s,h*s);g.restore();g.globalAlpha=q;g.fillStyle='rgba(40,30,60,.28)';g.beginPath();line([C,D,N]);g.fill();g.strokeStyle='#fffdf8';g.lineWidth=w*.015;g.beginPath();g.moveTo(...A);g.lineTo(...N);g.stroke();g.globalAlpha=1;g.restore()}
 if(k===5){const n=9,m=14;for(let i=0;i<n;i++){for(let j=0;j<m;j++){const at=v=>{const q=clamp(p*1.95-v*.95-rnd(i)*.06),a=ease(q);return[L(x0+((i+.5)/n-.5)*w,mx+((i+.5)/n-.5)*r*.18,a)+Math.sin(v*9+p*16+i)*w*.045*Math.sin(clamp(p*3)*1.57)*(1-a*.6),L(y0+(v-.5)*h,my,a),q]},a=at(j/m),b=at((j+1)/m);if(a[2]>=1&&b[2]>=1)continue;const cw=w/n*mix(.98,.5,ease(b[2])),dy=b[1]-a[1],dx=b[0]-a[0];g.save();g.transform(1,0,0,1,a[0],a[1]);g.rotate(Math.atan2(dy,dx)-Math.PI/2);g.drawImage(im,i/n*im.width,j/m*im.height,im.width/n,im.height/m,-cw/2,0,cw,Math.hypot(dx,dy)+.8);g.restore()}}}
 if(k===6){const z=clamp(p/.86),c=cut(im,(X,Y)=>{tg.lineWidth=Y*.2;tg.lineCap=tg.lineJoin='round';tg.beginPath();const n=6,t=z*n;tg.moveTo(0,0);for(let i=0;i<Math.ceil(t);i++){const f=Math.min(1,t-i),a=i%2,b=1-a;tg.lineTo(X*mix(a,b,f),Y*((i+f)/n))}tg.stroke()});g.save();g.globalAlpha=1-clamp((p-.84)/.12);flat(c,x0,y0,w,h);g.restore();const t=z*6,i=Math.floor(Math.min(t,5.99)),f=t-i,ex=x0+(mix(i%2,1-i%2,f)-.5)*w,ey=y0+(z-.5)*h;if(z<1){g.save();g.translate(ex,ey);g.rotate(-.5);g.fillStyle='#ff8fa3';g.beginPath();g.roundRect(-w*.13,-w*.08,w*.26,w*.16,w*.04);g.fill();box('#5b9bf0',-w*.02,-w*.08,w*.15,w*.16);g.strokeStyle='#2b2530';g.lineWidth=w*.014;g.beginPath();g.roundRect(-w*.13,-w*.08,w*.26,w*.16,w*.04);g.stroke();g.restore()}crumbs(p,ex,ey,mx,my,w,26,.3)}
 if(k===7){const q=ease(clamp(p/.16)),b=Math.min(3,Math.floor(clamp((p-.14)/.86)*3.02)),f=clamp((p-.14)/.86)*3-b,s=mix(1,.86,q),hh=h*s,top=b/3,y=L(y0,my+hh*.5-hh*(top+ease(clamp(f*2-1))*.12)+hh*.04,q),x=L(x0,mx,q);if(b<3)flat(b?cut(im,(X,Y)=>{tg.fillRect(0,0,X,Y*(top-.06));for(let i=0;i<5;i++){tg.beginPath();tg.arc(X*(i+.5)/5,Y*(top-.05),X*.125,0,TAU);tg.fill()}}):im,x,y,w*s,hh,Math.sin(p*30)*.02);if(b)crumbs((f+.2)%1,mx,my+r*.1,mx+(b%2?1:-1)*r,my+r*1.2,r*1.6,9,.7)}
 if(k===8){const o=ease(clamp(p/.24)),z=ease(clamp((p-.34)/.5)),tx=z?L(x0,mx,z):L(mx,x0,o),ty=z?L(y0,my,z):L(my,y0,o),s=mix(1,.22,z),st=Math.sin(z*Math.PI);flat(im,p<.34?x0:tx,p<.34?y0:ty,w*s*(1-st*.22),h*s*(1+st*.3),st*.25);for(const[c,q]of[['#c8385a',.21],['#ff6f7d',.155]]){g.strokeStyle=g.fillStyle=c;g.lineWidth=r*q;g.lineCap='round';g.beginPath();g.moveTo(mx,my);g.quadraticCurveTo((mx+tx)/2+Math.sin(p*20)*r*.1*(1-z),(my+ty)/2,tx,ty);g.stroke();oval(tx,ty,r*q*.95,r*q*.8);g.fill()}}
 if(k===9){mesh(im,6,7,(u,v)=>{const X=x0+(u-.5)*w,Y=y0+(v-.5)*h,D=Math.hypot(X-mx,Y-my),M=Math.hypot(x0-mx,y0-my)+h*.7,q=ease(clamp(p*1.9-D/M*.9)),a=q*2.6,dx=(X-mx)*(1-q),dy=(Y-my)*(1-q);return[mx+dx*Math.cos(a)-dy*Math.sin(a),my+dx*Math.sin(a)+dy*Math.cos(a)]},0);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=r*.03;g.lineCap='round';if(p<.85)for(let i=0;i<6;i++){const t=(p*3+i/6)%1,R=(1-t)*r*1.5,a=i*1.05+t*3;g.beginPath();g.arc(mx,my+r*.15,R,a,a+.5);g.stroke()}}}
export const gape=(k,p)=>k===7?Math.abs(Math.sin(clamp((p-.1)/.9)*Math.PI*3)):k===1?(p<.42?1:0):k===2?(p>.45&&p<.97?.8:0):k===4?(p>.55?1:.15):p<.94?1:0;

/** seconds, and what it says about itself */
export const BITES = [
  ['Crumple', .75, 'Fluffy crumples it.'], ['Melt', 2.1, 'Jelly melts it.'], ['Roll up', 1.6, 'Mochi rolls it up.'], ['Pixelate', 1.5, 'Pixel takes it bit by bit.'],
  ['Paper plane', 2, 'Origami folds a plane and catches it.'], ['Slurp', 1.7, 'Knit slurps it like noodles.'], ['Erase', 1.7, 'Doodle rubs it out.'],
  ['Three bites', 1.8, 'Clay needs three bites.'], ['Tongue', 1.05, 'Flower uses its tongue.'], ['Vacuum', 1.25, 'Balloon breathes it in.'],
];
