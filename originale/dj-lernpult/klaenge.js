'use strict';
/* Klang-Bibliothek des DJ-Lernpults: alles selbst per Synthese erzeugt (Oszillatoren und Rauschen), keine fremden Aufnahmen.
   Jeder Klang ist eine Funktion (ctx, out, t, i): ctx = AudioContext oder OfflineAudioContext, out = Ziel, t = Startzeit, i = Pad-Nummer 0 bis 7.
   Tierlaute sind nur angedeutet, nicht naturgetreu. */
const KL = (() => {
  const PENTA = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
  const noiseBuf = c => c._nz || (c._nz = (() => { const b = c.createBuffer(1, c.sampleRate, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; })());
  const env = (g, t, a, pk, d) => { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(pk, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); };
  /* Ton: f0 (nach f1 gleitend), d = Dauer, type, pk = Spitze, a = Anstieg, lp/bp = Filter, vib/vd = Vibrato (Hz, Tiefe in Hz) */
  function tn(c, out, t, o) {
    const os = c.createOscillator(), g = c.createGain(); os.type = o.type || 'sine'; os.frequency.setValueAtTime(o.f0, t);
    if (o.f1) os.frequency.exponentialRampToValueAtTime(o.f1, t + o.d);
    let node = os;
    if (o.vib) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = o.vib; lg.gain.value = o.vd || o.f0 * 0.03; l.connect(lg); lg.connect(os.frequency); l.start(t); l.stop(t + o.d + 0.12); }
    if (o.lp) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.lp; node.connect(f); node = f; }
    if (o.bp) { const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = o.bp; f.Q.value = o.q || 2; node.connect(f); node = f; }
    env(g, t, o.a || 0.008, o.pk || 0.4, o.d); node.connect(g); g.connect(out); os.start(t); os.stop(t + (o.a || 0.008) + o.d + 0.08);
  }
  function nz(c, out, t, o) {
    const s = c.createBufferSource(); s.buffer = noiseBuf(c); s.loop = true; const f = c.createBiquadFilter(); f.type = o.type || 'bandpass'; f.frequency.setValueAtTime(o.f0, t);
    if (o.f1) f.frequency.exponentialRampToValueAtTime(o.f1, t + o.d); f.Q.value = o.q || 1; const g = c.createGain(); env(g, t, o.a || 0.004, o.pk || 0.3, o.d);
    s.connect(f); f.connect(g); g.connect(out); s.start(t); s.stop(t + (o.a || 0.004) + o.d + 0.08);
  }
  const bell = (c, out, t, f, d = 0.9, pk = 0.4) => { tn(c, out, t, { f0: f, d, pk }); tn(c, out, t, { f0: f * 2.005, d: d * 0.6, pk: pk * 0.25, type: 'triangle' }); };
  const kick = (c, o, t, pk = 0.9) => tn(c, o, t, { f0: 150, f1: 45, d: 0.35, pk, a: 0.004 });
  const snare = (c, o, t, pk = 0.45) => { nz(c, o, t, { f0: 1800, type: 'highpass', d: 0.17, pk }); tn(c, o, t, { f0: 200, d: 0.1, pk: pk * 0.8 }); };
  const hat = (c, o, t, pk = 0.22) => nz(c, o, t, { f0: 7000, type: 'highpass', d: 0.05, pk });
  const tom = (c, o, t, f, pk = 0.7) => tn(c, o, t, { f0: f * 1.9, f1: f, d: 0.3, pk, a: 0.004 });

  const TIERE = [
    ['🐱', 'Katze', (c, o, t) => { tn(c, o, t, { f0: 500, f1: 900, d: 0.25, type: 'sawtooth', lp: 2500, bp: 1500, q: 1.5, pk: 0.5 }); tn(c, o, t + 0.25, { f0: 900, f1: 450, d: 0.35, type: 'sawtooth', lp: 2500, bp: 1500, q: 1.5, pk: 0.45 }); }],
    ['🐶', 'Hund', (c, o, t) => { for (const x of [0, 0.24]) { tn(c, o, t + x, { f0: 330, f1: 170, d: 0.14, type: 'sawtooth', lp: 1500, pk: 0.6, a: 0.005 }); nz(c, o, t + x, { f0: 900, d: 0.06, pk: 0.15 }); } }],
    ['🐸', 'Frosch', (c, o, t) => { for (const x of [0, 0.17]) tn(c, o, t + x, { f0: 270, f1: 170, d: 0.12, type: 'square', lp: 900, pk: 0.3, vib: 40, vd: 30 }); }],
    ['🐦', 'Vogel', (c, o, t) => { for (let n = 0; n < 4; n++) tn(c, o, t + n * 0.11, { f0: 2600, f1: 3500, d: 0.08, pk: 0.22 }); }],
    ['🐮', 'Kuh', (c, o, t) => tn(c, o, t, { f0: 150, f1: 110, d: 1.0, type: 'sawtooth', lp: 700, vib: 5, vd: 4, a: 0.08, pk: 0.5 })],
    ['🐑', 'Schaf', (c, o, t) => tn(c, o, t, { f0: 420, d: 0.8, type: 'sawtooth', vib: 28, vd: 25, bp: 1100, q: 2, a: 0.05, pk: 0.5 })],
    ['🦆', 'Ente', (c, o, t) => { for (const x of [0, 0.2]) tn(c, o, t + x, { f0: 380, f1: 300, d: 0.15, type: 'sawtooth', bp: 1000, q: 2, pk: 0.5 }); }],
    ['🐝', 'Biene', (c, o, t) => tn(c, o, t, { f0: 160, d: 1.1, type: 'sawtooth', vib: 8, vd: 12, lp: 900, a: 0.1, pk: 0.35 })]
  ];
  const TROMMELN = [
    ['🥁', 'Bumm', (c, o, t) => kick(c, o, t)],
    ['🪘', 'Snare', (c, o, t) => snare(c, o, t)],
    ['🎩', 'Zisch', (c, o, t) => nz(c, o, t, { f0: 7000, type: 'highpass', d: 0.06, pk: 0.25 })],
    ['🔴', 'Tom hoch', (c, o, t) => tom(c, o, t, 160)],
    ['🔵', 'Tom tief', (c, o, t) => tom(c, o, t, 80, 0.8)],
    ['👏', 'Klatsch', (c, o, t) => { for (const x of [0, 0.012, 0.025]) nz(c, o, t + x, { f0: 1500, d: 0.02, pk: 0.3 }); nz(c, o, t + 0.03, { f0: 1400, d: 0.12, pk: 0.25 }); }],
    ['💥', 'Becken', (c, o, t) => nz(c, o, t, { f0: 5000, type: 'highpass', d: 1.0, pk: 0.22, a: 0.002 })],
    ['🪵', 'Holzblock', (c, o, t) => { tn(c, o, t, { f0: 900, f1: 860, d: 0.08, pk: 0.6, a: 0.002 }); tn(c, o, t, { f0: 1800, d: 0.04, pk: 0.2, a: 0.002 }); }]
  ];
  const TOENE = [
    ['🔔', 'Glocke', (c, o, t, i) => bell(c, o, t, PENTA[i], 1.1, 0.5)],
    ['🎼', 'Xylophon', (c, o, t, i) => { tn(c, o, t, { f0: PENTA[i] * 2, d: 0.25, pk: 0.5, a: 0.003 }); tn(c, o, t, { f0: PENTA[i] * 6, d: 0.06, pk: 0.15, a: 0.002 }); }],
    ['🎠', 'Spieluhr', (c, o, t, i) => { tn(c, o, t, { f0: PENTA[i] * 2, d: 0.9, type: 'triangle', pk: 0.35 }); tn(c, o, t + 0.12, { f0: PENTA[i] * 3, d: 0.6, type: 'triangle', pk: 0.2 }); }],
    ['🎻', 'Saite', (c, o, t, i) => tn(c, o, t, { f0: PENTA[i], d: 0.8, type: 'triangle', lp: 1800, pk: 0.5, a: 0.004 })],
    ['🎶', 'Flöte', (c, o, t, i) => { tn(c, o, t, { f0: PENTA[i] * 2, d: 0.7, vib: 5, vd: 4, a: 0.08, pk: 0.4 }); nz(c, o, t, { f0: PENTA[i] * 4, d: 0.5, pk: 0.04, a: 0.05, q: 4 }); }],
    ['🪵', 'Marimba', (c, o, t, i) => { tn(c, o, t, { f0: PENTA[i], d: 0.45, pk: 0.6, a: 0.003 }); tn(c, o, t, { f0: PENTA[i] * 4, d: 0.1, pk: 0.2, a: 0.002 }); }],
    ['🔺', 'Triangel', (c, o, t, i) => { tn(c, o, t, { f0: 4000, d: 1.2, pk: 0.2 }); tn(c, o, t, { f0: 6150, d: 0.9, pk: 0.15 }); tn(c, o, t, { f0: 2500 + i * 100, d: 0.7, pk: 0.1 }); }],
    ['🌈', 'Regenbogen', (c, o, t) => { PENTA.slice(0, 6).forEach((f, n) => bell(c, o, t + n * 0.07, f * 2, 0.5, 0.3)); }]
  ];
  const EFFEKTE = [
    ['🚀', 'Rakete', (c, o, t) => { nz(c, o, t, { f0: 300, f1: 3000, d: 1.0, pk: 0.35, a: 0.05 }); tn(c, o, t, { f0: 80, f1: 400, d: 1.0, type: 'sawtooth', lp: 600, pk: 0.2, a: 0.05 }); }],
    ['👾', 'Laser', (c, o, t) => tn(c, o, t, { f0: 2500, f1: 200, d: 0.25, pk: 0.35, a: 0.002 })],
    ['🚨', 'Sirene', (c, o, t) => { tn(c, o, t, { f0: 600, f1: 900, d: 0.4, pk: 0.3 }); tn(c, o, t + 0.4, { f0: 900, f1: 600, d: 0.4, pk: 0.3 }); }],
    ['🦘', 'Boing', (c, o, t) => tn(c, o, t, { f0: 200, f1: 700, d: 0.35, vib: 14, vd: 80, pk: 0.5 })],
    ['🫧', 'Blubb', (c, o, t) => { for (let n = 0; n < 3; n++) tn(c, o, t + n * 0.13, { f0: 250 + n * 80, f1: 900, d: 0.1, pk: 0.4 }); }],
    ['✨', 'Zauber', (c, o, t) => { [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.7].forEach((f, n) => tn(c, o, t + n * 0.07, { f0: f, d: 0.5, type: 'triangle', pk: 0.25 })); }],
    ['💨', 'Wusch', (c, o, t) => nz(c, o, t, { f0: 400, f1: 2500, d: 0.5, pk: 0.3, a: 0.1, q: 2 })],
    ['🎺', 'Tusch', (c, o, t) => { [[392, 0], [392, 0.16], [523.25, 0.32]].forEach(([f, x], n) => tn(c, o, t + x, { f0: f, d: n === 2 ? 0.5 : 0.18, type: 'sawtooth', lp: 1800, pk: 0.3, a: 0.02 })); }]
  ];
  const banks = [{ e: '🐱', n: 'Tiere', s: TIERE }, { e: '🥁', n: 'Trommeln', s: TROMMELN }, { e: '🔔', n: 'Töne', s: TOENE }, { e: '🚀', n: 'Effekte', s: EFFEKTE }];

  /* Beat-Schleifen: je 8 Achtel. f(c, out, t, i) */
  const MEL = [0, 2, 4, 3, 5, 3, 4, 2];
  const loops = [
    { e: '🚶', n: 'Marsch', f: (c, o, t, i) => { if (i % 4 === 0) kick(c, o, t); if (i % 4 === 2) snare(c, o, t, 0.3); } },
    { e: '💃', n: 'Tanz', f: (c, o, t, i) => { if (i % 4 === 0) kick(c, o, t); if (i % 2 === 1) hat(c, o, t, 0.18); if (i === 4) bell(c, o, t, PENTA[2], 0.5, 0.18); } },
    { e: '🎠', n: 'Schaukel', f: (c, o, t, i) => { if (i === 0 || i === 5) kick(c, o, t, 0.6); if (i === 2 || i === 4 || i === 7) hat(c, o, t, 0.15); bell(c, o, t, PENTA[MEL[i]], 0.7, 0.2); } },
    { e: '🧚', n: 'Zauber', f: (c, o, t, i) => { if (i === 0) kick(c, o, t, 0.5); tn(c, o, t, { f0: PENTA[[0, 2, 4, 5, 4, 2, 3, 1][i]] * 2, d: 0.5, type: 'triangle', pk: 0.25 }); } },
    { e: '🚀', n: 'Rakete', f: (c, o, t, i) => { if (i % 2 === 0) kick(c, o, t, 0.7); hat(c, o, t, 0.15); tn(c, o, t, { f0: PENTA[i] * 2, d: 0.15, type: 'square', lp: 1500, pk: 0.12 }); } },
    { e: '🤖', n: 'Roboter', f: (c, o, t, i) => { if (i === 0 || i === 3 || i === 6) kick(c, o, t, 0.6); tn(c, o, t, { f0: PENTA[[0, 3, 1, 4, 2, 5, 3, 1][i]], d: 0.12, type: 'square', lp: 1200, pk: 0.14 }); } },
    { e: '🌴', n: 'Dschungel', f: (c, o, t, i) => { if ([0, 2, 3, 5, 6].includes(i)) tom(c, o, t, [90, 140, 110, 90, 140][[0, 2, 3, 5, 6].indexOf(i)], 0.6); if (i % 2 === 1) tn(c, o, t, { f0: 900, d: 0.05, pk: 0.15, a: 0.002 }); } },
    { e: '🌙', n: 'Wiegenlied', f: (c, o, t, i) => { if (i % 2 === 0) bell(c, o, t, PENTA[[0, 2, 4, 2][i / 2]], 1.0, 0.25); } }
  ];
  /* Pegel-Ausgleich je Klang: wird aus der Messung eingetragen (Tabelle pro Bank und Pad) */
  /* gemessen (OfflineAudioContext, Ziel: Spitze höchstens 0,8 und ca. -21 dB Effektivwert, begrenzt auf Faktor 0,5 bis 8). Rauschklänge schwanken von Lauf zu Lauf leicht. */
  const gain = [[2.25, 1.38, 1.62, 2.18, 0.83, 2.39, 3.18, 1.09], [0.66, 1.08, 2.16, 0.9, 0.79, 7.07, 1.91, 1.16], [0.65, 1.34, 1.11, 0.92, 0.81, 0.85, 1.17, 0.62], [1.97, 1.92, 1.22, 1.12, 1.31, 0.86, 8, 1.49]];
  function play(bank, i, ctx, out, t, mult = 1) { const g = ctx.createGain(); g.gain.value = (gain[bank][i] || 1) * mult; g.connect(out); banks[bank].s[i][2](ctx, g, t, i); }
  /* Messung: rendert einen Klang offline und gibt Spitze und Effektivwert zurück */
  async function measure(fn, secs = 2.2) {
    const oc = new OfflineAudioContext(1, 44100 * secs, 44100); const g = oc.createGain(); g.connect(oc.destination); fn(oc, g, 0.01);
    const b = await oc.startRendering(), d = b.getChannelData(0); let pk = 0, ss = 0, n = 0; for (let i = 0; i < d.length; i++) { const a = Math.abs(d[i]); if (a > pk) pk = a; } /* RMS über die lauteste halbe Sekunde */
    const w = 22050; let best = 0; for (let s = 0; s + w <= d.length; s += 4410) { let q = 0; for (let k = 0; k < w; k++) q += d[s + k] * d[s + k]; best = Math.max(best, q / w); }
    return { pk, rms: Math.sqrt(best) };
  }
  return { PENTA, banks, loops, gain, play, measure, hat, kick, snare };
})();
