import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Database, CheckCircle2 } from 'lucide-react';

const TABS = ['react', 'api', 'sql'];

export const HeroAnimatedGraphic = () => {
  const [activeTab, setActiveTab] = useState('react');
  const [typingDot, setTypingDot] = useState(true);

  // Auto-cycle tabs every 3.5s for a lively feel
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTab((prev) => {
        const idx = TABS.indexOf(prev);
        return TABS[(idx + 1) % TABS.length];
      });
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  // Blinking cursor on "Live & Compiling"
  useEffect(() => {
    const blink = setInterval(() => setTypingDot((d) => !d), 600);
    return () => clearInterval(blink);
  }, []);

  const codeContent = {
    react: (
      <pre className="space-y-1 text-[11px] sm:text-xs leading-relaxed">
        <div><span className="text-purple-400">import</span> React, &#123; useState, useEffect &#125; <span className="text-purple-400">from</span> <span className="text-emerald-300">'react'</span>;</div>
        <div><span className="text-purple-400">import</span> &#123; useSelector &#125; <span className="text-purple-400">from</span> <span className="text-emerald-300">'react-redux'</span>;</div>
        <div className="text-slate-600">{'// Production-grade React Developer'}</div>
        <div><span className="text-blue-400">export const</span> <span className="text-yellow-300">PreethiDeveloper</span> = () =&gt; &#123;</div>
        <div className="pl-4"><span className="text-blue-400">const</span> [status] = <span className="text-cyan-400">useState</span>(<span className="text-emerald-300">"Available for Work"</span>);</div>
        <div className="pl-4"><span className="text-blue-400">const</span> stack = [<span className="text-emerald-300">"React.js"</span>, <span className="text-emerald-300">"Redux"</span>, <span className="text-emerald-300">"Flask"</span>, <span className="text-emerald-300">"MySQL"</span>];</div>
        <div className="pl-4"><span className="text-purple-400">return</span> (</div>
        <div className="pl-8 text-primary-400">&lt;<span className="text-blue-300">Portfolio</span></div>
        <div className="pl-12 text-slate-300">developer=<span className="text-emerald-300">"Preethi JP"</span></div>
        <div className="pl-12 text-slate-300">experience=<span className="text-emerald-300">"1.6+ Years"</span></div>
        <div className="pl-12 text-slate-300">quality=<span className="text-yellow-300">&#123;100&#125;</span></div>
        <div className="pl-12 text-slate-300">fastTurnaround=<span className="text-purple-400">&#123;true&#125;</span></div>
        <div className="pl-8 text-primary-400">/&gt;</div>
        <div className="pl-4">);</div>
        <div>&#125;;</div>
      </pre>
    ),
    api: (
      <pre className="space-y-1 text-[11px] sm:text-xs leading-relaxed">
        <div><span className="text-purple-400">from</span> flask <span className="text-purple-400">import</span> Flask, jsonify, request</div>
        <div><span className="text-purple-400">from</span> models <span className="text-purple-400">import</span> db, LoanApplication</div>
        <div className="text-slate-600">{'# REST API Controller with JWT Auth'}</div>
        <div><span className="text-cyan-400">@app.route</span>(<span className="text-emerald-300">"/api/loans/apply"</span>, methods=[<span className="text-emerald-300">"POST"</span>])</div>
        <div><span className="text-cyan-400">@token_required</span></div>
        <div><span className="text-blue-400">def</span> <span className="text-yellow-300">apply_loan</span>(current_user):</div>
        <div className="pl-4">data = request.get_json()</div>
        <div className="pl-4">loan = LoanApplication(customer_id=current_user.id)</div>
        <div className="pl-4">db.session.add(loan)</div>
        <div className="pl-4">db.session.commit()</div>
        <div className="pl-4"><span className="text-purple-400">return</span> jsonify(&#123;<span className="text-emerald-300">"status"</span>: <span className="text-emerald-300">"APPROVED"</span>&#125;), <span className="text-yellow-300">201</span></div>
      </pre>
    ),
    sql: (
      <pre className="space-y-1 text-[11px] sm:text-xs leading-relaxed">
        <div className="text-slate-600">{'-- Normalized MySQL Schema & Fast Query'}</div>
        <div><span className="text-purple-400">SELECT</span></div>
        <div className="pl-4">status, <span className="text-cyan-400">COUNT</span>(id) <span className="text-purple-400">AS</span> total,</div>
        <div className="pl-4"><span className="text-cyan-400">SUM</span>(amount) <span className="text-purple-400">AS</span> capital</div>
        <div><span className="text-purple-400">FROM</span> loan_applications</div>
        <div><span className="text-purple-400">WHERE</span> submitted_at &gt;= <span className="text-cyan-400">NOW</span>() - <span className="text-purple-400">INTERVAL</span> <span className="text-yellow-300">30</span> <span className="text-purple-400">DAY</span></div>
        <div><span className="text-purple-400">GROUP BY</span> status</div>
        <div><span className="text-purple-400">ORDER BY</span> capital <span className="text-purple-400">DESC</span>;</div>
        <div className="text-slate-600 mt-2">{'-- InnoDB | 3NF | Indexed on status, submitted_at'}</div>
      </pre>
    ),
  };

  const tabColors = {
    react: 'text-primary-400 border-slate-700',
    api: 'text-accent-400 border-slate-700',
    sql: 'text-emerald-400 border-slate-700',
  };

  return (
    <div className="relative w-full max-w-lg lg:max-w-xl mx-auto select-none py-6">

      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 sm:w-96 h-72 sm:h-96 bg-primary-500/12 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-64 h-64 bg-accent-500/12 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Floating Orbital Tech Badges */}

      {/* 1. React Atom Floating Badge */}
      <motion.div
        animate={{ y: [-6, 8, -6], rotate: [-2, 3, -2] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-3 -left-3 sm:-left-6 z-20 glass-panel px-3 py-1.5 rounded-xl border border-primary-400/40 shadow-xl shadow-primary-500/20 flex items-center gap-2"
      >
        <div className="w-6 h-6 rounded-lg bg-primary-500/20 flex items-center justify-center text-primary-400 shrink-0">
          <span className="text-sm font-bold animate-spin-slow">⚛️</span>
        </div>
        <div>
          <span className="text-[10px] font-mono text-slate-400 block leading-tight">Frontend</span>
          <span className="text-xs font-bold text-white font-mono">React 18</span>
        </div>
      </motion.div>

      {/* 2. Redux State Badge */}
      <motion.div
        animate={{ y: [6, -8, 6], rotate: [2, -2, 2] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -top-4 -right-2 sm:-right-4 z-20 glass-panel px-3 py-1.5 rounded-xl border border-accent-400/40 shadow-xl shadow-accent-500/20 flex items-center gap-2"
      >
        <div className="w-6 h-6 rounded-lg bg-accent-500/20 flex items-center justify-center text-accent-400 shrink-0">
          <Zap className="w-3.5 h-3.5" />
        </div>
        <div>
          <span className="text-[10px] font-mono text-slate-400 block leading-tight">State</span>
          <span className="text-xs font-bold text-white font-mono">Redux</span>
        </div>
      </motion.div>

      {/* 3. Database MySQL Badge */}
      <motion.div
        animate={{ y: [-5, 7, -5], rotate: [-1, 2, -1] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 1.8 }}
        className="absolute -bottom-3 -left-2 sm:-left-4 z-20 glass-panel px-3 py-1.5 rounded-xl border border-emerald-400/40 shadow-xl shadow-emerald-500/20 flex items-center gap-2"
      >
        <div className="w-6 h-6 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
          <Database className="w-3.5 h-3.5" />
        </div>
        <div>
          <span className="text-[10px] font-mono text-slate-400 block leading-tight">Database</span>
          <span className="text-xs font-bold text-white font-mono">MySQL</span>
        </div>
      </motion.div>

      {/* 4. Experience Milestone Badge */}
      <motion.div
        animate={{ y: [7, -6, 7], rotate: [1, -2, 1] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        className="absolute -bottom-4 -right-3 sm:-right-5 z-20 glass-panel px-3 py-1.5 rounded-xl border border-primary-400/40 shadow-xl shadow-primary-500/20 flex items-center gap-2"
      >
        <div className="w-6 h-6 rounded-lg bg-primary-500/20 flex items-center justify-center text-primary-400 shrink-0">
          <CheckCircle2 className="w-3.5 h-3.5" />
        </div>
        <div>
          <span className="text-[10px] font-mono text-slate-400 block leading-tight">Production</span>
          <span className="text-xs font-bold text-white font-mono">1.6+ Yrs</span>
        </div>
      </motion.div>

      {/* Main Holographic Glass IDE Terminal Window */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        whileHover={{ scale: 1.01, boxShadow: '0 30px 60px -15px rgba(14, 165, 233, 0.15)' }}
        className="glass-panel rounded-2xl border border-slate-700/80 shadow-2xl shadow-black/80 overflow-hidden"
      >
        {/* Top Window Bar */}
        <div className="bg-[#0e1422] px-4 py-3 border-b border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block hover:bg-rose-400 transition-colors cursor-pointer" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block hover:bg-amber-400 transition-colors cursor-pointer" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block hover:bg-emerald-400 transition-colors cursor-pointer" />
            <span className="text-xs font-mono text-slate-400 ml-2 font-medium">
              PreethiDeveloper.jsx
            </span>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-900/90 px-2.5 py-1 rounded-lg border border-slate-800">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-mono font-semibold text-emerald-400">
              Live{typingDot ? '|' : ' '}
            </span>
          </div>
        </div>

        {/* Tab Headers */}
        <div className="bg-[#0b0f17] px-4 py-2 border-b border-slate-800/80 flex items-center gap-1 text-xs font-mono">
          {[
            { id: 'react', label: 'App.jsx' },
            { id: 'api', label: 'api_service.py' },
            { id: 'sql', label: 'schema.sql' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-2.5 py-1 rounded-t-md transition-all border-b-2 ${
                activeTab === tab.id
                  ? `bg-slate-800/80 ${tabColors[tab.id]} border-current font-bold`
                  : 'text-slate-500 hover:text-slate-300 border-transparent'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Code Content with AnimatePresence for smooth tab transitions */}
        <div className="p-4 sm:p-5 font-mono text-slate-200 leading-relaxed bg-[#07090e]/95 overflow-x-auto min-h-[230px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.2 }}
            >
              {codeContent[activeTab]}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Live Bottom Bar */}
        <div className="bg-[#0a0e1a] px-4 py-2.5 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-primary-400 font-mono">UTF-8</span>
            <span>•</span>
            <span className="text-slate-400 font-mono">
              {activeTab === 'react' ? 'ESNext / React 18' : activeTab === 'api' ? 'Python 3.11' : 'MySQL 8.0'}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-400 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>0 Errors, 0 Warnings</span>
          </div>
        </div>
      </motion.div>

    </div>
  );
};
