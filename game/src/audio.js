// Blend & Brew — sound.
//
// Tiny WebAudio synth bleeps only: no audio files, no network, nothing
// to download. The context is created lazily on the first sound so the
// page never asks for audio before the player does anything.
let context = null;

function audioContext() {
  if (context) return context;
  try {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    context = new Ctor();
  } catch {
    context = null;
  }
  return context;
}

function tone(freq, startAt, length, kind) {
  const ctx = audioContext();
  if (!ctx) return;
  try {
    if (ctx.state === 'suspended') void ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = kind || 'sine';
    osc.frequency.value = freq;
    const t0 = ctx.currentTime + startAt;
    // Keep the volume low: a kitchen bleep, not a fire alarm.
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(0.08, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + length + 0.05);
  } catch {
    // Sound is garnish: a failure here must never break the game.
  }
}

// kind: 'type' (one soft tick) | 'click' | 'good' (rising two-note)
// | 'bad' (low buzz) | 'burn' (falling) | 'win' (little arpeggio).
export function beep(kind) {
  switch (kind) {
    case 'type':
      tone(660, 0, 0.06, 'sine');
      break;
    case 'click':
      tone(440, 0, 0.05, 'triangle');
      break;
    case 'good':
      tone(523, 0, 0.1, 'sine');
      tone(784, 0.09, 0.14, 'sine');
      break;
    case 'bad':
      tone(180, 0, 0.18, 'sawtooth');
      break;
    case 'burn':
      tone(320, 0, 0.12, 'sawtooth');
      tone(160, 0.11, 0.2, 'sawtooth');
      break;
    case 'win':
      tone(523, 0, 0.1, 'sine');
      tone(659, 0.09, 0.1, 'sine');
      tone(784, 0.18, 0.1, 'sine');
      tone(1047, 0.27, 0.18, 'sine');
      break;
    default:
      break;
  }
}
