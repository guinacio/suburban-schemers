/* The noise: a price gun, some coins, some thuds. Made on the spot; nothing is loaded. */
(() => {
  let ac = null, out = null; EMG.quiet = false;
  const on = () => {
    if (EMG.quiet) return null;
    try {
      if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.gain.value = .5; out.connect(ac.destination); }
      if (ac.state === 'suspended') ac.resume();
      return ac;
    } catch { return null; }
  };
  function burst(t, dur, freq, q, vol) {
    const n = Math.ceil(ac.sampleRate * dur), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = b; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q; g.gain.value = vol; s.connect(f).connect(g).connect(out); s.start(t);
  }
  function tone(t, dur, f0, f1, vol, type = 'sine') {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + dur); o.connect(g).connect(out); o.start(t); o.stop(t + dur);
  }
  let lastThud = 0;
  EMG.sound = {
    gun() { if (!on()) return; const t = ac.currentTime; burst(t, .03, 2600, 1.4, .9); tone(t, .05, 190, 90, .35, 'square'); burst(t + .085, .045, 1500, 1, 1); burst(t + .1, .03, 4200, 2, .5); },
    no() { if (!on()) return; const t = ac.currentTime; tone(t, .09, 150, 120, .3, 'square'); tone(t + .12, .12, 120, 96, .3, 'square'); },
    coins() { if (!on()) return; const t = ac.currentTime; for (let i = 0; i < 9; i++) { const f = 2600 + Math.random() * 2600, a = t + .25 + Math.random() * .7; tone(a, .16, f, f * .98, .09); tone(a, .1, f * 1.51, f * 1.5, .05); } },
    thud(v) { const n = performance.now(); if (n - lastThud < 38 || !on()) return; lastThud = n; const k = Math.min(1, v / 1500), t = ac.currentTime; tone(t, .11, 120 + 60 * Math.random(), 46, .5 * k); burst(t, .04, 700 + 500 * Math.random(), .7, .45 * k); },
    paper() { if (!on()) return; const t = ac.currentTime; burst(t, .28, 3200, .5, .28); burst(t + .1, .2, 5200, .6, .2); }
  };
})();
