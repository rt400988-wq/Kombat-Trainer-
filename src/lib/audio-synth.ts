// Dopamine sound synthesizer utilizing browser Web Audio API
// No assets or file downloads required - 100% resilient offline synth triggers

let audioCtx: AudioContext | null = null;
let synthInterval: any = null;
let currentTrackIndex = 0;
let currentStepNum = 0;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Triggers a satisfying high-pitch coin-ding sound for strikes
 */
export function playDingSound(comboCount: number = 0) {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    // Climb frequency pitch with combo count (addictive feedback!)
    const baseFreq = 523.25; // C5 note
    const pitchOffset = Math.min(12, comboCount) * 45; 
    osc.frequency.setValueAtTime(baseFreq + pitchOffset, ctx.currentTime);

    // Retro dual tone effect
    osc.type = "sine";
    
    gainNode.gain.setValueAtTime(0.18, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.25);

    // Overlaid chime for high pitch
    if (comboCount > 0 && comboCount % 5 === 0) {
      const highOsc = ctx.createOscillator();
      const highGain = ctx.createGain();
      highOsc.frequency.setValueAtTime((baseFreq + pitchOffset) * 1.5, ctx.currentTime);
      highOsc.type = "triangle";
      highGain.gain.setValueAtTime(0.08, ctx.currentTime);
      highGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
      highOsc.connect(highGain);
      highGain.connect(ctx.destination);
      highOsc.start();
      highOsc.stop(ctx.currentTime + 0.4);
    }
  } catch (e) {
    console.warn("Audio Context init blocked", e);
  }
}

/**
 * Sweeping synthesiser rise for leveling up or state upgrades
 */
export function playLevelUpSound() {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(220, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.5);

    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.55);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.55);
  } catch (e) {}
}

/**
 * Heavy power sound for critical damage and boss defeat
 */
export function playCriticalSound() {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(110, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(330, ctx.currentTime + 0.4);

    osc2.type = "sine";
    osc2.frequency.setValueAtTime(115, ctx.currentTime);
    osc2.frequency.linearRampToValueAtTime(345, ctx.currentTime + 0.4);

    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);

    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc2.start();
    osc.stop(ctx.currentTime + 0.4);
    osc2.stop(ctx.currentTime + 0.4);
  } catch (e) {}
}

/**
 * Satisfying low swoosh / dodge sound for successful slips
 */
export function playSlipSound() {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(600, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.3);

    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.3);
  } catch (e) {}
}

/**
 * Pop sound when user breaks a targetzone successfully
 */
export function playTargetHitSound() {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(350, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(1046.5, ctx.currentTime + 0.15); // C6 Note climb

    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.2);
  } catch (e) {}
}

/**
 * Procedural soundtrack looper for hyper motivating rhythm kombat beats
 */
export function startSoundtrackLoop(trackIndex: number = 0, bpm: number = 125, isMuted: boolean = false) {
  stopSoundtrackLoop();
  if (isMuted) return;

  try {
    const ctx = getAudioContext();
    currentTrackIndex = trackIndex;
    currentStepNum = 0;

    const intervalTimeMs = (60000 / bpm) / 4; // Sixteenth or eighth notes depends

    synthInterval = setInterval(() => {
      if (isMuted) return;
      try {
        const nowTime = ctx.currentTime;
        
        // Let's build 3 cute electronic tracks
        if (trackIndex === 0) {
          // Track 1: "Neon Cyber Strike" (Kick & Snare + Acidic Bassline)
          // Beat loop: Kick on 0, 8, Snare on 4, 12. Bass note every 2 steps.
          const step16 = currentStepNum % 16;
          
          // Synthesize Kick
          if (step16 === 0 || step16 === 8 || step16 === 10) {
            triggerKick(ctx, nowTime);
          }
          // Synthesize Snare
          if (step16 === 4 || step16 === 12) {
            triggerSnare(ctx, nowTime);
          }
          // Bass melody note
          if (step16 % 2 === 0) {
            const notes = [110, 110, 130.81, 110, 146.83, 110, 164.81, 146.83];
            const bassFreq = notes[Math.floor(step16 / 2) % notes.length];
            triggerBassSynth(ctx, bassFreq, nowTime, 0.15);
          }
        } 
        else if (trackIndex === 1) {
          // Track 2: "Retro Dojo Pulse" (Higher tempo tribal vibe)
          const step16 = currentStepNum % 16;
          if (step16 === 0 || step16 === 4 || step16 === 8 || step16 === 12) {
            triggerKick(ctx, nowTime);
          }
          if (step16 === 2 || step16 === 6 || step16 === 10 || step16 === 14) {
            triggerHihat(ctx, nowTime);
          }
          if (step16 === 6 || step16 === 14) {
            triggerSnare(ctx, nowTime);
          }
          // Bass pattern
          if (step16 % 4 === 0) {
            const bassFreq = step16 === 0 ? 82.41 : step16 === 8 ? 98.00 : 110.0; // E2, G2, A2
            triggerBassSynth(ctx, bassFreq, nowTime, 0.2);
          }
        }
        else {
          // Track 3: "Zen Flow Pulse" (Ambient, minimal chill step)
          const step16 = currentStepNum % 16;
          if (step16 === 0 || step16 === 8) {
            triggerKick(ctx, nowTime, 0.08); // lighter kick
          }
          if (step16 === 8) {
            triggerSnare(ctx, nowTime, 0.04);
          }
          if (step16 % 4 === 1) {
            // Melodic ambient sine droplet note
            const scale = [261.63, 293.66, 329.63, 392.00, 440.00]; // Pentatonic major C
            const dropFreq = scale[Math.floor(currentStepNum / 4) % scale.length];
            triggerBassSynth(ctx, dropFreq, nowTime, 0.25, "sine");
          }
        }

        currentStepNum++;
      } catch (innerE) {}
    }, intervalTimeMs);

  } catch (err) {
    console.warn("Backing synth error:", err);
  }
}

export function stopSoundtrackLoop() {
  if (synthInterval) {
    clearInterval(synthInterval);
    synthInterval = null;
  }
}

// Procedural instruments generators inside browser
function triggerKick(ctx: AudioContext, time: number, vol = 0.16) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  
  osc.type = "sine";
  osc.frequency.setValueAtTime(150, time);
  osc.frequency.exponentialRampToValueAtTime(0.01, time + 0.12);
  
  gain.gain.setValueAtTime(vol, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);
  
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(time);
  osc.stop(time + 0.13);
}

function triggerSnare(ctx: AudioContext, time: number, vol = 0.08) {
  // Snare is composed of short triangle wave + white noise, we can simulate with high frequency triangle
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  
  osc.type = "triangle";
  osc.frequency.setValueAtTime(180, time);
  osc.frequency.linearRampToValueAtTime(100, time + 0.15);
  
  gain.gain.setValueAtTime(vol, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.15);
  
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(time);
  osc.stop(time + 0.16);
}

function triggerHihat(ctx: AudioContext, time: number, vol = 0.03) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  
  osc.type = "triangle";
  osc.frequency.setValueAtTime(8000, time);
  
  gain.gain.setValueAtTime(vol, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.06);
  
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(time);
  osc.stop(time + 0.07);
}

function triggerBassSynth(ctx: AudioContext, freq: number, time: number, duration: number, type: OscillatorType = "triangle") {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  
  osc.type = type;
  osc.frequency.setValueAtTime(freq, time);
  
  gain.gain.setValueAtTime(0.07, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
  
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(time);
  osc.stop(time + duration + 0.02);
}

