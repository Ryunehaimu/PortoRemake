import React, { useState, useEffect } from 'react';
import { Bot, Volume2, VolumeX, Terminal, Sparkles, Rocket } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

export default function PodDialogHUD({ message, onTriggerPrompt, modelType = 'rocky_glb' }) {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const isRocky = modelType === 'rocky_glb';

  useEffect(() => {
    if (!message) return;
    
    // Only play pod chirp if Pod is active (avoid overlaying harsh square wave on Rocky's voice)
    if (!isRocky) {
      sounds.playPodChirp();
    }
    
    setIsTyping(true);
    setDisplayedText('');
    let index = 0;
    
    const interval = setInterval(() => {
      if (index < message.length) {
        setDisplayedText((prev) => prev + message.charAt(index));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, 18);

    return () => clearInterval(interval);
  }, [message, isRocky]);

  const handleToggleSound = () => {
    const muted = sounds.toggleMute();
    setIsMuted(muted);
    if (!muted) {
      if (isRocky) {
        sounds.playRockyVoice("Amaze! Sound active!");
      } else {
        sounds.playClick();
      }
    }
  };

  const podPrompts = [
    { label: "Analyze QA Stats", text: "Report: 100% test pass rate validated across 105 automated & manual test cases with Katalon Studio." },
    { label: "Scan Frontend Architecture", text: "Analysis: Next.js + TypeScript + Tailwind CSS production architecture deployed for Bank BRI enterprise portal." },
    { label: "Check Contact Link", text: "Proposal: Direct transmission channel available. WhatsApp and Email responding within 24 hours." },
  ];

  const rockyPrompts = [
    { label: "Fist Bump! Amaze!", text: "Amaze! Fist my bump! Question? Happy to engineer together!" },
    { label: "Do Science!", text: "Good, good, good! Human and Eridian work together! We do science!" },
    { label: "Check Xenonite Hull", text: "Xenonite structure solid! Telemetry verified! Pressure nominal!" },
    { label: "You Sleep, I Watch", text: "You sleep, I watch! Amaze! Systems safe!" },
  ];

  const quickPrompts = isRocky ? rockyPrompts : podPrompts;

  const handlePromptClick = (text) => {
    if (isRocky) {
      sounds.playRockyVoice(text);
    } else {
      sounds.playClick();
    }
    if (onTriggerPrompt) {
      onTriggerPrompt(text);
    }
  };

  return (
    <div className={`w-full bg-yorha-card/90 backdrop-blur-xl border ${isRocky ? 'border-yorha-gold/50' : 'border-yorha-border/80'} rounded-2xl p-4 sm:p-5 shadow-2xl relative overflow-hidden yorha-corner transition-all duration-300`}>
      {/* Decorative ambient glow */}
      <div className={`absolute top-0 right-0 w-32 h-32 ${isRocky ? 'bg-yorha-gold/10' : 'bg-yorha-accent/5'} rounded-full blur-2xl pointer-events-none`} />

      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-yorha-border/60 pb-3 mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-lg ${isRocky ? 'bg-amber-950/40 border border-yorha-gold/60 text-yorha-gold shadow-yorha' : 'bg-yorha-surface border border-yorha-border text-yorha-accent shadow-cyan-glow'} flex items-center justify-center`}>
            {isRocky ? <Rocket className="w-4.5 h-4.5 animate-pulse text-yorha-gold" /> : <Bot className="w-5 h-5 animate-pulse text-yorha-accent" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className={`font-mono text-xs font-bold ${isRocky ? 'text-yorha-gold' : 'text-yorha-accent'} tracking-widest uppercase`}>
                {isRocky ? 'Eridian Engineer Rocky 👽' : 'YoRHa Tactical Pod 042'}
              </span>
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                {isRocky ? 'TRANSLATING' : 'ONLINE'}
              </span>
            </div>
            <p className="text-[11px] font-mono text-gray-400">
              {isRocky ? 'Project Hail Mary • Acoustic Chord Speech' : 'System Telemetry & Report Terminal'}
            </p>
          </div>
        </div>

        {/* Audio Mute / Unmute Button */}
        <button
          onClick={handleToggleSound}
          title={isMuted ? "Unmute Sound Effects" : "Mute Sound Effects"}
          className={`p-2 rounded-xl border transition-all flex items-center gap-1.5 text-xs font-mono cursor-pointer ${
            isMuted
              ? 'bg-yorha-danger/10 border-yorha-danger/30 text-yorha-danger'
              : isRocky
              ? 'bg-amber-950/30 border-yorha-gold/40 text-yorha-gold hover:border-yorha-gold'
              : 'bg-yorha-surface border-yorha-border text-yorha-accent hover:border-yorha-accent'
          }`}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          <span className="hidden sm:inline">{isMuted ? 'SFX OFF' : 'SFX ON'}</span>
        </button>
      </div>

      {/* Main Dialogue Content */}
      <div className="min-h-[52px] flex items-start gap-2 bg-yorha-bg/60 p-3.5 rounded-xl border border-yorha-border/40 font-mono text-sm sm:text-base text-yorha-text leading-relaxed">
        <Terminal className={`w-4 h-4 ${isRocky ? 'text-yorha-gold' : 'text-yorha-accent'} shrink-0 mt-1`} />
        <p className="font-mono">
          <span className={`${isRocky ? 'text-yorha-gold' : 'text-yorha-accent'} font-bold`}>&gt; </span>
          {displayedText}
          {isTyping && (
            <span className={`inline-block w-2 h-4 ml-1 ${isRocky ? 'bg-yorha-gold' : 'bg-yorha-accent'} animate-pulse align-middle`} />
          )}
        </p>
      </div>

      {/* Quick Tactical / Companion Prompt Buttons */}
      <div className="mt-3 flex flex-wrap items-center gap-2 pt-2 border-t border-yorha-border/40">
        <span className="text-[10px] font-mono text-gray-500 uppercase flex items-center gap-1">
          <Sparkles className={`w-3 h-3 ${isRocky ? 'text-yorha-gold' : 'text-yorha-accent'}`} />
          {isRocky ? 'Alien Query:' : 'Quick Query:'}
        </span>
        {quickPrompts.map((qp, idx) => (
          <button
            key={idx}
            onClick={() => handlePromptClick(qp.text)}
            className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono transition-all duration-200 cursor-pointer ${
              isRocky
                ? 'bg-amber-950/20 hover:bg-amber-900/30 border-yorha-gold/30 hover:border-yorha-gold text-amber-200 hover:text-white'
                : 'bg-yorha-surface/60 hover:bg-yorha-surface border-yorha-border hover:border-yorha-accent/50 text-gray-300 hover:text-yorha-accent'
            }`}
          >
            {qp.label}
          </button>
        ))}
      </div>
    </div>
  );
}
