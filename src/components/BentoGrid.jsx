import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, TrendingUp, Database, Award, ShieldCheck, CheckCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const BentoGrid = () => {
  const { experience } = portfolioData;

  return (
    <section className="py-12 sm:py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <h2 className="text-xs font-bold uppercase tracking-widest text-primary-400 mb-2 font-mono">
            Executive Summary & Recruiter Highlights
          </h2>
          <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
            Engineering High-Performance UI & Solid Data Foundations
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          
          {/* Card 1: Main Experience & Company */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="md:col-span-2 glass-panel glass-panel-hover p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary-500/10 rounded-full blur-2xl pointer-events-none" />
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="flex items-center gap-1.5 text-xs font-mono text-primary-400 bg-primary-500/10 px-3 py-1 rounded-full border border-primary-500/20">
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>Current Production Experience</span>
                </span>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  1.8+ Years Active
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
                Frontend Developer @ Althi Solutions
              </h3>
              <p className="text-xs text-slate-400 mb-3 font-mono">Feb 2025 - Present • Production SaaS & ERP Systems</p>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Spearheading frontend engineering for business management platforms. Implementing mission-critical modules for
                <span className="text-white font-medium"> real-time inventory management</span>,
                <span className="text-white font-medium"> barcode generation</span>,
                <span className="text-white font-medium"> automated payroll</span>, and
                <span className="text-white font-medium"> attendance tracking</span>.
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-800 flex flex-wrap items-center gap-2 text-xs text-slate-300">
              <span className="text-slate-400 text-xs mr-1 font-mono">Core Stack:</span>
              {['React.js', 'Redux', 'JavaScript (ES6+)', 'SCSS', 'REST APIs'].map((tag) => (
                <span key={tag} className="bg-dark-800 text-primary-300 px-2.5 py-1 rounded-lg text-[11px] font-mono border border-slate-700/60">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 2: Fast Problem Solver & Impact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="glass-panel glass-panel-hover p-6 rounded-2xl flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-accent-500/10 flex items-center justify-center text-accent-400 mb-4 border border-accent-500/20">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h4 className="text-base sm:text-lg font-bold text-white mb-2">Performance & Business Impact</h4>
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                Engineered optimized frontend state architectures and indexing that reduced processing turnaround by up to 45% in loan & inventory workflows.
              </p>
            </div>

            <div className="space-y-2 text-xs pt-2 border-t border-slate-800">
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Zero-latency UI updates via Redux</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Responsive on all mobile screens</span>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Full Stack & Database Depth */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="glass-panel glass-panel-hover p-6 rounded-2xl flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-4 border border-emerald-500/20">
                <Database className="w-5 h-5" />
              </div>
              <h4 className="text-base sm:text-lg font-bold text-white mb-2">Relational & API Versatility</h4>
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                Not just UI—hands-on with Python Flask REST services, JWT security, and normalized MySQL relational database schemas with foreign keys.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800">
              {['MySQL', 'MongoDB', 'Python Flask', 'SQLAlchemy', 'JWT'].map((tech) => (
                <span key={tech} className="text-[11px] bg-dark-800 text-emerald-400 px-2 py-0.5 rounded-md font-mono border border-emerald-500/20">
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 4: Quantitative Background */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="md:col-span-2 glass-panel glass-panel-hover p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-accent-400">
                <Award className="w-4 h-4" />
                <span>Education & Certification</span>
              </div>
              <h4 className="text-lg sm:text-xl font-bold text-white">B.Com (80% Distinction) + Full Stack Certified</h4>
              <p className="text-xs text-slate-300 leading-relaxed max-w-md">
                Government Arts and Science College. Combines quantitative acumen, business logic, and professional full-stack software development certifications.
              </p>
            </div>

            <div className="flex items-center gap-4 bg-dark-850 p-3.5 rounded-xl border border-slate-800 shrink-0 self-stretch sm:self-auto justify-around">
              <div className="text-center">
                <div className="text-2xl font-extrabold text-primary-400">80%</div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider">Score</div>
              </div>
              <div className="w-px h-8 bg-slate-700" />
              <div className="text-center">
                <div className="text-2xl font-extrabold text-accent-400">100%</div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider">Dedication</div>
              </div>
            </div>
          </motion.div>

          {/* Card 5: Engineering Values */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="md:col-span-2 glass-panel glass-panel-hover p-6 rounded-2xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 mb-2">
                <ShieldCheck className="w-4 h-4" />
                <span>Engineering Standards</span>
              </div>
              <h4 className="text-base sm:text-lg font-bold text-white mb-2">What I Bring to Your Engineering Team</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Self-driven problem solver with disciplined version control (Git), clean code modularity, responsive CSS, fast turnarounds, and enthusiasm to learn new frameworks quickly.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4 pt-3 border-t border-slate-800 text-[11px] text-center">
              <div className="p-2 bg-dark-850 rounded-lg text-slate-300 border border-slate-800">Clean Architecture</div>
              <div className="p-2 bg-dark-850 rounded-lg text-slate-300 border border-slate-800">API Robustness</div>
              <div className="p-2 bg-dark-850 rounded-lg text-slate-300 border border-slate-800">State Predictability</div>
              <div className="p-2 bg-dark-850 rounded-lg text-slate-300 border border-slate-800">Mobile-First UI</div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
