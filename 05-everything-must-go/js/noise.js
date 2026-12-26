/* The sale's noises, played by the shared sound script: silent until the visitor turns sound on. */
(() => {
  EMG.quiet = false;
  const call = (name, ...args) => { if (!EMG.quiet) window.HarperAudio?.effect(name, ...args); };
  EMG.sound = { gun: () => call('receipt'), no: () => call('no'), coins: () => call('coins'), thud: v => call('thud',v), paper: () => call('paper') };
})();
