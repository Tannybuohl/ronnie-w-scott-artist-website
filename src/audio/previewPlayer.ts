import type { Track } from '../data/artistData';

/**
 * Acoustic Americana Web Audio preview synthesizer.
 * Plays warm fingerpicked guitar-like chord arpeggios tailored to each track's BPM and key.
 */
class AcousticPreviewEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private schedulerTimer: number | null = null;
  private progressTimer: number | null = null;
  private currentTrack: Track | null = null;
  private stepIndex = 0;
  private startTime = 0;
  private pausedOffset = 0;
  private muted = false;
  private onProgress: ((elapsed: number, duration: number) => void) | null = null;
  private onEnded: (() => void) | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.24;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private pluckString(freq: number, time: number, duration = 0.75, gainAmount = 0.18): void {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(freq * 2, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, time);
    filter.frequency.exponentialRampToValueAtTime(420, time + duration);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(gainAmount, time + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.value = 0.22;

    osc.connect(filter);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(time);
    harmonic.start(time);
    osc.stop(time + duration + 0.05);
    harmonic.stop(time + duration + 0.05);
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.24, this.ctx.currentTime, 0.03);
    }
  }

  public start(
    track: Track,
    onProgress: (elapsed: number, duration: number) => void,
    onEnded: () => void,
  ): void {
    this.stopTimers();
    this.currentTrack = track;
    this.onProgress = onProgress;
    this.onEnded = onEnded;
    this.stepIndex = 0;
    this.pausedOffset = 0;

    const ctx = this.ensureContext();
    this.startTime = performance.now();

    const stepMs = (60 / track.bpm / 2) * 1000;

    const triggerStep = () => {
      if (!this.currentTrack || !ctx) return;
      const chordIndex = Math.floor(this.stepIndex / 4) % this.currentTrack.chords.length;
      const chord = this.currentTrack.chords[chordIndex];
      const pattern = [0, 2, 1, 3];
      const noteFreq = chord[pattern[this.stepIndex % 4] % chord.length];
      const now = ctx.currentTime;

      // Bass root on downbeat of each chord bar
      if (this.stepIndex % 4 === 0) {
        this.pluckString(chord[0] * 0.5, now, 1.1, 0.22);
      }
      this.pluckString(noteFreq, now, 0.65, 0.16);
      this.stepIndex += 1;
    };

    if (ctx) {
      triggerStep();
      this.schedulerTimer = window.setInterval(triggerStep, stepMs);
    }

    this.progressTimer = window.setInterval(() => {
      if (!this.currentTrack) return;
      const elapsed = Math.min(
        this.currentTrack.durationSeconds,
        (performance.now() - this.startTime + this.pausedOffset) / 1000,
      );
      this.onProgress?.(elapsed, this.currentTrack.durationSeconds);
      if (elapsed >= this.currentTrack.durationSeconds) {
        this.stop();
        this.onEnded?.();
      }
    }, 100);
  }

  private stopTimers(): void {
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    if (this.progressTimer !== null) {
      window.clearInterval(this.progressTimer);
      this.progressTimer = null;
    }
  }

  public stop(): void {
    this.stopTimers();
    this.currentTrack = null;
    this.pausedOffset = 0;
  }
}

export const previewEngine = new AcousticPreviewEngine();
