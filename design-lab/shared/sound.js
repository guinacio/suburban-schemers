/* Original score and diegetic foley. Off until the visitor turns it on; the choice is remembered.
   Every page carries its own control in its own markup: a button with data-sound="all", "music" or "effects",
   and an optional data-sound-word inside it that reads "off" or "on". This file only makes them work. */
(() => {
  'use strict';
  const theme = document.currentScript.dataset.cue || 'gallery';
  const level = { music: .36, effects: .45 };
  const PREF = 'harper-audio-preferences-v3';
  const prefs = { music: false, effects: false };
  try { const x=JSON.parse(localStorage.getItem(PREF)||'{}'); for(const k in prefs) prefs[k]=x[k]===true; } catch {}
  const save=()=>{try{localStorage.setItem(PREF,JSON.stringify(prefs));}catch{}};
  const wanted=()=>prefs.music||prefs.effects;
  let ac, scoreBus, fxBus, buffer, source, ready=false, starting=false, unavailable=false, pendingEffect=null;
  let last=0;
  function paint(){
    for(const el of document.querySelectorAll('[data-sound]')){
      const kind=el.dataset.sound, on=kind==='all'?wanted():prefs[kind];
      el.setAttribute('aria-pressed',String(on));
      const word=el.querySelector('[data-sound-word]'); if(word)word.textContent=on?'on':'off';
    }
    // Controls are hidden in the markup, so a page without scripts never shows a dead one.
    for(const el of document.querySelectorAll('[data-sound],[data-sound-slot]'))el.hidden=false;
  }
  function update(){
    if(scoreBus)scoreBus.gain.setTargetAtTime(prefs.music?level.music:0,ac.currentTime,.025);
    if(fxBus)fxBus.gain.setTargetAtTime(prefs.effects?level.effects:0,ac.currentTime,.015);
    if (!prefs.music && source) { try{source.stop()}catch{} source=null; }
  }
  function prepare(){
    if(!ac){
      const Audio=window.AudioContext||window.webkitAudioContext;
      if(!Audio)throw new Error('Audio unavailable');
      ac=new Audio();scoreBus=ac.createGain();fxBus=ac.createGain();scoreBus.gain.value=0;fxBus.gain.value=0;
      const comp=ac.createDynamicsCompressor();comp.threshold.value=-7;comp.ratio.value=4;scoreBus.connect(comp);fxBus.connect(comp);comp.connect(ac.destination);
      ac.addEventListener('statechange',settle);
    }
  }
  function playMusic(){
    if(source||!prefs.music||!ready||document.hidden)return;
    if(!buffer){const pcm=window.HarperScore(ac.sampleRate);buffer=ac.createBuffer(2,pcm.left.length,pcm.rate);buffer.copyToChannel(pcm.left,0);buffer.copyToChannel(pcm.right,1);}
    source=ac.createBufferSource(); source.buffer=buffer;source.loop=true;source.connect(scoreBus);source.start();
  }
  function settle(){
    ready=ac?.state==='running'&&!document.hidden;
    if(ready){try{playMusic();}catch{unavailable=true;ready=false;}}
    update();
    if(ready&&pendingEffect){const [name,args,when]=pendingEffect;pendingEffect=null;if(performance.now()-when<700)effect(name,...args);}
  }
  // Nothing is created while both switches are off. A remembered "on" may stay suspended until a real gesture.
  function start(trusted=false){
    if(!wanted()||document.hidden||unavailable){update();return;}
    try {
      prepare();
      if(ac.state==='running'){settle();return;}
      if(trusted&&!starting){
        starting=true;
        Promise.resolve(ac.resume()).then(()=>{starting=false;settle();}).catch(()=>{starting=false;update();});
        // Some policies leave the resume promise pending. Permit a later real gesture.
        setTimeout(()=>{starting=false;},500);
      }
      update();
    }catch{unavailable=true;update();}
  }
  function gesture(e){if(!e.isTrusted||e.target.closest?.('[data-sound]'))return;start(true);}
  for(const type of ['pointerdown','pointerup','keydown','click'])document.addEventListener(type,gesture,true);
  document.addEventListener('click',e=>{
    const control=e.target.closest?.('[data-sound]'); if(!control)return;
    const kind=control.dataset.sound;
    if(kind==='all')prefs.music=prefs.effects=!wanted(); else prefs[kind]=!prefs[kind];
    if(!prefs.effects)pendingEffect=null;
    save();paint();update();start(e.isTrusted);
    if(kind!=='music')effect({gallery:'receipt',lawn:'turf',bank:'stamp',sale:'receipt'}[theme]||'tape');
  });
  document.addEventListener('visibilitychange',()=>{if(!ac){if(!document.hidden)start();return;}if(document.hidden){pendingEffect=null;ready=false;if(ac.state==='running')ac.suspend().catch(()=>{});}else{if(ac.state==='suspended'&&wanted())ac.resume().then(settle).catch(()=>update());else start();}});
  function tone(t,d,f,g,amp,type='sine'){
    const o=ac.createOscillator(),v=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(g,t+d);v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(amp,t+.004);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v).connect(fxBus);o.start(t);o.stop(t+d+.01);
  }
  function noise(t,d,f,q,amp){
    const n=Math.ceil(ac.sampleRate*d),b=ac.createBuffer(1,n,ac.sampleRate),z=b.getChannelData(0);for(let i=0;i<n;i++)z[i]=(Math.random()*2-1)*Math.min(1,i/20)*Math.pow(1-i/n,2);
    const s=ac.createBufferSource(),k=ac.createBiquadFilter(),v=ac.createGain();s.buffer=b;k.type='bandpass';k.frequency.value=f;k.Q.value=q;v.gain.value=amp;s.connect(k).connect(v).connect(fxBus);s.start(t);
  }
  const effects={
    stamp(t){noise(t,.08,450,1,.43);tone(t,.13,120,55,.25);noise(t+.11,.035,2100,1,.15);},
    tape(t){noise(t,.045,1600,2,.24);tone(t+.025,.09,580,520,.09,'triangle');noise(t+.1,.08,2600,.8,.16);},
    broadcast(t){tone(t,.073,675,675,.13,'triangle');tone(t+.09,.1,890,890,.11,'triangle');},
    receipt(t){noise(t,.055,2500,1,.26);tone(t,.05,180,100,.15,'triangle');noise(t+.09,.11,3100,2,.17);},
    no(t){tone(t,.085,155,138,.17,'triangle');tone(t+.12,.1,123,100,.14,'triangle');},
    coins(t){for(let i=0;i<6;i++){const f=1800+i*310;const q=t+.045*i;tone(q,.135,f,f*.985,.075);tone(q,.075,f*1.51,f*1.49,.04);}},
    thud(t,v=700){const k=Math.min(1,v/1500);tone(t,.105,135,48,.27*k);noise(t,.04,700,1,.3*k);},
    paper(t){noise(t,.21,3200,.65,.19);noise(t+.07,.14,4800,.7,.12);},
    turf(t){noise(t,.28,850,.8,.22);noise(t+.08,.15,260,.8,.22);tone(t+.1,.13,90,45,.11);}
  };
  function effect(name,...args){
    if(!prefs.effects||document.hidden||!effects[name])return false;
    if(!ready||ac?.state!=='running'){if(starting)pendingEffect=[name,args,performance.now()];return false;}
    if(name==='thud'&&ac.currentTime-last<.045)return false;
    if(name==='thud')last=ac.currentTime;
    effects[name](ac.currentTime,...args);return true;
  }
  window.HarperAudio={effect,inspect:()=>({context:ac?.state||'none',music:prefs.music,effects:prefs.effects,musicGain:scoreBus?.gain.value||0,fxGain:fxBus?.gain.value||0,loop:!!source,samples:buffer?.length||0})};
  document.addEventListener('click',e=>{
    const b=e.target.closest?.('button'); if(!b||b.disabled||b.matches('[data-sound]'))return;
    if(theme==='broadcast'&&b.matches('.hold,.slot,.rollit,.again,[data-kind]'))effect(b.matches('.rollit')?'broadcast':'tape');
    if(theme==='security'&&b.matches('.mon,.key,.back,.wake,.open'))effect('tape');
    if(theme==='bank'&&b.matches('#bhand,#bjane,#bprint'))effect(b.matches('#bhand')?'stamp':'paper');
    else if(theme==='bank'&&b.matches('#bopen,#bagain,[data-bad]'))effect('paper');
  });
  if(theme==='security')document.addEventListener('change',e=>{if(e.target.matches('.roll input'))effect('tape');});
  if(theme==='lawn'&&'IntersectionObserver'in window){
    const section=document.querySelector('.letter');if(section)new IntersectionObserver((entries,obs)=>{if(entries.some(e=>e.isIntersecting)&&effect('turf'))obs.disconnect();},{threshold:.35}).observe(section);
  }
  paint();start();
})();
