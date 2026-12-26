/* Original procedural score: "The Payment Is Due" — 16 bars of pocket funk.
   No samples, external audio, or movie melodies. Deterministic stereo PCM. */
(function (root) {
  'use strict';
  function render(rate = 44100) {
    const beat = 60 / 112, bars = 16, len = Math.round(rate * beat * 4 * bars);
    const l = new Float32Array(len), r = new Float32Array(len), tau = 2 * Math.PI;
    let seed = 284611;
    const rand = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296 * 2 - 1; };
    const hz = n => 440 * 2 ** ((n - 69) / 12);
    function note(at, dur, midi, amp, pan, voice) {
      const start = Math.round(at * beat * rate), N = Math.round(dur * rate), f = hz(midi);
      const a = Math.cos((pan + 1) * Math.PI / 4) * amp, b = Math.sin((pan + 1) * Math.PI / 4) * amp;
      let prev = 0, phase = 0;
      for (let n = 0; n < N; n++) {
        const t = n / rate, x = tau * f * t, fade = Math.min(1, (dur - t) * 75), noise = rand(), attack = Math.min(1,t*170);
        let y = 0;
        if (voice === 'bass') y = (.8*Math.sin(x)+.24*Math.sin(2*x)+.12*Math.sin(3*x)+.04*Math.sin(5*x)) * attack * Math.exp(-t*5.2);
        if (voice === 'clav') y = (Math.sin(x)+.32*Math.sin(3*x)+.15*Math.sin(5*x)+.04*noise) * attack * Math.exp(-t*13);
        if (voice === 'organ') y = (.68*Math.sin(x)+.21*Math.sin(2*x)+.12*Math.sin(3*x)) * Math.min(1,t*32) * Math.exp(-t*2.9) * (1+.05*Math.sin(tau*5*t));
        if (voice === 'vibes') y = (.8*Math.sin(x)+.16*Math.sin(x*3.99)*Math.exp(-t*8)+.04*Math.sin(x*9.02)) * attack * Math.exp(-t*6);
        if (voice === 'kick') { phase += tau * (46 + 112*Math.exp(-t*34))/rate; y = Math.sin(phase) * Math.exp(-t*18) + noise * Math.exp(-t*115)*.13; }
        if (voice === 'snare') { const hp = noise-prev; prev=noise*.65+prev*.35; y = (.46*hp + .25*Math.sin(tau*175*t)*Math.exp(-t*50)) * Math.exp(-t*27); }
        if (voice === 'hat') { const hp = noise-prev; prev=noise*.35+prev*.65; y = hp * Math.exp(-t*55); }
        if (voice === 'shaker') { const hp = noise-prev; prev=noise*.2+prev*.8; y = hp * Math.min(1,t*80)*Math.exp(-t*36); }
        const i = (start+n)%len, z = y * fade;
        l[i] += z*a; r[i] += z*b;
      }
    }
    // Minor sevenths and warm dominant color. Bass leaves room for the jokes.
    const chords = [
      [43,58,62,65,69], [43,58,62,65,69], [48,58,64,67,69], [48,58,64,67,69],
      [46,57,60,65,67], [45,57,60,64,67], [41,57,60,63,67], [50,60,63,66,69],
      [43,58,62,65,69], [43,58,62,65,69], [48,58,64,67,69], [48,58,64,67,69],
      [46,57,60,65,67], [45,57,60,64,67], [50,60,63,66,69], [50,60,63,66,69]
    ];
    chords.forEach((ch,bar) => {
      const t=bar*4, next=chords[(bar+1)%bars][0], base=ch[0];
      [[0,base,.39],[.75,base+12,.13],[1.5,base+7,.24],[2.25,base,.25],[3,base+12,.13],[3.7,next-1,.11]].forEach(([q,n,d],i)=>note(t+q,d,n,.23*(i===0?1:.76),-.08,'bass'));
      for (const q of [0,1.75,2.5]) note(t+q,.21,36,.23,0,'kick');
      for (const q of [1,3]) note(t+q,.16,38,.19,.14,'snare');
      for(let q=0;q<8;q++) note(t+q*.5+(q%2?.035:0),.075,60,q%2?.075:.045,.37,'hat');
      for (const q of [.27,1.27,2.27,3.27]) note(t+q,.11,70,.035,-.52,'shaker');
      for(const q of [.5,1.25,2.75,3.5]) ch.slice(1).forEach((n,i)=>note(t+q,.19+(.02*i),n,.045,-.68+i*.32,'clav'));
      if (bar>=4) ch.slice(1,4).forEach((n,i)=>note(t+.05,beat*2.6,n,.035,.58-i*.15,'organ'));
    });
    const motif = [[0,2.5,74],[0,3.25,70],[1,.5,72],[1,1.75,67],[2,.75,69],[2,2.25,76],[3,1.5,74],[3,3.25,67],[5,.5,72],[5,2.25,69],[6,1,65],[6,3,67],[7,2.75,66],[8,2.5,74],[8,3.25,77],[9,1.25,72],[9,2.5,70],[10,.75,69],[10,2.25,76],[11,1.5,74],[11,3.25,67],[13,.5,72],[13,2.25,69],[14,1.5,66],[14,2.5,69],[15,.75,70],[15,2.25,66]];
    motif.forEach(([bar,q,n])=>note(bar*4+q,.42,n,.105,.25,'vibes'));
    // Gentle saturation and normalize; preserve headroom for independent foley.
    let peak=0;for(let i=0;i<len;i++){l[i]=Math.tanh(l[i]*1.35);r[i]=Math.tanh(r[i]*1.35);peak=Math.max(peak,Math.abs(l[i]),Math.abs(r[i]));}
    const scale=.78/peak;for(let i=0;i<len;i++){l[i]*=scale;r[i]*=scale;}
    return {rate,left:l,right:r};
  }
  if(typeof module === 'object' && module.exports) module.exports = render;
  else root.HarperScore = render;
})(typeof window === 'object' ? window : globalThis);
