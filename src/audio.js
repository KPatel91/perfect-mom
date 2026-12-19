// Crisp, playful Web Audio API sound effects (zero external assets, iOS Safari friendly)

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensure() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggleMute() {
    this.muted = !this.muted;
    if (!this.muted) this.pop();
    return this.muted;
  }

  tone(freq, dur, type = 'triangle', vol = 0.14, delay = 0, slideTo = null) {
    const ctx = this.ensure();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    }
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  pop() {
    this.tone(520, 0.08, 'sine', 0.12, 0, 760);
  }

  momPointsUp() {
    this.tone(523.25, 0.11, 'triangle', 0.14, 0);
    this.tone(659.25, 0.11, 'triangle', 0.14, 0.07);
    this.tone(783.99, 0.18, 'triangle', 0.15, 0.14);
  }

  momPointsDown() {
    // Classic playful "uh-oh" descending cartoon slide
    this.tone(392, 0.14, 'sawtooth', 0.08, 0, 310);
    this.tone(293.66, 0.22, 'sawtooth', 0.08, 0.13, 210);
  }

  sugarRush() {
    const notes = [523, 622, 740, 880, 1046];
    notes.forEach((n, i) => this.tone(n, 0.09, 'square', 0.06, i * 0.045));
  }

  boing() {
    this.tone(240, 0.18, 'sine', 0.15, 0, 620);
  }

  zipPack() {
    this.tone(420, 0.09, 'triangle', 0.12, 0, 860);
    this.tone(860, 0.09, 'sine', 0.1, 0.06, 1080);
  }

  honk() {
    this.tone(330, 0.16, 'sawtooth', 0.08, 0);
    this.tone(415, 0.16, 'sawtooth', 0.08, 0);
  }

  coffeeSip() {
    this.tone(350, 0.12, 'sine', 0.11, 0, 520);
    this.tone(587, 0.16, 'sine', 0.11, 0.1, 698);
  }

  whatsappPing() {
    this.tone(880, 0.08, 'sine', 0.12, 0);
    this.tone(1174.66, 0.14, 'sine', 0.12, 0.08);
  }

  shutter() {
    const ctx = this.ensure();
    if (!ctx) return;
    // Short filtered noise burst + mechanical click
    const bufferSize = Math.floor(ctx.sampleRate * 0.06);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.28));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.22, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
    noise.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
    this.tone(920, 0.05, 'triangle', 0.1, 0.02, 420);
  }

  fanfare() {
    const chord = [523.25, 659.25, 783.99, 1046.5];
    chord.forEach((f, idx) => this.tone(f, 0.24, 'triangle', 0.13, idx * 0.09));
  }
}

export const sfx = new SoundEngine();
