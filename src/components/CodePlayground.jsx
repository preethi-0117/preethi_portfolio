import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Copy, Check, Play, Database, FileCode, Server } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const CodePlayground = () => {
  const { codeSnippets } = portfolioData;
  const [activeTab, setActiveTab] = useState('react');
  const [copied, setCopied] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationOutput, setSimulationOutput] = useState(null);

  const tabs = [
    { id: 'react', label: 'React: Custom Hook', icon: FileCode, snippet: codeSnippets.react },
    { id: 'backend', label: 'Flask: REST API + JWT', icon: Server, snippet: codeSnippets.backend },
    { id: 'database', label: 'MySQL: Schema & Query', icon: Database, snippet: codeSnippets.database },
  ];

  const currentSnippet = tabs.find(t => t.id === activeTab).snippet;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setSimulationOutput(null);

    setTimeout(() => {
      setIsSimulating(false);
      if (activeTab === 'react') {
        setSimulationOutput({
          status: 'SUCCESS',
          type: 'React Hook Execution',
          result: {
            principal: 500000,
            interestRate: '10.5%',
            tenure: '24 Months',
            monthlyEMI: '₹23,191',
            totalPayment: '₹5,56,584',
            totalInterest: '₹56,584',
            memoizedSavings: 'Zero redundant re-renders observed'
          }
        });
      } else if (activeTab === 'backend') {
        setSimulationOutput({
          status: '201 CREATED',
          type: 'POST /api/loans/apply',
          result: {
            authenticatedUser: 'Preethi JP (Customer ID #1042)',
            jwtVerified: true,
            status: 'PENDING_REVIEW',
            databaseTransaction: 'COMMITTED',
            emailAlert: 'Dispatched via EmailJS'
          }
        });
      } else {
        setSimulationOutput({
          status: 'QUERY EXECUTED (3.8ms)',
          type: 'MySQL Aggregation via Index',
          result: [
            { status: 'APPROVED', total_applications: 48, requested_capital: '₹2,40,00,000', avg_ticket: '₹5,00,000' },
            { status: 'PENDING_REVIEW', total_applications: 19, requested_capital: '₹85,50,000', avg_ticket: '₹4,50,000' },
            { status: 'DISBURSED', total_applications: 35, requested_capital: '₹1,75,000,000', avg_ticket: '₹5,00,000' }
          ]
        });
      }
    }, 700);
  };

  return (
    <section id="playground" className="py-16 sm:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 mb-2">
            <Terminal className="w-3.5 h-3.5" />
            <span>Interactive Code & SQL Inspector</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Production-Grade Code Quality
          </h2>
          <p className="text-sm text-slate-400 mt-2">
            Inspect clean modular code, protected backend endpoints, and normalized SQL schemas designed to scale.
          </p>
        </div>

        {/* Code Terminal Box */}
        <div className="max-w-5xl mx-auto bg-dark-900 border border-slate-700/80 rounded-2xl shadow-2xl shadow-black/80 overflow-hidden">
          
          {/* Top Window Bar - Responsive Multi-Row on Mobile */}
          <div className="bg-[#0e1422] p-3 sm:p-4 border-b border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            
            {/* Top row on mobile: Window Dots + Filename + Actions */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                <span className="text-xs font-mono text-slate-300 ml-1.5 font-medium truncate max-w-[150px] xs:max-w-none">
                  {currentSnippet.filename}
                </span>
              </div>

              {/* Actions for mobile */}
              <div className="flex sm:hidden items-center gap-1.5">
                <button
                  onClick={handleRunSimulation}
                  disabled={isSimulating}
                  className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 rounded-lg touch-target"
                >
                  <Play className={`w-3 h-3 ${isSimulating ? 'animate-spin' : ''}`} />
                  <span>{isSimulating ? '...' : 'Run'}</span>
                </button>
                <button
                  onClick={handleCopy}
                  className="p-1.5 text-xs text-slate-300 bg-dark-800 rounded-lg border border-slate-700 touch-target flex items-center justify-center"
                  title="Copy code"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Tab Selection */}
            <div className="flex items-center gap-1 bg-dark-900/90 p-1 rounded-xl border border-slate-800">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setSimulationOutput(null);
                    }}
                    className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all touch-target ${
                      isActive
                        ? 'bg-primary-500 text-white shadow-sm font-semibold'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-dark-800'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Actions for Desktop */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={handleRunSimulation}
                disabled={isSimulating}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 rounded-lg transition-all"
                title="Run dry execution"
              >
                <Play className={`w-3.5 h-3.5 ${isSimulating ? 'animate-spin' : ''}`} />
                <span>{isSimulating ? 'Simulating...' : 'Test Run'}</span>
              </button>

              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-slate-400 hover:text-white bg-dark-800 hover:bg-dark-750 rounded-lg border border-slate-700 transition-colors"
                title="Copy code"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          {/* Snippet Description */}
          <div className="px-4 sm:px-6 py-2.5 bg-dark-950 border-b border-slate-800 text-[11px] sm:text-xs text-slate-400 flex flex-wrap items-center justify-between gap-2">
            <span className="truncate">{currentSnippet.description}</span>
            <span className="font-mono text-primary-400 uppercase text-[10px] bg-primary-500/10 px-2 py-0.5 rounded border border-primary-500/20">
              {currentSnippet.language}
            </span>
          </div>

          {/* Code Viewer */}
          <div className="p-4 sm:p-6 overflow-x-auto font-mono text-[11px] sm:text-xs md:text-sm text-slate-200 leading-relaxed bg-[#07090e]/95 max-h-[360px] overflow-y-auto">
            <pre>
              <code>{currentSnippet.code}</code>
            </pre>
          </div>

          {/* Interactive Simulation Console Drawer */}
          <AnimatePresence>
            {simulationOutput && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="border-t border-slate-800 bg-[#0a0f1d] p-3 sm:p-5"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-mono font-bold text-emerald-400">
                      OUTPUT: {simulationOutput.status}
                    </span>
                    <span className="text-[10px] sm:text-xs font-mono text-slate-400 hidden xs:inline">
                      ({simulationOutput.type})
                    </span>
                  </div>
                  <button
                    onClick={() => setSimulationOutput(null)}
                    className="text-xs text-slate-500 hover:text-slate-300"
                  >
                    Clear Console
                  </button>
                </div>

                <div className="bg-[#07090e] p-3 rounded-xl border border-slate-800 font-mono text-[11px] sm:text-xs text-slate-300 overflow-x-auto">
                  <pre>{JSON.stringify(simulationOutput.result, null, 2)}</pre>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
};
