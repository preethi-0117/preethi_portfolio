import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles, MapPin, Linkedin, Github, Mail, ChevronRight, Terminal, FileText } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { HeroAnimatedGraphic } from './HeroAnimatedGraphic';

export const Hero = ({ selectedRole, setSelectedRole, onOpenResume }) => {
  const { personal, rolesTargeted } = portfolioData;
  const [subtitleIndex, setSubtitleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSubtitleIndex((prev) => (prev + 1) % personal.subtitles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [personal.subtitles.length]);

  const currentRoleObj = rolesTargeted.find(r => r.id === selectedRole) || rolesTargeted[0];

  return (
    <section id="overview" className="relative pt-28 pb-14 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 overflow-hidden">
      {/* Ambient Radial Background Glow */}
      <div className="absolute top-1/4 left-1/4 w-[450px] h-[350px] bg-primary-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[350px] bg-accent-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Responsive Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-center">
          
          {/* Left Column: Greeting, Role Switcher, CTAs (6 to 7 cols) */}
          <div className="lg:col-span-7 xl:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            
            {/* Top Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-dark-850 border border-slate-700/80 shadow-md shadow-black/40"
            >
              <span className="flex h-2 w-2 relative shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-medium text-slate-300">
                {personal.statusText}
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-3 w-full"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Hi, I'm <span className="gradient-accent">{personal.name}</span>{' '}
                <motion.span
                  animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                  className="inline-block origin-[70%_70%] cursor-default"
                >
                  👋
                </motion.span>
              </h1>

              {/* Dynamic Animated Subtitle */}
              <div className="h-9 sm:h-10 flex items-center justify-center lg:justify-start overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={subtitleIndex}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.35, ease: 'easeInOut' }}
                    className="text-lg sm:text-2xl font-semibold text-primary-400 font-mono flex items-center gap-1.5"
                  >
                    <span className="text-slate-500">&gt;</span>
                    <span>{personal.subtitles[subtitleIndex]}</span>
                  </motion.p>
                </AnimatePresence>
              </div>

              <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed pt-1">
                {personal.summary}
              </p>
            </motion.div>

            {/* Target Role Switcher Box (Fully Responsive, Never Squashed) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-full max-w-xl bg-dark-900/95 p-3 sm:p-3.5 rounded-2xl border border-slate-800 shadow-xl text-left"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-primary-400" />
                <span>Select Target Role Track:</span>
              </div>

              {/* Role Buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {rolesTargeted.map((role) => {
                  const isActive = selectedRole === role.id;
                  return (
                    <button
                      key={role.id}
                      onClick={() => setSelectedRole(role.id)}
                      className={`px-2.5 py-2 rounded-xl text-xs font-semibold transition-all touch-target flex items-center justify-center text-center ${
                        isActive
                          ? 'text-white bg-gradient-to-r from-primary-500 to-accent-600 shadow-md shadow-primary-500/25 font-bold'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-dark-800'
                      }`}
                    >
                      {role.name}
                    </button>
                  );
                })}
              </div>

              {/* Spotlight Info Box - Structured to prevent text squeezing or tag overflowing */}
              <motion.div
                key={selectedRole}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="mt-3 p-3.5 rounded-xl bg-dark-850 border border-slate-800 space-y-2.5"
              >
                <div>
                  <span className="text-xs font-bold text-primary-400 block mb-0.5">
                    {currentRoleObj.name} Specialization:
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {currentRoleObj.highlight}
                  </p>
                </div>

                {/* Key Strengths Tags (Always wraps cleanly inside) */}
                <div className="pt-2 border-t border-slate-800/80">
                  <div className="flex flex-wrap gap-1.5 items-center">
                    <span className="text-[10px] text-slate-500 font-mono mr-1">Strengths:</span>
                    {currentRoleObj.keyStrengths.map((str, i) => (
                      <span
                        key={i}
                        className="text-[11px] bg-dark-800 text-slate-200 px-2 py-0.5 rounded-md font-mono border border-slate-700/60"
                      >
                        {str}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Action CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 w-full pt-1"
            >
              <a
                href="#projects"
                className="flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-white glow-btn rounded-xl shadow-lg shadow-primary-500/25 hover:-translate-y-0.5 transition-all group touch-target"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#playground"
                className="flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-200 bg-dark-850 hover:bg-dark-800 hover:text-white rounded-xl border border-slate-700 hover:border-primary-500/40 transition-all touch-target"
              >
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span>Inspect Code & SQL</span>
              </a>

              <button
                onClick={onOpenResume}
                className="flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-semibold text-slate-300 hover:text-white bg-transparent hover:bg-dark-850 rounded-xl border border-slate-800 hover:border-slate-700 transition-all touch-target"
              >
                <FileText className="w-4 h-4 text-primary-400" />
                <span>Resume</span>
              </button>
            </motion.div>

            {/* Quick Info & Socials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-xs text-slate-400 pt-2 border-t border-slate-800/80 w-full max-w-xl"
            >
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-coral-400 shrink-0" />
                <span>{personal.location}</span>
              </div>

              <div className="flex items-center gap-4">
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-slate-300 hover:text-primary-400 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={personal.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-slate-300 hover:text-primary-400 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href={`mailto:${personal.email}`}
                  className="flex items-center gap-1 text-slate-300 hover:text-primary-400 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email</span>
                </a>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Lively High-Tech Animated IDE & 3D Orbiting Badges (5 to 6 cols) */}
          <div className="lg:col-span-5 xl:col-span-6 w-full flex items-center justify-center">
            <HeroAnimatedGraphic />
          </div>

        </div>

      </div>
    </section>
  );
};
