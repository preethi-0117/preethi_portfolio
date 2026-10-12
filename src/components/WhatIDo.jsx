import React from 'react';
import { motion } from 'framer-motion';
import { Code, Server, Database, Sparkles, CheckCircle2, Layers } from 'lucide-react';

export const WhatIDo = () => {
  const capabilities = [
    {
      title: "React & Modern Frontend Architecture",
      desc: "Engineering scalable single-page applications with React 18, Redux Toolkit, custom hooks, and pixel-perfect responsive CSS/SCSS across all device viewports.",
      icon: Code,
      color: "text-primary-400",
      bg: "bg-primary-500/10",
      border: "border-primary-500/20"
    },
    {
      title: "Backend APIs & Microservices",
      desc: "Constructing robust RESTful API endpoints in Python Flask & Node.js with JWT authentication, role-based access control, and seamless third-party API integration.",
      icon: Server,
      color: "text-accent-400",
      bg: "bg-accent-500/10",
      border: "border-accent-500/20"
    },
    {
      title: "Relational Database & Query Tuning",
      desc: "Architecting normalized MySQL schemas (1NF-3NF), indexed queries for high-volume transactions, and foreign key integrity constraints with zero data redundancy.",
      icon: Database,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20"
    },
    {
      title: "AI & Automated Business Workflows",
      desc: "Embedding Google Gemini AI for smart assistance, automated barcode generation, and real-time client notifications with EmailJS.",
      icon: Sparkles,
      color: "text-coral-400",
      bg: "bg-coral-500/10",
      border: "border-coral-500/20"
    }
  ];

  return (
    <section className="py-12 sm:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-primary-400 bg-primary-500/10 px-3 py-1 rounded-full border border-primary-500/20 mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span>End-to-End Capabilities</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            What I Bring to Your Team
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Bridging frontend usability with backend reliability and scalable relational data storage.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Animated Full-Stack System Diagram (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="glass-panel p-6 rounded-2xl border border-slate-700/80 relative overflow-hidden shadow-2xl">
              <div className="text-center mb-4">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                  Live System Architecture
                </span>
                <span className="text-xs font-bold text-white">Full-Stack Data Flow Pipeline</span>
              </div>

              {/* Diagram Blocks */}
              <div className="space-y-4 relative">
                
                {/* 1. Client Tier: React & Redux */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-dark-850 p-4 rounded-xl border border-primary-500/40 flex items-center justify-between shadow-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center text-primary-400 border border-primary-500/20">
                      <Code className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-white">Frontend Client Tier</h4>
                      <p className="text-[10px] text-slate-400 font-mono">React 18 • Redux • Tailwind / SCSS</p>
                    </div>
                  </div>
                  <span className="text-[9px] font-mono bg-primary-500/15 text-primary-400 px-2 py-0.5 rounded border border-primary-500/30">
                    Client UI
                  </span>
                </motion.div>

                {/* Animated Connecting Flow Arrow 1 */}
                <div className="flex flex-col justify-center items-center gap-0.5 py-0.5 h-9 relative">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-400 flow-dot" />
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-400/70 flow-dot-delay absolute top-2" />
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-400/50 flow-dot-delay2 absolute top-4" />
                  <span className="text-[10px] font-mono text-primary-400 font-semibold absolute -right-1 top-0.5 whitespace-nowrap opacity-70">REST / JWT</span>
                </div>


                {/* 2. API Tier: Python Flask */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-dark-850 p-4 rounded-xl border border-accent-500/40 flex items-center justify-between shadow-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-accent-500/10 flex items-center justify-center text-accent-400 border border-accent-500/20">
                      <Server className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-white">Application API Tier</h4>
                      <p className="text-[10px] text-slate-400 font-mono">Python Flask • Node.js • Gemini AI</p>
                    </div>
                  </div>
                  <span className="text-[9px] font-mono bg-accent-500/15 text-accent-400 px-2 py-0.5 rounded border border-accent-500/30">
                    Services
                  </span>
                </motion.div>

                {/* Animated Connecting Flow Arrow 2 */}
                <div className="flex flex-col justify-center items-center gap-0.5 py-0.5 h-9 relative">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-400 flow-dot" />
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-400/70 flow-dot-delay absolute top-2" />
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/50 flow-dot-delay2 absolute top-4" />
                  <span className="text-[10px] font-mono text-accent-400 font-semibold absolute -right-1 top-0.5 whitespace-nowrap opacity-70">SQLAlchemy ORM</span>
                </div>


                {/* 3. Database Tier: MySQL */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-dark-850 p-4 rounded-xl border border-emerald-500/40 flex items-center justify-between shadow-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                      <Database className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-white">Relational Database Tier</h4>
                      <p className="text-[10px] text-slate-400 font-mono">MySQL (InnoDB) • MongoDB • Indexed</p>
                    </div>
                  </div>
                  <span className="text-[9px] font-mono bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/30">
                    Persistence
                  </span>
                </motion.div>

              </div>
            </div>
          </div>

          {/* Right Column: Key Capabilities Cards (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {capabilities.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  className="glass-panel glass-panel-hover p-4 sm:p-5 rounded-2xl border border-slate-700/80 flex flex-col justify-between"
                >
                  <div>
                    <div className={`w-9 h-9 rounded-xl ${item.bg} ${item.color} flex items-center justify-center mb-3 border ${item.border}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-white mb-1.5">{item.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-800 flex items-center gap-1.5 text-[10px] text-slate-400 font-mono">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Production-proven standard</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
