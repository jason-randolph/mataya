// Procedural sound effects using Web Audio API
// No external files needed!

let audioCtx = null;
let titleMusicNodes = null;
let titleMusicPlaying = false;
let wantsTitleMusic = false;

// Global listener: on first user interaction, unlock audio and start music if requested
function onFirstInteraction() {
  const ctx = getCtx();
  if (ctx.state === 'suspended') {
    ctx.resume().then(() => {
      if (wantsTitleMusic && !titleMusicPlaying) {
        titleMusicPlaying = true;
        titleMusicNodes = playTitleLoop(ctx);
      }
    });
  } else if (wantsTitleMusic && !titleMusicPlaying) {
    titleMusicPlaying = true;
    titleMusicNodes = playTitleLoop(ctx);
  }
}
document.addEventListener('pointerdown', onFirstInteraction, { once: true });
document.addEventListener('keydown', onFirstInteraction, { once: true });
document.addEventListener('touchstart', onFirstInteraction, { once: true });

function getCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

export function resumeAudio() {
  const ctx = getCtx();
  if (ctx.state === 'suspended') ctx.resume();
}

// --- Title screen music ---
export function startTitleMusic() {
  wantsTitleMusic = true;
  if (titleMusicPlaying) return;
  const ctx = getCtx();
  if (ctx.state === 'suspended') {
    // Audio not unlocked yet - the global listener will start it
    return;
  }
  titleMusicPlaying = true;
  titleMusicNodes = playTitleLoop(ctx);
}

export function stopTitleMusic() {
  wantsTitleMusic = false;
  if (!titleMusicPlaying || !titleMusicNodes) return;
  titleMusicPlaying = false;
  const { masterGain } = titleMusicNodes;
  const ctx = getCtx();
  // Fade out over 400ms
  masterGain.gain.setValueAtTime(masterGain.gain.value, ctx.currentTime);
  masterGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);
  // Clean up after fade
  setTimeout(() => {
    if (titleMusicNodes) {
      titleMusicNodes.stop();
      titleMusicNodes = null;
    }
  }, 500);
}

export function playSound(type) {
  const ctx = getCtx();
  if (ctx.state === 'suspended') ctx.resume();

  switch (type) {
    case 'click': return playClick(ctx);
    case 'stomp': return playStomp(ctx);
    case 'jump': return playJump(ctx);
    case 'hide': return playHide(ctx);
    case 'dinoAppear': return playDinoAppear(ctx);
    case 'dinoRoar': return playDinoRoar(ctx);
    case 'success': return playSuccess(ctx);
    case 'caught': return playCaught(ctx);
    case 'star': return playStar(ctx);
    case 'levelComplete': return playLevelComplete(ctx);
    case 'gallop': return playGallop(ctx);
    case 'sparkle': return playSparkle(ctx);
    case 'giggle': return playGiggle(ctx);
    case 'countdown': return playCountdown(ctx);
    case 'timeWarning': return playTimeWarning(ctx);
  }
}

function playClick(ctx) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.frequency.setValueAtTime(800, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.05);
  gain.gain.setValueAtTime(0.15, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.1);
}

function playStomp(ctx) {
  // Big bass thump + crunch
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(120, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.2);
  gain.gain.setValueAtTime(0.4, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.3);

  // Noise burst
  const bufferSize = ctx.sampleRate * 0.1;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  }
  const noise = ctx.createBufferSource();
  const noiseGain = ctx.createGain();
  noise.buffer = buffer;
  noise.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  noiseGain.gain.setValueAtTime(0.2, ctx.currentTime);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
  noise.start(ctx.currentTime);
}

function playJump(ctx) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.type = 'sine';
  osc.frequency.setValueAtTime(300, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.15);
  gain.gain.setValueAtTime(0.2, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.2);
}

function playHide(ctx) {
  // Sneaky whoosh
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.type = 'sine';
  osc.frequency.setValueAtTime(600, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.2);
  gain.gain.setValueAtTime(0.15, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.25);
}

function playDinoAppear(ctx) {
  // Dramatic low rumble
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(80, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.3);
  osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.5);
  gain.gain.setValueAtTime(0.15, ctx.currentTime);
  gain.gain.setValueAtTime(0.2, ctx.currentTime + 0.2);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.6);
}

function playDinoRoar(ctx) {
  // Silly roar - wobbling frequency
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.connect(lfoGain);
  lfoGain.connect(osc.frequency);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(200, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.4);
  lfo.frequency.setValueAtTime(15, ctx.currentTime);
  lfoGain.gain.setValueAtTime(50, ctx.currentTime);
  gain.gain.setValueAtTime(0.2, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
  osc.start(ctx.currentTime);
  lfo.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.5);
  lfo.stop(ctx.currentTime + 0.5);
}

