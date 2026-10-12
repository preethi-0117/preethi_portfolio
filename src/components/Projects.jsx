import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Sparkles, ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Projects = () => {
  const { projects } = portfolioData;
  const [filter, setFilter] = useState('all');
  const [activeProjectModal, setActiveProjectModal] = useState(null);

  const filterTabs = [
    { id: 'all', label: 'All Projects' },
    { id: 'react', label: 'React.js & Redux' },
    { id: 'fullstack', label: 'Full Stack & APIs' },
    { id: 'database', label: 'Database & SQL' },
  ];

  const filteredProjects = projects.filter((proj) => {
    if (filter === 'all') return true;
    return proj.roleType.includes(filter);
  });

  return (
    <section id="projects" className="py-16 sm:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-primary-400 bg-primary-500/10 px-3 py-1 rounded-full border border-primary-500/20 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Engineered Projects</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Featured Work & Systems Built
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md">
            Production-grade systems demonstrating clean React architecture, backend API integration, and relational MySQL schemas.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-10">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all touch-target flex items-center ${
                filter === tab.id
                  ? 'bg-primary-500 text-white shadow-md shadow-primary-500/25 font-bold'
                  : 'bg-dark-900/90 text-slate-400 hover:text-slate-200 border border-slate-800 hover:border-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between border border-slate-800 hover:border-primary-500/40 group relative overflow-hidden"
            >
              {/* Top Accent Gradient Bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-accent-500 to-emerald-400 opacity-80" />

              <div>
                {/* Header: Category & Live Indicator */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-primary-400 font-bold bg-primary-500/10 px-2.5 py-0.5 rounded-full border border-primary-500/20">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                      ★ Featured
                    </span>
                  )}
                </div>

                {/* Project Title */}
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">
                  {project.title}
                </h3>

                {/* Tagline */}
                <p className="text-xs font-medium text-slate-400 mb-3 leading-relaxed">
                  {project.tagline}
                </p>

                {/* Impact Metric Badge */}
                {project.metrics && (
                  <div className="mb-4 p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="leading-snug">{project.metrics}</span>
                  </div>
                )}

                {/* Bullet Points */}
                <ul className="space-y-1.5 text-xs text-slate-300 mb-4">
                  {project.details.slice(0, 3).map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2 leading-relaxed">
                      <span className="text-primary-400 font-bold shrink-0">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Area: Tech Stack & Action Links */}
              <div>
                <div className="flex flex-wrap gap-1 mb-4 pt-3 border-t border-slate-800">
                  {project.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-mono bg-dark-800 text-slate-300 px-2 py-0.5 rounded-md border border-slate-700/60"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 5 && (
                    <span className="text-[10px] font-mono text-slate-500 px-1 py-0.5 self-center">
                      +{project.technologies.length - 5}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveProjectModal(project)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-bold text-white bg-dark-850 hover:bg-dark-800 hover:border-primary-500/40 border border-slate-700 rounded-xl transition-all touch-target"
                  >
                    <span>View Architecture</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-primary-400" />
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 text-slate-300 hover:text-white bg-dark-850 hover:bg-dark-800 border border-slate-700 rounded-xl transition-colors touch-target flex items-center justify-center"
                    title="View Source on GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Detailed Project Architecture Modal */}
      <AnimatePresence>
        {activeProjectModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProjectModal(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 15 }}
              className="relative w-full max-w-2xl bg-dark-900 border border-slate-700 rounded-2xl shadow-2xl p-6 sm:p-8 z-10 space-y-6 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-4">
                <div className="min-w-0">
                  <span className="text-xs font-mono text-primary-400 uppercase tracking-wider font-semibold">
                    {activeProjectModal.category}
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-1 truncate">{activeProjectModal.title}</h3>
                  <p className="text-xs text-slate-400 mt-1">{activeProjectModal.tagline}</p>
                </div>

                <button
                  onClick={() => setActiveProjectModal(null)}
                  className="p-2 text-slate-400 hover:text-white hover:bg-dark-800 rounded-lg transition-colors touch-target shrink-0 flex items-center justify-center"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Summary & Impact */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Project Overview</h4>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">{activeProjectModal.summary}</p>

                {activeProjectModal.metrics && (
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span><strong>Quantified Result:</strong> {activeProjectModal.metrics}</span>
                  </div>
                )}
              </div>

              {/* Technical Breakdown */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                  Technical Architecture & Key Solutions
                </h4>
                <div className="space-y-2">
                  {activeProjectModal.details.map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-dark-850 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-1.5 shrink-0" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Full Tech Stack */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Technologies Employed</h4>
                <div className="flex flex-wrap gap-2">
                  {activeProjectModal.technologies.map((t) => (
                    <span key={t} className="text-xs font-mono bg-dark-800 text-primary-300 px-3 py-1 rounded-lg border border-slate-700">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
                <a
                  href={activeProjectModal.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-200 bg-dark-800 hover:bg-dark-750 rounded-xl border border-slate-700 transition-colors touch-target"
                >
                  <Github className="w-4 h-4" />
                  <span>Repository</span>
                </a>
                <button
                  onClick={() => setActiveProjectModal(null)}
                  className="px-4 py-2 text-xs font-semibold text-white bg-primary-500 hover:bg-primary-600 rounded-xl transition-colors touch-target"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
