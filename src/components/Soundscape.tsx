"use client";

import React, { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX, Music } from "lucide-react";

export default function Soundscape() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const bellTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Play a resonant temple bell
  const playTempleBell = (ctx: AudioContext, dest: AudioNode) => {
    if (ctx.state !== "running") return;
    const now = ctx.currentTime;
    
    // Bell frequencies (fundamental and partials)
    const baseFreq = 528; // Solfeggio sacred frequency / Temple bell root
    const partials = [1, 1.5, 2, 2.75, 3.5, 4.2];
    
    partials.forEach((mult, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = i === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(baseFreq * mult + (Math.random() * 3 - 1.5), now);
      
      // Bell decay envelope
      const maxGain = (0.15 / (i + 1)) * 0.8;
      const decayTime = 4 + i * 1.5;
      
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(maxGain, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + decayTime);
      
      osc.connect(gain);
      gain.connect(dest);
      
      osc.start(now);
      osc.stop(now + decayTime + 0.5);
    });
  };

  // Play a soft flute / veena harmonic phrase
  const playFluteNote = (ctx: AudioContext, dest: AudioNode, freq: number, duration: number) => {
    if (ctx.state !== "running") return;
    const now = ctx.currentTime;
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    
    // Add subtle vibrato (veena / flute ornament)
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(5, now); // 5Hz vibrato
    lfoGain.gain.setValueAtTime(2.5, now);
    lfo.connect(osc.frequency);
    lfo.start(now);
    lfo.stop(now + duration);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1200, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.06, now + duration * 0.3);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(dest);

    osc.start(now);
    osc.stop(now + duration + 0.1);
  };

  const startDivineMusic = () => {
    if (!audioCtxRef.current) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioCtxRef.current = new AudioContextClass();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") {
      ctx.resume();
    }

    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, now);
    masterGain.gain.linearRampToValueAtTime(0.35, now + 2.5); // Crossfade 2.5s
    masterGain.connect(ctx.destination);
    masterGainRef.current = masterGain;

    // Create soothing Tanpura / Drone (Sa - Pa harmonic chords in sacred pitch)
    const droneFreqs = [146.83, 220.00, 293.66, 440.00];
    const oscList: OscillatorNode[] = [];

    droneFreqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = idx % 2 === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(800, now);

      // Slow breathing swell
      gain.gain.setValueAtTime(0.02, now);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);

      osc.start(now);
      oscList.push(osc);
    });

    oscillatorsRef.current = oscList;

    // Play initial bell
    playTempleBell(ctx, masterGain);

    // Schedule random temple bells
    const scheduleNextBell = () => {
      const delay = Math.random() * 8000 + 6000;
      bellTimeoutRef.current = setTimeout(() => {
        if (audioCtxRef.current && masterGainRef.current) {
          playTempleBell(audioCtxRef.current, masterGainRef.current);
        }
        scheduleNextBell();
      }, delay);
    };
    scheduleNextBell();

    // Schedule soothing flute / veena melody notes (Pentatonic / Raag Yaman intervals)
    const melodyScale = [293.66, 329.63, 369.99, 440.00, 493.88, 587.33];
    intervalRef.current = setInterval(() => {
      if (audioCtxRef.current && masterGainRef.current && Math.random() > 0.3) {
        const randomNote = melodyScale[Math.floor(Math.random() * melodyScale.length)];
        const duration = Math.random() * 3 + 3;
        playFluteNote(audioCtxRef.current, masterGainRef.current, randomNote, duration);
      }
    }, 4000);
  };

  const stopDivineMusic = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (bellTimeoutRef.current) clearTimeout(bellTimeoutRef.current);

    if (audioCtxRef.current && masterGainRef.current) {
      const now = audioCtxRef.current.currentTime;
      masterGainRef.current.gain.setValueAtTime(masterGainRef.current.gain.value, now);
      masterGainRef.current.gain.linearRampToValueAtTime(0.0001, now + 1.5);

      setTimeout(() => {
        oscillatorsRef.current.forEach((osc) => {
          try { osc.stop(); osc.disconnect(); } catch {}
        });
        oscillatorsRef.current = [];
        if (audioCtxRef.current) {
          audioCtxRef.current.suspend();
        }
      }, 1600);
    }
  };

  const toggleMusic = () => {
    if (!isPlaying) {
      setIsPlaying(true);
      startDivineMusic();
    } else {
      setIsPlaying(false);
      stopDivineMusic();
    }
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (bellTimeoutRef.current) clearTimeout(bellTimeoutRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <div className="fixed top-4 right-4 sm:top-auto sm:bottom-6 sm:right-6 z-50 flex items-center gap-2">
      {isPlaying && (
        <div className="hidden md:flex items-center gap-2 bg-[#FDFBF7]/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-[#D4AF37]/40 shadow-lg animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-ping" />
          <span className="text-xs font-serif text-[#997A15] tracking-widest uppercase">
            Divine Ambience
          </span>
        </div>
      )}
      <button
        onClick={toggleMusic}
        aria-label={isPlaying ? "Mute Background Music" : "Play Background Music"}
        className={`group relative p-3 sm:p-4 rounded-full transition-all duration-500 shadow-2xl flex items-center justify-center ${
          isPlaying
            ? "bg-gradient-to-tr from-[#BF953F] via-[#D4AF37] to-[#FCF6BA] text-white shadow-[#D4AF37]/50 scale-105"
            : "bg-[#FDFBF7]/90 backdrop-blur-md text-[#B38B38] border border-[#D4AF37]/50 hover:border-[#D4AF37] hover:scale-110"
        }`}
      >
        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#BF953F] to-[#FCF6BA] opacity-0 group-hover:opacity-40 blur transition duration-500" />
        {isPlaying ? (
          <Volume2 className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse relative z-10" />
        ) : (
          <div className="relative z-10 flex items-center justify-center">
            <VolumeX className="w-5 h-5 sm:w-6 sm:h-6 text-[#997A15]" />
            <Music className="w-3 h-3 absolute -top-1 -right-1 text-[#D4AF37] animate-bounce" />
          </div>
        )}
      </button>
    </div>
  );
}
