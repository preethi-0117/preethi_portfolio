import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, CheckCircle2, Calendar, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const EducationCert = () => {
  const { education, certifications } = portfolioData;

  return (
    <section id="education" className="py-16 sm:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-accent-400 bg-accent-500/10 px-3 py-1 rounded-full border border-accent-500/20 mb-2">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Academic & Certifications</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Education & Verified Credentials
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md">
            Rigorous analytical background paired with intensive full-stack software development credentials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Education Card */}
          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-800 hover:border-accent-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="p-2.5 rounded-xl bg-accent-500/10 text-accent-400 inline-block border border-accent-500/20">
                    <GraduationCap className="w-6 h-6" />
                  </span>
                  <div className="text-right">
                    <span className="text-lg font-extrabold text-primary-400 bg-primary-500/10 px-3 py-1 rounded-xl border border-primary-500/20">
                      {edu.score}
                    </span>
                    <span className="block text-[10px] text-slate-400 mt-1 uppercase tracking-wider font-semibold">
                      {edu.badge}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-1">{edu.degree}</h3>
                <p className="text-sm font-semibold text-accent-400 mb-2">{edu.institution}</p>

                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400 mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-primary-400" />
                    <span>{edu.period}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-coral-400" />
                    <span>{edu.location}</span>
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed bg-dark-850 p-3.5 rounded-xl border border-slate-800">
                  {edu.highlights}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800 flex items-center gap-2 text-xs text-slate-400">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Solid foundation in quantitative analysis, business arithmetic & ledger workflows</span>
              </div>
            </motion.div>
          ))}

          {/* Certification Card */}
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-800 hover:border-emerald-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 inline-block border border-emerald-500/20">
                    <Award className="w-6 h-6" />
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    {cert.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-1">{cert.title}</h3>
                <p className="text-sm font-semibold text-emerald-400 mb-4">{cert.organization}</p>

                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {cert.description}
                </p>

                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono text-slate-400 block font-semibold">Core Curriculum:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skillsCovered.map((item) => (
                      <span
                        key={item}
                        className="text-[11px] font-mono bg-dark-800 text-slate-300 px-2.5 py-1 rounded-md border border-slate-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800 flex items-center gap-2 text-xs text-slate-400">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Hands-on production projects & end-to-end API integration verified</span>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};
