import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MessageCircle, Zap } from 'lucide-react';

export const LivelyCyberCompanion = () => {
  const [messageIndex, setMessageIndex] = useState(0);
  const [isWinking, setIsWinking] = useState(false);
  const [showBubble, setShowBubble] = useState(true);

  const companionMessages = [
    { text: "⚡ React 18 & Redux Toolkit Specialist!", tag: "Frontend" },
    { text: "🚀 1.6+ YOE in production ERP & fintech systems!", tag: "Experience" },
    { text: "🗄️ Relational MySQL & Flask REST APIs ready!", tag: "Full-Stack" },
    { text: "🎯 Zero warnings & 100% responsive design!", tag: "Code Quality" },
    { text: "💼 Actively interviewing for React & Dev roles!", tag: "Hire Preethi" },
  ];

  // Auto-cycle tips every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % companionMessages.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [companionMessages.length]);

  // Occasional eye blink/wink animation
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsWinking(true);
      setTimeout(() => setIsWinking(false), 300);
    }, 3800);
    return () => clearInterval(blinkInterval);
  }, []);

  const handleCompanionClick = () => {
    setMessageIndex((prev) => (prev + 1) % companionMessages.length);
    setShowBubble(true);
  };

  return (
    <div className="relative inline-flex flex-col items-center select-none z-20">
      
      {/* Interactive Speech / Tip Bubble */}
      <AnimatePresence mode="wait">
        {showBubble && (
          <motion.div
            key={messageIndex}
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            onClick={handleCompanionClick}
            className="mb-2 cursor-pointer max-w-[220px] bg-obsidian-900/95 border border-aurora-violet/50 backdrop-blur-md px-3 py-1.5 rounded-2xl shadow-xl shadow-aurora-violet/20 relative group"
          >
            {/* Tag indicator */}
            <div className="flex items-center justify-between gap-2 mb-0.5">
              <span className="text-[9px] font-mono uppercase tracking-wider text-aurora-mint font-bold flex items-center gap-1">
                <Zap className="w-2.5 h-2.5 text-aurora-mint" />
                {companionMessages[messageIndex].tag}
              </span>
              <span className="text-[8px] text-slate-500 font-mono">click me</span>
            </div>

            <p className="text-[11px] font-medium text-white leading-tight">
              {companionMessages[messageIndex].text}
            </p>

            {/* Bubble Tail */}
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-obsidian-900 border-b border-r border-aurora-violet/50 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lively Floating Cyber Drone Body */}
      <motion.div
        animate={{
          y: [-4, 6, -4],
          rotate: [-2, 2, -2],
        }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        onClick={handleCompanionClick}
        className="relative cursor-pointer group"
        title="I'm Preethi's AI Dev Companion! Click me for highlights."
      >
        {/* Glow Halo */}
        <div className="absolute inset-0 bg-gradient-to-r from-aurora-violet/30 to-aurora-mint/30 rounded-full blur-xl group-hover:blur-2xl transition-all" />

        {/* Cyber Wings / Energy Flutter Thrusters */}
        <div className="absolute -left-3 top-2 w-4 h-6 border-l-2 border-t-2 border-aurora-mint/80 rounded-tl-full -rotate-12 animate-pulse" />
        <div className="absolute -right-3 top-2 w-4 h-6 border-r-2 border-t-2 border-aurora-orchid/80 rounded-tr-full rotate-12 animate-pulse" />

        {/* Drone Shell (Spherical Robot) */}
        <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-obsidian-800 via-obsidian-900 to-obsidian-950 border-2 border-aurora-violet/60 p-1 shadow-lg shadow-aurora-violet/30 flex items-center justify-center group-hover:scale-105 transition-transform">
          
          {/* Top Antenna with Pulsing Energy Orb */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex flex-col items-center">
            <span className="w-2 h-2 rounded-full bg-aurora-mint animate-ping absolute" />
            <span className="w-2 h-2 rounded-full bg-aurora-mint shadow-md shadow-aurora-mint" />
            <span className="w-0.5 h-1.5 bg-slate-600" />
          </div>

          {/* Digital Screen Visor */}
          <div className="w-full h-full bg-[#050609] rounded-xl flex items-center justify-center border border-obsidian-700/80 px-2 relative overflow-hidden">
            
            {/* Screen Scanlines */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-aurora-mint/5 to-transparent opacity-40 pointer-events-none" />

            {/* Expressive Digital Eyes */}
            <div className="flex items-center gap-2 relative z-10">
              {isWinking ? (
                <>
                  <span className="text-aurora-mint font-extrabold text-xs">^</span>
                  <span className="text-aurora-orchid font-extrabold text-xs">~</span>
                </>
              ) : (
                <>
                  <div className="w-2 h-2.5 rounded-full bg-aurora-mint shadow-sm shadow-aurora-mint animate-pulse" />
                  <div className="w-2 h-2.5 rounded-full bg-aurora-orchid shadow-sm shadow-aurora-orchid animate-pulse" />
                </>
              )}
            </div>

            {/* Cute mini smile */}
            <div className="absolute bottom-1.5 w-2 h-0.5 bg-aurora-mint/60 rounded-full" />
          </div>

          {/* Bottom Thruster Glow */}
          <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-4 h-1.5 bg-aurora-mint/80 rounded-full blur-[2px] animate-pulse" />
        </div>
      </motion.div>

      {/* Subtle Caption */}
      <span className="text-[9px] font-mono text-slate-400 mt-1 flex items-center gap-1">
        <Sparkles className="w-2.5 h-2.5 text-aurora-mint" />
        <span>Preethi's Dev Bot</span>
      </span>
    </div>
  );
};
