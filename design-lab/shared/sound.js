/* Original score and diegetic foley, enabled by default; obey browser autoplay policy. */
(() => {
  'use strict';
  const script = document.currentScript, theme = script.dataset.cue || 'gallery';
  const settings = { music: .36, effects: .45 };
  try { const x=JSON.parse(localStorage.getItem('harper-audio-levels')||'{}'); for(const k of Object.keys(settings)) if(Number.isFinite(x[k])) settings[k]=Math.max(0,Math.min(1,x[k])); } catch {}
  const prefs = { music: true, effects: true, muted: false };
  // The old preference key stored only volume; it never recorded an explicit mute.
  try { const x=JSON.parse(localStorage.getItem('harper-audio-preferences-v2')||'{}'); for(const k of Object.keys(prefs)) if(typeof x[k]==='boolean') prefs[k]=x[k]; } catch {}
  let ac, scoreBus, fxBus, buffer, source, ready=false, starting=false, unavailable=false, pendingEffect=null, musicOn=prefs.music, fxOn=prefs.effects, muted=prefs.muted;
  let last=0;
  const css=document.createElement('link'); css.rel='stylesheet'; css.href=new URL('sound.css',script.src); document.head.append(css);
  const box=document.createElement('aside');
  box.className='harper-audio';box.dataset.theme=theme;
  box.setAttribute('aria-label','Sound controls');
  box.innerHTML='<button type="button" class="ha-trigger" aria-expanded="false" aria-controls="harper-audio-panel"><svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M15 9q3 3 0 6m3-9q6 6 0 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg><span>Sound</span></button><div class="ha-panel" id="harper-audio-panel" hidden><strong>Sound controls</strong><small>The Payment Is Due · original score</small><label><input type="checkbox" data-track="music"> Music <input type="range" aria-label="Music volume" min="0" max="1" step=".05" data-level="music"></label><label><input type="checkbox" data-track="effects"> Effects <input type="range" aria-label="Effects volume" min="0" max="1" step=".05" data-level="effects"></label><button type="button" class="ha-mute" aria-pressed="false">Mute all</button><small role="status" class="ha-status">Starting audio...</small></div>';
  document.body.append(box);
  const $=s=>box.querySelector(s), panel=$('.ha-panel'), trigger=$('.ha-trigger'), status=$('.ha-status');
  const mq=$('[data-track="music"]'), fq=$('[data-track="effects"]'), mute=$('.ha-mute');
  mq.checked=musicOn; fq.checked=fxOn;
  for (const slider of box.querySelectorAll('[data-level]')) slider.value=settings[slider.dataset.level];
  const savePrefs=()=>{try{localStorage.setItem('harper-audio-preferences-v2',JSON.stringify({music:musicOn,effects:fxOn,muted}));}catch{}};
  function update(){
    if(scoreBus)scoreBus.gain.setTargetAtTime(muted||!musicOn?0:settings.music,ac.currentTime,.025);
    if(fxBus)fxBus.gain.setTargetAtTime(muted||!fxOn?0:settings.effects,ac.currentTime,.015);
    box.classList.toggle('ha-on',!muted&&(musicOn||fxOn)); mute.setAttribute('aria-pressed',String(muted));mute.textContent=muted?'Unmute all':'Mute all';
    status.textContent=unavailable?'Audio unavailable on this device.':muted?'Muted':!(musicOn||fxOn)?'Sound off.':document.hidden?'Paused while hidden.':!ready?'Sound on. Starts on first interaction.':(musicOn?'Music playing':'Music off')+(fxOn?' · Effects on':' · Effects off');
    if ((!musicOn||muted) && source) { try{source.stop()}catch{} source=null; }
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
    if(source||!musicOn||muted||!ready||document.hidden)return;
    if(!buffer){const pcm=window.HarperScore(ac.sampleRate);buffer=ac.createBuffer(2,pcm.left.length,pcm.rate);buffer.copyToChannel(pcm.left,0);buffer.copyToChannel(pcm.right,1);}
    source=ac.createBufferSource(); source.buffer=buffer;source.loop=true;source.connect(scoreBus);source.start();
  }
  function settle(){
    ready=ac?.state==='running'&&!document.hidden;
    if(ready){try{playMusic();}catch{unavailable=true;ready=false;}}
    update();
    if(ready&&pendingEffect){const [name,args,when]=pendingEffect;pendingEffect=null;if(performance.now()-when<700)effect(name,...args);}
  }
  // Browsers that allow autoplay start immediately; others remain suspended
  // until a real pointer/keyboard gesture. Never manufacture activation.
  function start(trusted=false){
    if(muted||!(musicOn||fxOn)||document.hidden||unavailable){update();return;}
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
  function gesture(e){if(!e.isTrusted)return;if(e.target.closest?.('.ha-panel input[type=checkbox],.ha-mute'))return;start(true);}
  document.addEventListener('pointerdown',gesture,true);
  document.addEventListener('pointerup',gesture,true);
  document.addEventListener('keydown',gesture,true);
  document.addEventListener('click',gesture,true);
  function switchTrack(e){musicOn=mq.checked;fxOn=fq.checked;savePrefs();update();start(e.isTrusted);}
  mq.addEventListener('change',switchTrack);
  fq.addEventListener('change',e=>{switchTrack(e);if(fxOn)effect(theme==='gallery'?'receipt':theme==='lawn'?'turf':theme==='bank'?'stamp':theme==='sale'?'receipt':'tape');});
  mute.addEventListener('click',e=>{muted=!muted;pendingEffect=null;savePrefs();update();if(!muted)start(e.isTrusted);});
  box.addEventListener('input',e=>{const k=e.target.dataset.level;if(!k)return;settings[k]=+e.target.value;update();try{localStorage.setItem('harper-audio-levels',JSON.stringify(settings));}catch{}});
  trigger.addEventListener('click',()=>{panel.hidden=!panel.hidden;trigger.setAttribute('aria-expanded',String(!panel.hidden));});
  box.addEventListener('keydown',e=>{if(e.key==='Escape'){panel.hidden=true;trigger.setAttribute('aria-expanded','false');trigger.focus();}});
  document.addEventListener('pointerdown',e=>{if(!box.contains(e.target)&&!panel.hidden){panel.hidden=true;trigger.setAttribute('aria-expanded','false');}});
  document.addEventListener('visibilitychange',()=>{if(!ac){if(!document.hidden)start();return;}if(document.hidden){pendingEffect=null;ready=false;if(ac.state==='running')ac.suspend().catch(()=>{});update();}else{if(ac.state==='suspended'&&!muted&&(musicOn||fxOn))ac.resume().then(settle).catch(()=>update());else start();}});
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
    if(!fxOn||muted||!settings.effects||document.hidden||!effects[name])return false;
    if(!ready||ac?.state!=='running'){if(starting)pendingEffect=[name,args,performance.now()];return false;}
    if(name==='thud'&&ac.currentTime-last<.045)return false;
    if(name==='thud')last=ac.currentTime;
    effects[name](ac.currentTime,...args);return true;
  }
  window.HarperAudio={effect,inspect:()=>({context:ac?.state||'none',music:musicOn,effects:fxOn,muted,musicGain:scoreBus?.gain.value||0,fxGain:fxBus?.gain.value||0,loop:!!source,samples:buffer?.length||0})};
  document.addEventListener('click',e=>{
    const b=e.target.closest?.('button'); if(!b||box.contains(b)||b.disabled)return;
    if(theme==='broadcast'&&b.matches('.hold,.slot,.rollit,.again,[data-kind]'))effect(b.matches('.rollit')?'broadcast':'tape');
    if(theme==='security'&&b.matches('.mon,.key,.back,.wake,.open'))effect('tape');
    if(theme==='bank'&&b.matches('#bhand,#bjane,#bprint'))effect(b.matches('#bhand')?'stamp':'paper');
    else if(theme==='bank'&&b.matches('#bopen,#bagain,[data-bad]'))effect('paper');
  });
  if(theme==='security')document.addEventListener('change',e=>{if(e.target.matches('.roll input'))effect('tape');});
  if(theme==='lawn'&&'IntersectionObserver'in window){
    const section=document.querySelector('.letter');if(section)new IntersectionObserver((entries,obs)=>{if(entries.some(e=>e.isIntersecting)&&effect('turf'))obs.disconnect();},{threshold:.35}).observe(section);
  }
  update();start();
})();