function playSuccess(ctx) {
  // Happy ascending arpeggio
  const notes = [523, 659, 784, 1047]; // C5, E5, G5, C6
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.1);
    gain.gain.setValueAtTime(0.2, ctx.currentTime + i * 0.1);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.1 + 0.3);
    osc.start(ctx.currentTime + i * 0.1);
    osc.stop(ctx.currentTime + i * 0.1 + 0.3);
  });
}

function playCaught(ctx) {
  // Silly descending slide + boing
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(600, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.3);
  osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.4);
  osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.5);
  gain.gain.setValueAtTime(0.25, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.55);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.55);
}

function playStar(ctx) {
  // Sparkly chime
  const osc = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  osc2.connect(gain);
  gain.connect(ctx.destination);
  osc.type = 'sine';
  osc2.type = 'sine';
  osc.frequency.setValueAtTime(1200, ctx.currentTime);
  osc2.frequency.setValueAtTime(1500, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(2000, ctx.currentTime + 0.2);
  osc2.frequency.exponentialRampToValueAtTime(2400, ctx.currentTime + 0.2);
  gain.gain.setValueAtTime(0.12, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
  osc.start(ctx.currentTime);
  osc2.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.4);
  osc2.stop(ctx.currentTime + 0.4);
}

function playLevelComplete(ctx) {
  // Triumphant fanfare
  const melody = [523, 659, 784, 1047, 784, 1047, 1318];
  const durations = [0.15, 0.15, 0.15, 0.3, 0.15, 0.15, 0.5];
  let t = 0;
  melody.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, ctx.currentTime + t);
    gain.gain.setValueAtTime(0.2, ctx.currentTime + t);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + durations[i]);
    osc.start(ctx.currentTime + t);
    osc.stop(ctx.currentTime + t + durations[i] + 0.05);
    t += durations[i];
  });
}

function playGallop(ctx) {
  // Quick clip-clop
  for (let i = 0; i < 2; i++) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'square';
    osc.frequency.setValueAtTime(i === 0 ? 200 : 160, ctx.currentTime + i * 0.08);
    gain.gain.setValueAtTime(0.06, ctx.currentTime + i * 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.08 + 0.05);
    osc.start(ctx.currentTime + i * 0.08);
    osc.stop(ctx.currentTime + i * 0.08 + 0.05);
  }
}

function playSparkle(ctx) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.type = 'sine';
  osc.frequency.setValueAtTime(2000 + Math.random() * 1000, ctx.currentTime);
  gain.gain.setValueAtTime(0.08, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.15);
}

function playGiggle(ctx) {
  // Quick wobbling high notes = silly giggle
  for (let i = 0; i < 5; i++) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800 + i * 100 + Math.random() * 100, ctx.currentTime + i * 0.06);
    gain.gain.setValueAtTime(0.1, ctx.currentTime + i * 0.06);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.06 + 0.08);
    osc.start(ctx.currentTime + i * 0.06);
    osc.stop(ctx.currentTime + i * 0.06 + 0.08);
  }
}

function playCountdown(ctx) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.type = 'sine';
  osc.frequency.setValueAtTime(440, ctx.currentTime);
  gain.gain.setValueAtTime(0.12, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.15);
}

function playTimeWarning(ctx) {
  // Urgent beeps
  for (let i = 0; i < 3; i++) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'square';
    osc.frequency.setValueAtTime(880, ctx.currentTime + i * 0.12);
    gain.gain.setValueAtTime(0.1, ctx.currentTime + i * 0.12);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.12 + 0.08);
    osc.start(ctx.currentTime + i * 0.12);
    osc.stop(ctx.currentTime + i * 0.12 + 0.08);
  }
}

