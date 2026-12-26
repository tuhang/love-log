/**
 * Gentle Web Audio ambient chord synthesizer fallback so the music toggle
 * produces a warm lo-fi electric piano progression even without an external MP3.
 */
class AmbientSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private audioEl: HTMLAudioElement | null = null;
  private playing = false;
  private step = 0;

  // Warm dreamy maj7 progression (Fmaj7 -> Em7 -> Dm9 -> Cmaj7)
  private readonly chords: number[][] = [
    [174.61, 220.0, 261.63, 329.63, 440.0],
    [164.81, 196.0, 246.94, 293.66, 392.0],
    [146.83, 220.0, 261.63, 329.63, 349.23],
    [130.81, 196.0, 246.94, 293.66, 329.63],
  ];

  async toggle(audioUrl?: string): Promise<boolean> {
    if (this.playing) {
      this.stop();
      return false;
    }

    if (audioUrl && audioUrl.trim().length > 0) {
      try {
        if (!this.audioEl || this.audioEl.src !== audioUrl) {
          this.audioEl?.pause();
          this.audioEl = new Audio(audioUrl);
          this.audioEl.loop = true;
          this.audioEl.volume = 0.45;
        }
        await this.audioEl.play();
        this.playing = true;
        return true;
      } catch {
        // Fallback to built-in ambient synth if audio URL fails
      }
    }

    this.startSynth();
    this.playing = true;
    return true;
  }

  private startSynth(): void {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.08;
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }

    this.playNextChord();
    this.timerId = window.setInterval(() => {
      this.playNextChord();
    }, 3400);
  }

  private playNextChord(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const chord = this.chords[this.step % this.chords.length];
    this.step += 1;

    chord.forEach((freq, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = idx === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(980, now);

      const startAt = now + idx * 0.08;
      noteGain.gain.setValueAtTime(0.0001, startAt);
      noteGain.gain.exponentialRampToValueAtTime(0.22 / chord.length, startAt + 0.25);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, startAt + 3.2);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc.start(startAt);
      osc.stop(startAt + 3.3);
    });
  }

  stop(): void {
    this.playing = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.audioEl) {
      this.audioEl.pause();
    }
    if (this.ctx && this.ctx.state === "running") {
      void this.ctx.suspend();
    }
  }
}

export const ambientAudio = new AmbientSoundEngine();
