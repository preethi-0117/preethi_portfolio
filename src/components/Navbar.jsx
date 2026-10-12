import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileText, Send, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Navbar = ({ onOpenResume }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { personal } = portfolioData;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Overview', href: '#overview' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Code & SQL', href: '#playground' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'py-2.5 sm:py-3 bg-[#07090e]/90 backdrop-blur-xl border-b border-slate-800 shadow-xl shadow-black/50'
            : 'py-4 sm:py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3">
            
            {/* Logo & Availability Status */}
            <a href="#overview" className="flex items-center gap-2.5 group shrink-0">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-primary-500 to-accent-500 p-0.5 shadow-md shadow-primary-500/20 group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-[#0b0f17] rounded-[10px] flex items-center justify-center font-extrabold text-white font-mono text-sm sm:text-base tracking-tighter">
                  P<span className="text-primary-400">JP</span>
                </div>
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-white font-bold text-sm sm:text-base tracking-tight truncate group-hover:text-primary-400 transition-colors">
                    {personal.name}
                  </span>
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
                    Available
                  </span>
                </div>
                <p className="text-[10px] sm:text-[11px] text-slate-400 truncate hidden xs:block">
                  Frontend & React Developer
                </p>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 bg-[#101624]/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-slate-800 shadow-inner">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/70 rounded-full transition-all"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right Actions: Resume & Hire CTA */}
            <div className="hidden sm:flex items-center gap-2.5 shrink-0">
              <button
                onClick={onOpenResume}
                className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-200 bg-slate-800/90 hover:bg-slate-750 hover:text-white rounded-xl border border-slate-700 transition-all hover:border-primary-500/50 shadow-sm"
              >
                <FileText className="w-3.5 h-3.5 text-primary-400" />
                <span>Resume</span>
              </button>

              <a
                href="#contact"
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white glow-btn rounded-xl shadow-lg shadow-primary-500/25 hover:-translate-y-0.5 transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Let's Talk</span>
              </a>
            </div>

            {/* Mobile Actions */}
            <div className="flex sm:hidden items-center gap-1.5">
              <button
                onClick={onOpenResume}
                className="p-2 text-xs font-medium text-slate-200 bg-slate-800 rounded-lg border border-slate-700 touch-target flex items-center justify-center"
                title="View Resume"
                aria-label="View Resume"
              >
                <FileText className="w-4 h-4 text-primary-400" />
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg bg-slate-800 text-slate-200 hover:text-white border border-slate-700 touch-target flex items-center justify-center"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[58px] z-30 bg-[#0b0f17]/95 backdrop-blur-2xl border-b border-slate-800 p-5 lg:hidden shadow-2xl max-h-[calc(100vh-65px)] overflow-y-auto"
          >
            <div className="flex flex-col gap-1.5 max-w-md mx-auto">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/70 rounded-xl transition-colors touch-target flex items-center"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 border-t border-slate-800 flex flex-col gap-2.5 mt-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold text-slate-200 bg-slate-800 rounded-xl border border-slate-700"
                >
                  <FileText className="w-4 h-4 text-primary-400" />
                  <span>View Verified Resume</span>
                </button>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold text-white glow-btn rounded-xl"
                >
                  <Send className="w-4 h-4" />
                  <span>Contact Me</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
