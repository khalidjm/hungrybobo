// All sound is made in code with Web Audio: no sound files.
let ac = null, master, sfxBus, musicBus, noiseBuf, digSrc, digGain, music = null;
export const A = { sound: true, music: true };

export function unlock() {
  if (ac) { if (ac.state !== 'running') ac.resume(); return; }
  const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
  ac = new C();
  master = ac.createGain(); master.gain.value = 0.9; master.connect(ac.destination);
  sfxBus = ac.createGain(); sfxBus.connect(master);
  musicBus = ac.createGain(); musicBus.gain.value = 0.16; musicBus.connect(master);
  noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
  const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  // the digging hiss runs all the time and is faded in while sand comes off
  digSrc = ac.createBufferSource(); digSrc.buffer = noiseBuf; digSrc.loop = true;
  const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = 0.8;
  digGain = ac.createGain(); digGain.gain.value = 0;
  digSrc.connect(bp); bp.connect(digGain); digGain.connect(sfxBus); digSrc.start();
  setMusic(A.music); setSound(A.sound);
}
export function setSound(on) { A.sound = on; if (sfxBus) sfxBus.gain.value = on ? 1 : 0; }
export function setMusic(on) { A.music = on; if (!ac) return; musicBus.gain.setTargetAtTime(on ? 0.16 : 0, ac.currentTime, 0.2); if (on && !music) startMusic(); }

export function dig(amount) {
  if (!ac) return;
  const v = Math.min(0.5, amount * 9);
  digGain.gain.setTargetAtTime(v, ac.currentTime, 0.03);
  digGain.gain.setTargetAtTime(0, ac.currentTime + 0.08, 0.06);
}

function tone(type, f0, f1, dur, vol, when = 0, q) {
  const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  let n = o; if (q) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = q; o.connect(f); n = f; }
  n.connect(g); g.connect(sfxBus); o.start(t); o.stop(t + dur + 0.05);
  return o;
}
function noise(dur, vol, f0, f1, type = 'lowpass', when = 0) {
  const t = ac.currentTime + when, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = noiseBuf; f.type = type; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  s.connect(f); f.connect(g); g.connect(sfxBus); s.start(t, Math.random()); s.stop(t + dur + 0.05);
}
const last = {};
export function sfx(name) {
  if (!ac || !A.sound) return;
  const now = ac.currentTime; if (last[name] && now - last[name] < 0.05) return; last[name] = now;
  switch (name) {
    case 'gulp': tone('sine', 520, 140, 0.16, 0.5); tone('sine', 300, 90, 0.18, 0.35, 0.12); noise(0.08, 0.15, 2500, 600, 'bandpass', 0.02); break;
    case 'burp': { const o = tone('sawtooth', 110, 70, 0.55, 0.28, 0, 700); const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 28; lg.gain.value = 18; l.connect(lg); lg.connect(o.frequency); l.start(); l.stop(now + 0.6); break; }
    case 'merge': tone('sine', 300, 600, 0.25, 0.35); tone('triangle', 450, 900, 0.3, 0.2, 0.08); break;
    case 'pop': tone('sine', 700, 120, 0.14, 0.45); noise(0.12, 0.3, 4000, 500); break;
    case 'zap': tone('square', 1400, 180, 0.22, 0.18, 0, 3000); noise(0.2, 0.2, 6000, 1500, 'highpass'); break;
    case 'sizzle': noise(0.6, 0.35, 5000, 2500, 'highpass'); tone('sine', 300, 80, 0.3, 0.2); break;
    case 'boom': noise(1.0, 0.9, 1800, 60); tone('sine', 90, 35, 0.7, 0.8); break;
    case 'suck': noise(0.3, 0.3, 300, 3000, 'bandpass'); tone('sine', 200, 600, 0.3, 0.15); break;
    case 'win': [523, 659, 784, 1047].forEach((f, i) => { tone('triangle', f, f, 0.32, 0.28, i * 0.09); tone('sine', f * 2, f * 2, 0.25, 0.08, i * 0.09); }); break;
    case 'lose': tone('triangle', 420, 300, 0.3, 0.3); tone('triangle', 320, 200, 0.5, 0.3, 0.28); break;
    case 'tap': tone('sine', 880, 660, 0.07, 0.18); break;
    case 'undo': tone('sine', 600, 900, 0.12, 0.2); break;
    case 'hint': [880, 1175].forEach((f, i) => tone('sine', f, f, 0.18, 0.18, i * 0.08)); break;
    case 'star': tone('triangle', 1047, 1568, 0.25, 0.25); break;
  }
}

// gentle looping tune: pentatonic marimba over a soft bass, a little different every bar
function startMusic() {
  const notes = [0, 2, 4, 7, 9, 12, 14, 16], base = 261.63, beat = 60 / 96 / 2;
  let step = 0, t = ac.currentTime + 0.1, seed = 3;
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pattern = Array.from({ length: 32 }, () => (r() < 0.55 ? notes[(r() * notes.length) | 0] : null));
  const bass = [0, 0, 5, 5, 7, 7, 4, 4];
  const pluck = (f, when, vol, dur) => {
    const o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain();
    o.type = 'sine'; o2.type = 'sine'; o.frequency.value = f; o2.frequency.value = f * 4;
    const g2 = ac.createGain(); g2.gain.value = 0.15; o2.connect(g2); g2.connect(g);
    g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(vol, when + 0.005); g.gain.exponentialRampToValueAtTime(0.0005, when + dur);
    o.connect(g); g.connect(musicBus); o.start(when); o2.start(when); o.stop(when + dur + 0.05); o2.stop(when + dur + 0.05);
  };
  music = setInterval(() => {
    if (ac.state !== 'running' || !A.music) { t = ac.currentTime + 0.1; return; } // off: make no notes, and don't replay missed ones later
    while (t < ac.currentTime + 0.5) {
      const n = pattern[step % 32];
      if (n !== null) pluck(base * Math.pow(2, n / 12), t, 0.5, 0.5);
      if (step % 4 === 0) pluck(base / 2 * Math.pow(2, bass[(step / 4) % 8] / 12), t, 0.45, 0.9);
      if (step % 32 === 31 && r() < 0.5) pattern[(r() * 32) | 0] = r() < 0.6 ? notes[(r() * notes.length) | 0] : null;
      step++; t += beat;
    }
  }, 120);
}
export function suspend(on) { if (!ac) return; if (on) ac.suspend(); else ac.resume(); }