// --- Looping title screen music ---
// A cheerful, adventurous melody that loops continuously
function playTitleLoop(ctx) {
  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0, ctx.currentTime);
  masterGain.gain.linearRampToValueAtTime(1, ctx.currentTime + 0.5); // fade in
  masterGain.connect(ctx.destination);

  // Melody: cheerful adventure theme in C major
  // Each bar is 2 seconds, 4 bars = 8 second loop
  const bpm = 120;
  const beatLen = 60 / bpm;
  const barLen = beatLen * 4;
  const loopLen = barLen * 4; // 8 seconds

  // Melody notes (freq, start beat, duration in beats)
  const melody = [
    // Bar 1 - opening motif
    [523, 0, 0.5],    // C5
    [587, 0.5, 0.5],  // D5
    [659, 1, 1],      // E5
    [784, 2, 0.5],    // G5
    [659, 2.5, 0.5],  // E5
    [784, 3, 1],      // G5
    // Bar 2 - rising
    [880, 4, 0.5],    // A5
    [784, 4.5, 0.5],  // G5
    [659, 5, 1],      // E5
    [587, 6, 0.5],    // D5
    [523, 6.5, 0.5],  // C5
    [587, 7, 1],      // D5
    // Bar 3 - playful
    [659, 8, 0.5],    // E5
    [784, 8.5, 0.5],  // G5
    [880, 9, 0.75],   // A5
    [784, 9.75, 0.25],// G5
    [659, 10, 1],     // E5
    [784, 11, 0.5],   // G5
    [880, 11.5, 0.5], // A5
    // Bar 4 - resolution
    [1047, 12, 1],    // C6
    [880, 13, 0.5],   // A5
    [784, 13.5, 0.5], // G5
    [659, 14, 1],     // E5
    [523, 15, 1],     // C5
  ];

  // Bass line (lower octave, simple)
  const bass = [
    [131, 0, 2],    // C3
    [165, 2, 2],    // E3
    [131, 4, 2],    // C3
    [196, 6, 2],    // G3
    [175, 8, 2],    // F3
    [131, 10, 2],   // C3
    [196, 12, 2],   // G3
    [131, 14, 2],   // C3
  ];

  // Chord pads (gentle sustained chords)
  const chords = [
    // C major
    [[262, 330, 392], 0, 4],
    // F major
    [[349, 440, 523], 4, 4],
    // Am
    [[220, 262, 330], 8, 4],
    // G major -> C
    [[196, 247, 294], 12, 2],
    [[262, 330, 392], 14, 2],
  ];

  let allOscillators = [];
  let intervalId = null;

  function scheduleLoop(startTime) {
    // Melody
    melody.forEach(([freq, startBeat, durBeats]) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(masterGain);
      osc.type = 'triangle';
      const noteStart = startTime + startBeat * beatLen;
      const noteDur = durBeats * beatLen;
      osc.frequency.setValueAtTime(freq, noteStart);
      gain.gain.setValueAtTime(0, noteStart);
      gain.gain.linearRampToValueAtTime(0.12, noteStart + 0.02);
      gain.gain.setValueAtTime(0.12, noteStart + noteDur - 0.05);
      gain.gain.linearRampToValueAtTime(0, noteStart + noteDur);
      osc.start(noteStart);
      osc.stop(noteStart + noteDur + 0.01);
      allOscillators.push(osc);
    });

    // Bass
    bass.forEach(([freq, startBeat, durBeats]) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(masterGain);
      osc.type = 'sine';
      const noteStart = startTime + startBeat * beatLen;
      const noteDur = durBeats * beatLen;
      osc.frequency.setValueAtTime(freq, noteStart);
      gain.gain.setValueAtTime(0, noteStart);
      gain.gain.linearRampToValueAtTime(0.1, noteStart + 0.03);
      gain.gain.setValueAtTime(0.1, noteStart + noteDur - 0.05);
      gain.gain.linearRampToValueAtTime(0, noteStart + noteDur);
      osc.start(noteStart);
      osc.stop(noteStart + noteDur + 0.01);
      allOscillators.push(osc);
    });

    // Chords
    chords.forEach(([freqs, startBeat, durBeats]) => {
      freqs.forEach(freq => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(masterGain);
        osc.type = 'sine';
        const noteStart = startTime + startBeat * beatLen;
        const noteDur = durBeats * beatLen;
        osc.frequency.setValueAtTime(freq, noteStart);
        gain.gain.setValueAtTime(0, noteStart);
        gain.gain.linearRampToValueAtTime(0.04, noteStart + 0.1);
        gain.gain.setValueAtTime(0.04, noteStart + noteDur - 0.1);
        gain.gain.linearRampToValueAtTime(0, noteStart + noteDur);
        osc.start(noteStart);
        osc.stop(noteStart + noteDur + 0.01);
        allOscillators.push(osc);
      });
    });
  }

  // Schedule first loop
  scheduleLoop(ctx.currentTime);

  // Schedule subsequent loops
  intervalId = setInterval(() => {
    if (!titleMusicPlaying) {
      clearInterval(intervalId);
      return;
    }
    // Clean up old oscillators
    allOscillators = allOscillators.filter(o => {
      try { return o.context.currentTime < o._stopTime; } catch { return false; }
    });
    scheduleLoop(ctx.currentTime + 0.05);
  }, loopLen * 1000 - 100); // re-schedule just before loop ends

  return {
    masterGain,
    stop: () => {
      clearInterval(intervalId);
      allOscillators.forEach(o => {
        try { o.stop(); } catch {}
      });
      allOscillators = [];
      try { masterGain.disconnect(); } catch {}
    }
  };
}
