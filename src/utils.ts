/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

class AudioSynth {
  private ctx: AudioContext | null = null;

  private init() {
    if (!this.ctx) {
      const WinAudio = (window as any).AudioContext || (window as any).webkitAudioContext;
      if (WinAudio) {
        this.ctx = new WinAudio();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch((err) => console.log('Audio resume failed', err));
    }
  }

  private playTone(freq: number, type: OscillatorType, duration: number, volume = 0.15) {
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      
      gain.gain.setValueAtTime(0, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(volume, this.ctx.currentTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      console.warn("Audio Context error:", e);
    }
  }

  playCorrect() {
    this.playTone(523.25, 'sine', 0.1, 0.2); // C5
    setTimeout(() => this.playTone(659.25, 'sine', 0.1, 0.2), 100); // E5
    setTimeout(() => this.playTone(783.99, 'sine', 0.25, 0.2), 200); // G5
  }

  playWrong() {
    this.playTone(280, 'triangle', 0.25, 0.25);
    setTimeout(() => this.playTone(190, 'triangle', 0.35, 0.25), 120);
  }

  playTick() {
    this.playTone(1000, 'sine', 0.02, 0.04);
  }

  playPowerUp() {
    this.playTone(440, 'sine', 0.08, 0.15);
    setTimeout(() => this.playTone(554, 'sine', 0.08, 0.15), 60);
    setTimeout(() => this.playTone(659, 'sine', 0.08, 0.15), 120);
    setTimeout(() => this.playTone(880, 'sine', 0.2, 0.15), 180);
  }
}

export const soundEffects = new AudioSynth();

/**
 * Utility to format chemical subscripts and superscripts in standard text
 * dynamically for elegant rendering without loaded math libraries.
 * Example of conversions:
 * - 10^-27 -> 10⁻²⁷
 * - e^- -> e⁻
 * - p^+ -> p⁺
 * - n^0 -> n⁰
 * - H_2 -> H₂
 * - 10^5 -> 10⁵
 */
export function formatChemicalText(text: string): string {
  // Map standard subscripts and superscripts for high-fidelity chemistry formulas
  const superMap: { [key: string]: string } = {
    '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
    '+': '⁺', '-': '⁻', 'n': 'ⁿ', 'x': 'ˣ'
  };
  const subMap: { [key: string]: string } = {
    '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
    '+': '₊', '-': '₋'
  };

  let formatted = text;

  // Replace LaTeX-style math tokens back/forth
  formatted = formatted.replace(/\\\(|\\\)/g, ""); // strip math delimiters if any
  formatted = formatted.replace(/\\cdot/g, "×");
  formatted = formatted.replace(/\s?\cdot\s?/g, " × ");

  // Handle scientific notations and superscripts like x^-27 or x^2
  formatted = formatted.replace(/\^([0-9+-]+)/g, (_, p1) => {
    return p1.split('').map((char: string) => superMap[char] || char).join('');
  });

  // Handle subscripts like H_2O
  formatted = formatted.replace(/_([0-9+-]+)/g, (_, p1) => {
    return p1.split('').map((char: string) => subMap[char] || char).join('');
  });

  return formatted;
}
