/* The sale's diegetic sound bus, shared with the opt-in audio drawer. */
(() => {
  EMG.quiet = false;
  const call = (name, ...args) => { if (!EMG.quiet) window.HarperAudio?.effect(name, ...args); };
  EMG.sound = { gun: () => call('receipt'), no: () => call('no'), coins: () => call('coins'), thud: v => call('thud',v), paper: () => call('paper') };
})();
