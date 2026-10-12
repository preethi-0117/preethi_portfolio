import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, Layers, Barcode, DollarSign, Clock, Boxes } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Experience = () => {
  const { experience } = portfolioData;
  const currentExp = experience[0];
  const [activeModule, setActiveModule] = useState(0);

  const modules = [
    {
      title: "Real-Time Inventory Management",
      icon: Boxes,
      desc: "Architected interactive data tables with instantaneous search, filtering, and stock reconciliation. Handled dynamic low-stock alerts and integrated live update feeds.",
      tech: ["React.js", "Redux", "SCSS", "REST APIs"]
    },
    {
      title: "Barcode Generation System",
      icon: Barcode,
      desc: "Engineered scalable client-side barcode and QR code generators with batch rendering for warehouse inventory items, streamlining printing and physical stock tallying.",
      tech: ["Canvas API", "SVG Rendering", "JavaScript", "React"]
    },
    {
      title: "Automated Payroll Processing",
      icon: DollarSign,
      desc: "Implemented complex financial computations on the frontend for salary deductions, bonus structures, and overtime hours with clear visual breakdowns and PDF export capability.",
      tech: ["JavaScript (ES6+)", "Redux Toolkit", "CSS3 Grid", "Validation"]
    },
    {
      title: "Staff Attendance Tracking",
      icon: Clock,
      desc: "Built intuitive monthly calendars, daily log views, and shift indicators with seamless state syncing, reducing HR administrative overhead.",
      tech: ["React Hooks", "Date Utilities", "Responsive Layouts", "APIs"]
    }
  ];

  return (
    <section id="experience" className="py-16 sm:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-primary-400 bg-primary-500/10 px-3 py-1 rounded-full border border-primary-500/20 mb-2">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Professional Experience</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Production Work & Key Deliverables
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md">
            Delivering robust, real-world frontend and full-stack software solutions with high reliability and clean code conventions.
          </p>
        </div>

        {/* Main Experience Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel rounded-2xl border border-slate-700/80 p-6 sm:p-8 relative overflow-hidden shadow-2xl"
        >
          {/* Header Info */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h3 className="text-2xl font-bold text-white tracking-tight">{currentExp.role}</h3>
                <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-primary-500/15 text-primary-400 border border-primary-500/30">
                  {currentExp.type}
                </span>
              </div>
              <p className="text-lg font-semibold text-accent-400 mt-1">{currentExp.company}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-1.5 bg-dark-850 px-3 py-1.5 rounded-lg border border-slate-800">
                <Calendar className="w-3.5 h-3.5 text-primary-400" />
                <span>{currentExp.period}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-dark-850 px-3 py-1.5 rounded-lg border border-slate-800">
                <MapPin className="w-3.5 h-3.5 text-coral-400" />
                <span>{currentExp.location}</span>
              </div>
            </div>
          </div>

          {/* Description & Core Achievements */}
          <div className="py-6 space-y-4">
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {currentExp.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              {currentExp.achievements.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-dark-850/80 p-3.5 rounded-xl border border-slate-800 text-xs sm:text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Deep Dive into Modules Built */}
          <div className="mt-5 pt-6 border-t border-slate-800">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
              <Layers className="w-4 h-4 text-primary-400" />
              <span>Key Enterprise Modules Engineered:</span>
            </h4>

            {/* Interactive Module Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3.5">
              {modules.map((mod, idx) => {
                const Icon = mod.icon;
                const isActive = activeModule === idx;
                return (
                  <button
                    key={mod.title}
                    onClick={() => setActiveModule(idx)}
                    className={`p-3 rounded-xl text-left transition-all border flex items-center gap-2.5 touch-target ${
                      isActive
                        ? 'bg-primary-500/10 border-primary-500/50 text-white shadow-md shadow-primary-500/15'
                        : 'bg-dark-850/70 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-dark-800'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-primary-400' : 'text-slate-500'}`} />
                    <span className="text-xs font-semibold truncate">{mod.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Module Details */}
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="p-4 rounded-xl bg-dark-850 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3"
            >
              <div>
                <h5 className="text-sm font-bold text-white mb-1">{modules[activeModule].title}</h5>
                <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">{modules[activeModule].desc}</p>
              </div>

              <div className="flex flex-wrap gap-1.5 shrink-0">
                {modules[activeModule].tech.map(t => (
                  <span key={t} className="text-[11px] bg-dark-800 text-primary-300 px-2.5 py-1 rounded-md font-mono border border-slate-700">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Tech Pill List */}
          <div className="mt-6 pt-4 flex flex-wrap items-center gap-2 border-t border-slate-800">
            <span className="text-xs text-slate-400 mr-2 font-mono">Technologies:</span>
            {currentExp.technologies.map((tech) => (
              <span
                key={tech}
                className="text-xs bg-dark-800 text-slate-300 px-2.5 py-1 rounded-lg font-mono border border-slate-700/80"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};
