/* Small sounds, made on the spot. Off until somebody turns them on. */
let ac = null, on = false;
export const sound = v => { on = v; if (!on) return; try { ac ??= new AudioContext(); ac.resume(); } catch { on = false; } };
const noise = (t, l, f, v) => { const b = ac.createBuffer(1, ac.sampleRate * l, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2 * (Math.random() > .55 ? 1 : .2); const s = ac.createBufferSource(), q = ac.createBiquadFilter(), a = ac.createGain(); s.buffer = b; q.type = 'bandpass'; q.frequency.value = f; a.gain.value = v; s.connect(q).connect(a).connect(ac.destination); s.start(t); };
const tone = (t, a, b, l, v) => { const o = ac.createOscillator(), q = ac.createGain(); o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(b, t + l); q.gain.setValueAtTime(v, t); q.gain.exponentialRampToValueAtTime(.001, t + l); o.connect(q).connect(ac.destination); o.start(t); o.stop(t + l); };
const kinds = {
  pop: t => tone(t, 360, 720, .12, .12), tick: t => tone(t, 620, 880, .06, .05), back: t => tone(t, 520, 300, .12, .08),
  chomp: t => { tone(t, 300, 120, .16, .16); for (let i = 0; i < 3; i++) noise(t + .05 + i * .17, .08, 1400 - i * 150, .3); },
  crack: t => { for (let i = 0; i < 3; i++) noise(t + i * .09, .05, 3200, .4); }, yay: t => [523, 659, 784, 1047].forEach((f, i) => tone(t + i * .08, f, f * 1.01, .22, .08)),
};
export const play = k => { if (on && ac?.state === 'running') kinds[k](ac.currentTime); };
