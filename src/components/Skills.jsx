import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Server, Database, Wrench, Search, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Skills = () => {
  const { skills } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryTabs = [
    { id: 'all', label: 'All Disciplines', icon: Sparkles },
    { id: 'frontend', label: 'Frontend & React', icon: Code },
    { id: 'backend', label: 'Backend & APIs', icon: Server },
    { id: 'database', label: 'Databases & SQL', icon: Database },
    { id: 'tools', label: 'Tools & DevOps', icon: Wrench },
  ];

  const allSkillsList = [
    ...skills.frontend.map(s => ({ ...s, category: 'frontend', categoryLabel: 'Frontend' })),
    ...skills.backend.map(s => ({ ...s, category: 'backend', categoryLabel: 'Backend' })),
    ...skills.database.map(s => ({ ...s, category: 'database', categoryLabel: 'Database' })),
    ...skills.tools.map(s => ({ ...s, category: 'tools', categoryLabel: 'Tools' })),
  ];

  const filteredSkills = allSkillsList.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.note.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="skills" className="py-16 sm:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-primary-400 bg-primary-500/10 px-3 py-1 rounded-full border border-primary-500/20 mb-2">
              <Code className="w-3.5 h-3.5" />
              <span>Technical Matrix</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Skills, Frameworks & Tooling
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md">
            Proven competencies across frontend engineering, backend services, relational database management, and modern developer tooling.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categoryTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all touch-target ${
                    isActive
                      ? 'bg-primary-500 text-white shadow-md shadow-primary-500/25 font-bold'
                      : 'bg-dark-900/90 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill (e.g. React, SQL)..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-dark-900/90 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-primary-500/60 transition-colors touch-target"
            />
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {filteredSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25, delay: index * 0.02 }}
                className="glass-panel p-4 rounded-xl border border-slate-800/90 hover:border-primary-500/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-bold text-white text-sm">{skill.name}</span>
                    <span className="text-[10px] font-mono text-primary-400 font-semibold bg-primary-500/10 px-2 py-0.5 rounded border border-primary-500/20">
                      {skill.level}%
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 leading-snug mb-3">
                    {skill.note}
                  </p>
                </div>

                {/* Animated Level Bar */}
                <div className="w-full bg-dark-800 rounded-full h-1.5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="h-full shimmer-bar rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-12 text-slate-500 text-sm">
            No skills found matching "{searchQuery}".
          </div>
        )}

      </div>
    </section>
  );
};
