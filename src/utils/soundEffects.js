// Procedural Web Audio API sound effect synthesizer
// Recreates authentic NieR: Automata Pod sounds and Project Hail Mary Rocky musical alien chords & speech

class SoundManager {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.cachedVoices = [];
    this.initVoices();
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  initVoices() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const updateVoices = () => {
        this.cachedVoices = window.speechSynthesis.getVoices();
      };
      updateVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = updateVoices;
      }
    }
  }

  getBestVoice() {
    if (!this.cachedVoices || this.cachedVoices.length === 0) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        this.cachedVoices = window.speechSynthesis.getVoices();
      }
    }
    const voices = this.cachedVoices || [];
    // Prioritize natural / high-quality English voices
    return (
      voices.find(v => v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Samantha') || v.name.includes('Daniel') || v.name.includes('Karen') || v.name.includes('Arthur') || v.name.includes('Serena'))) ||
      voices.find(v => v.lang === 'en-US' || v.lang === 'en-GB' || v.lang.startsWith('en-')) ||
      voices.find(v => v.lang.startsWith('en')) ||
      voices[0] ||
      null
    );
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    return this.muted;
  }

  isMuted() {
    return this.muted;
  }

  // Futuristic UI button hover sound
  playHover() {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now); // A5
      osc.frequency.exponentialRampToValueAtTime(1200, now + 0.04);
      
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.035, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(now);
      osc.stop(now + 0.04);
    } catch {
      // ignore
    }
  }

  // Authentic NieR UI confirmation click
  playClick() {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1400, now);
      osc.frequency.exponentialRampToValueAtTime(700, now + 0.06);
      
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.07, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(now);
      osc.stop(now + 0.06);
    } catch {
      // ignore
    }
  }

  // Pod 042 robotic voice line chirp / status beep
  playPodChirp() {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(3200, now);
      
      osc1.type = 'sine';
      osc2.type = 'square';
      
      osc1.frequency.setValueAtTime(1760, now);
      osc1.frequency.setValueAtTime(2200, now + 0.05);
      osc1.frequency.setValueAtTime(1320, now + 0.1);
      
      osc2.frequency.setValueAtTime(880, now);
      osc2.frequency.setValueAtTime(1100, now + 0.05);
      osc2.frequency.setValueAtTime(660, now + 0.1);
      
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
      
      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.18);
      osc2.stop(now + 0.18);
    } catch {
      // ignore
    }
  }

  // Laser beam firing sound effect
  playLaser() {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(1600, now);
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.22);
      
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.1, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(now);
      osc.stop(now + 0.22);
    } catch {
      // ignore
    }
  }

  // Scan mode activation / radar sweep
  playScan() {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.linearRampToValueAtTime(1800, now + 0.25);
      
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.07, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(now);
      osc.stop(now + 0.28);
    } catch {
      // ignore
    }
  }

  /**
   * Rocky (Project Hail Mary - Eridian Alien Pipe Organ / Flute Chords & Voice Synthesizer)
   * Recreates the authentic harmonic pipe-organ musical alien chords from the Project Hail Mary audiobook,
   * synthesized with zero transient clicks, warm resonant filtering, subtle alien acoustic space, and synchronized speech.
   */
  playRockyVoice(phraseText = "Amaze! Fist my bump! Question?") {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;

      // 1. Shared Warm Resonant Filter & Space Cabin Ambience Delay
      const masterFilter = this.ctx.createBiquadFilter();
      masterFilter.type = 'lowpass';
      masterFilter.frequency.setValueAtTime(2400, now);
      masterFilter.Q.setValueAtTime(1.8, now);

      const delay = this.ctx.createDelay();
      delay.delayTime.setValueAtTime(0.065, now);
      const delayFeedback = this.ctx.createGain();
      delayFeedback.gain.setValueAtTime(0.22, now);
      const delayWet = this.ctx.createGain();
      delayWet.gain.setValueAtTime(0.18, now);

      masterFilter.connect(this.ctx.destination);
      masterFilter.connect(delay);
      delay.connect(delayFeedback);
      delayFeedback.connect(delay);
      delay.connect(delayWet);
      delayWet.connect(this.ctx.destination);

      // 2. Map Phrase to Custom Melodic Eridian Chord Progressions
      // Each chord has [frequencies], duration, startDelay, and optional pitch glide
      const textLower = phraseText.toLowerCase();
      let chordSequence = [];

      if (textLower.includes('amaze') && textLower.includes('question')) {
        // "Amaze! Fist my bump! Question?" -> Triple melodic chord phrase with upward glide on question
        chordSequence = [
          { freqs: [523.25, 659.25, 783.99, 1046.50], time: 0, dur: 0.22, glide: false }, // C5, E5, G5, C6 (Amaze!)
          { freqs: [587.33, 698.46, 880.00, 1046.50], time: 0.24, dur: 0.22, glide: false }, // D5, F5, A5, C6 (Fist bump!)
          { freqs: [659.25, 783.99, 987.77, 1318.51], time: 0.48, dur: 0.32, glide: true }, // E5, G5, B5, E6 (Question? with pitch glide)
        ];
      } else if (textLower.includes('good, good') || textLower.includes('good good')) {
        // "Good, good, good!" -> 3 upbeat rhythmic staccato chords then harmonic resolve
        chordSequence = [
          { freqs: [440.00, 554.37, 659.25], time: 0, dur: 0.12, glide: false },
          { freqs: [493.88, 622.25, 739.99], time: 0.14, dur: 0.12, glide: false },
          { freqs: [523.25, 659.25, 783.99], time: 0.28, dur: 0.14, glide: false },
          { freqs: [587.33, 739.99, 880.00, 1174.66], time: 0.45, dur: 0.28, glide: false },
        ];
      } else if (textLower.includes('xenonite') || textLower.includes('telemetry') || textLower.includes('science')) {
        // Crystalline / Science chord sequence
        chordSequence = [
          { freqs: [587.33, 739.99, 880.00], time: 0, dur: 0.18, glide: false },
          { freqs: [659.25, 830.61, 987.77], time: 0.20, dur: 0.18, glide: false },
          { freqs: [783.99, 987.77, 1174.66, 1567.98], time: 0.40, dur: 0.28, glide: false },
        ];
      } else if (textLower.includes('you sleep') || textLower.includes('watch') || textLower.includes('save')) {
        // Gentle, soothing harmonic drone chords
        chordSequence = [
          { freqs: [392.00, 493.88, 587.33], time: 0, dur: 0.26, glide: false },
          { freqs: [440.00, 523.25, 659.25], time: 0.28, dur: 0.26, glide: false },
          { freqs: [523.25, 659.25, 783.99, 1046.50], time: 0.56, dur: 0.35, glide: false },
        ];
      } else if (textLower.includes('49 hands') || textLower.includes('funny') || textLower.includes('monster') || textLower.includes('blob')) {
        // Bouncy alien playful cadence
        chordSequence = [
          { freqs: [440.00, 523.25, 659.25], time: 0, dur: 0.14, glide: false },
          { freqs: [523.25, 659.25, 783.99], time: 0.16, dur: 0.14, glide: false },
          { freqs: [659.25, 783.99, 987.77], time: 0.32, dur: 0.16, glide: false },
          { freqs: [783.99, 1046.50, 1318.51], time: 0.50, dur: 0.28, glide: false },
        ];
      } else {
        // Default harmonious pentatonic chords tailored to text length
        const baseChords = [
          [523.25, 659.25, 783.99], // C5, E5, G5
          [587.33, 739.99, 880.00], // D5, F#5, A5
          [659.25, 830.61, 987.77], // E5, G#5, B5
          [783.99, 1046.50, 1318.51] // G5, C6, E6
        ];
        const isQuestion = phraseText.includes('?');
        chordSequence = [
          { freqs: baseChords[0], time: 0, dur: 0.18, glide: false },
          { freqs: baseChords[1], time: 0.20, dur: 0.18, glide: false },
          { freqs: baseChords[3], time: 0.40, dur: 0.30, glide: isQuestion },
        ];
      }

      // 3. Synthesize Eridian Multi-Harmonic Chords with Smooth ADSR Envelopes
      chordSequence.forEach(({ freqs, time, dur, glide }) => {
        const stepTime = now + time;
        const endTime = stepTime + dur;

        // Shared chord LFO vibrato (5.2Hz)
        const lfo = this.ctx.createOscillator();
        const lfoGain = this.ctx.createGain();
        lfo.frequency.setValueAtTime(5.2, stepTime);
        lfoGain.gain.setValueAtTime(2.5, stepTime);
        lfo.connect(lfoGain);
        lfo.start(stepTime);
        lfo.stop(endTime + 0.05);

        freqs.forEach((freq, idx) => {
          // Fundamental Sine (warm flute/pipe base)
          const oscSine = this.ctx.createOscillator();
          oscSine.type = 'sine';
          oscSine.frequency.setValueAtTime(freq, stepTime);
          lfoGain.connect(oscSine.frequency);

          // Harmonic Triangle with slight warm detune (+3 cents) for acoustic body
          const oscTri = this.ctx.createOscillator();
          oscTri.type = 'triangle';
          oscTri.frequency.setValueAtTime(freq * 1.0018, stepTime);
          lfoGain.connect(oscTri.frequency);

          if (glide) {
            oscSine.frequency.exponentialRampToValueAtTime(freq * 1.12, endTime);
            oscTri.frequency.exponentialRampToValueAtTime(freq * 1.12 * 1.0018, endTime);
          }

          // Anti-Click ADSR Gain Envelope
          const gainNode = this.ctx.createGain();
          const targetAmp = 0.028 / Math.sqrt(freqs.length); // Balanced volume per voice
          
          gainNode.gain.setValueAtTime(0.0001, stepTime);
          gainNode.gain.linearRampToValueAtTime(targetAmp, stepTime + 0.020); // 20ms attack
          gainNode.gain.exponentialRampToValueAtTime(targetAmp * 0.72, stepTime + 0.080); // Decay to sustain
          gainNode.gain.exponentialRampToValueAtTime(0.0001, endTime); // Smooth release

          oscSine.connect(gainNode);
          oscTri.connect(gainNode);
          gainNode.connect(masterFilter);

          oscSine.start(stepTime);
          oscTri.start(stepTime);
          oscSine.stop(endTime);
          oscTri.stop(endTime);
        });
      });

      // 4. Synchronized Natural Speech Synthesis (Ray Porter's Rocky Cadence)
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        
        // Clean speech text while preserving commas and exclamation pauses
        const cleanText = phraseText.replace(/[^\w\s!?,.'-]/g, '').trim();
        if (cleanText) {
          const utter = new SpeechSynthesisUtterance(cleanText);
          const bestVoice = this.getBestVoice();
          if (bestVoice) {
            utter.voice = bestVoice;
            utter.lang = bestVoice.lang || 'en-US';
          }
          
          // Tuned for warm, friendly, melodic Rocky persona
          utter.rate = 1.04;
          utter.pitch = 1.20; // Charming, higher-pitched alien cadence (natural, not distorted)
          utter.volume = 0.75; // Perfectly sits in the mix alongside the synth chords

          // Speak after a micro delay (30ms) to let the opening chord resonate naturally
          setTimeout(() => {
            if (!this.muted && 'speechSynthesis' in window) {
              window.speechSynthesis.speak(utter);
            }
          }, 35);
        }
      }
    } catch {
      // ignore
    }
  }
}

export const sounds = new SoundManager();
