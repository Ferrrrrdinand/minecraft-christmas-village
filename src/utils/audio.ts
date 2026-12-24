let audioCtx: AudioContext | null = null;
let masterBus: GainNode | null = null;
let reverbSend: GainNode | null = null;
let noiseBuffer: AudioBuffer | null = null;

function setupAudioGraph(ctx: AudioContext): void {
  if (masterBus) return;

  const compressor = ctx.createDynamicsCompressor();
  compressor.threshold.setValueAtTime(-16, ctx.currentTime);
  compressor.knee.setValueAtTime(18, ctx.currentTime);
  compressor.ratio.setValueAtTime(4, ctx.currentTime);
  compressor.attack.setValueAtTime(0.005, ctx.currentTime);
  compressor.release.setValueAtTime(0.2, ctx.currentTime);

  masterBus = ctx.createGain();
  masterBus.gain.setValueAtTime(0.9, ctx.currentTime);

  // Warm Hall Reverb via stereo-like dual feedback delay + lowpass
  reverbSend = ctx.createGain();
  reverbSend.gain.setValueAtTime(0.28, ctx.currentTime);

  const delay1 = ctx.createDelay();
  delay1.delayTime.setValueAtTime(0.11, ctx.currentTime);
  const delay2 = ctx.createDelay();
  delay2.delayTime.setValueAtTime(0.19, ctx.currentTime);

  const fb1 = ctx.createGain();
  fb1.gain.setValueAtTime(0.32, ctx.currentTime);
  const fb2 = ctx.createGain();
  fb2.gain.setValueAtTime(0.26, ctx.currentTime);

  const damp = ctx.createBiquadFilter();
  damp.type = 'lowpass';
  damp.frequency.setValueAtTime(2400, ctx.currentTime);

  masterBus.connect(compressor);
  reverbSend.connect(delay1);
  reverbSend.connect(delay2);
  delay1.connect(fb1);
  fb1.connect(damp);
  delay2.connect(fb2);
  fb2.connect(damp);
  damp.connect(delay1);
  damp.connect(compressor);

  compressor.connect(ctx.destination);

  // Pre-build white noise buffer for sleigh bells
  const sampleRate = ctx.sampleRate;
  const len = Math.floor(sampleRate * 0.25);
  noiseBuffer = ctx.createBuffer(1, len, sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < len; i++) {
    data[i] = Math.random() * 2 - 1;
  }
}

export function ensureAudioCtx(): AudioContext | null {
  if (!audioCtx && typeof window !== 'undefined') {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx) {
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    setupAudioGraph(audioCtx);
  }
  return audioCtx;
}

export function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'square',
  gainVal = 0.08,
  delay = 0
): void {
  const ctx = ensureAudioCtx();
  if (!ctx || !masterBus || freq <= 0) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(gainVal, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(masterBus);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/** Realistic warm celesta / acoustic music-box lead note */
export function playLeadPianoBell(freq: number, durationSec: number, vol = 0.14): void {
  const ctx = ensureAudioCtx();
  if (!ctx || !masterBus || !reverbSend || freq <= 0) return;

  const now = ctx.currentTime;
  const sustain = Math.max(0.28, durationSec * 1.15);

  // Fundamental (warm sine) + 2nd harmonic (soft triangle) + subtle bell chime
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const osc3 = ctx.createOscillator();

  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(freq, now);

  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(freq * 2, now);

  osc3.type = 'sine';
  osc3.frequency.setValueAtTime(freq * 3, now);

  const env1 = ctx.createGain();
  env1.gain.setValueAtTime(0.0001, now);
  env1.gain.linearRampToValueAtTime(vol, now + 0.012);
  env1.gain.exponentialRampToValueAtTime(vol * 0.35, now + sustain * 0.45);
  env1.gain.exponentialRampToValueAtTime(0.0001, now + sustain);

  const env2 = ctx.createGain();
  env2.gain.setValueAtTime(0.0001, now);
  env2.gain.linearRampToValueAtTime(vol * 0.28, now + 0.008);
  env2.gain.exponentialRampToValueAtTime(0.0001, now + sustain * 0.45);

  const env3 = ctx.createGain();
  env3.gain.setValueAtTime(0.0001, now);
  env3.gain.linearRampToValueAtTime(vol * 0.1, now + 0.005);
  env3.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

  osc1.connect(env1);
  osc2.connect(env2);
  osc3.connect(env3);

  env1.connect(masterBus);
  env2.connect(masterBus);
  env3.connect(masterBus);

  env1.connect(reverbSend);
  env2.connect(reverbSend);

  osc1.start(now);
  osc2.start(now);
  osc3.start(now);

  osc1.stop(now + sustain + 0.03);
  osc2.stop(now + sustain + 0.03);
  osc3.stop(now + 0.18);
}

/** Warm string/pad chord accompaniment */
export function playWarmChord(notes: string[], durationSec: number, vol = 0.045): void {
  const ctx = ensureAudioCtx();
  if (!ctx || !masterBus || !reverbSend || notes.length === 0) return;

  const now = ctx.currentTime;
  const dur = Math.max(0.35, durationSec * 1.1);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1150, now);

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(vol / Math.sqrt(notes.length), now + 0.06);
  env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

  filter.connect(env);
  env.connect(masterBus);
  env.connect(reverbSend);

  for (const name of notes) {
    const f = NOTE_FREQ[name];
    if (!f) continue;
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(f, now);
    osc.connect(filter);
    osc.start(now);
    osc.stop(now + dur + 0.03);
  }
}

/** Warm acoustic bass note */
export function playWarmBass(note: string, durationSec: number, vol = 0.11): void {
  const ctx = ensureAudioCtx();
  const freq = NOTE_FREQ[note];
  if (!ctx || !masterBus || !freq) return;

  const now = ctx.currentTime;
  const dur = Math.max(0.25, durationSec);

  const osc = ctx.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(vol, now + 0.015);
  env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

  osc.connect(env);
  env.connect(masterBus);

  osc.start(now);
  osc.stop(now + dur + 0.03);
}

/** Crisp Christmas Sleigh Bells jingle */
export function playSleighBell(vol = 0.035): void {
  const ctx = ensureAudioCtx();
  if (!ctx || !masterBus || !reverbSend || !noiseBuffer) return;

  const now = ctx.currentTime;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer;

  const hp = ctx.createBiquadFilter();
  hp.type = 'bandpass';
  hp.frequency.setValueAtTime(6800, now);
  hp.Q.setValueAtTime(2.5, now);

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(vol, now + 0.01);
  env.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

  src.connect(hp);
  hp.connect(env);
  env.connect(masterBus);
  env.connect(reverbSend);

  src.start(now);
  src.stop(now + 0.16);
}

export function playMcClick(): void {
  playTone(520, 0.05, 'square', 0.035);
}

export function playXpChime(): void {
  playTone(784, 0.1, 'triangle', 0.08, 0);
  playTone(1046.5, 0.18, 'triangle', 0.08, 0.09);
}

export const NOTE_FREQ: Record<string, number> = {
  C2: 65.41,
  D2: 73.42,
  E2: 82.41,
  F2: 87.31,
  G2: 98.0,
  A2: 110.0,
  B2: 123.47,
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
  R: 0,
};
