import React from 'react';
import { ArrowUp, Linkedin, Github, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Footer = () => {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-obsidian-800 bg-obsidian-950 py-10 sm:py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
          
          {/* Logo & Tagline */}
          <div className="flex items-center gap-2.5 text-center sm:text-left">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-aurora-violet via-aurora-mint to-aurora-rose p-0.5 shrink-0">
              <div className="w-full h-full bg-obsidian-900 rounded-[6px] flex items-center justify-center font-bold text-white text-xs font-mono">
                PJP
              </div>
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-white">{personal.name}</p>
              <p className="text-[11px] text-slate-400">Frontend & React Specialist • Full-Stack Developer</p>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-2.5">
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl bg-obsidian-900 border border-obsidian-750 text-slate-400 hover:text-aurora-orchid hover:border-aurora-orchid/40 transition-colors touch-target flex items-center justify-center"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl bg-obsidian-900 border border-obsidian-750 text-slate-400 hover:text-aurora-mint hover:border-aurora-mint/40 transition-colors touch-target flex items-center justify-center"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="p-2 rounded-xl bg-obsidian-900 border border-obsidian-750 text-slate-400 hover:text-aurora-rose hover:border-aurora-rose/40 transition-colors touch-target flex items-center justify-center"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white bg-obsidian-900 px-3.5 py-2 rounded-xl border border-obsidian-750 hover:border-obsidian-700 transition-colors touch-target"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-aurora-mint" />
          </button>

        </div>

        {/* Bottom copyright */}
        <div className="mt-8 pt-6 border-t border-obsidian-850 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-2 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Preethi JP. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Engineered with React 18, Tailwind CSS & Framer Motion</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
