import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ExternalLink } from 'lucide-react';
import resumePdf from '../assets/Preethi_JP_Resume.pdf';

export const ResumeModal = ({ isOpen, onClose }) => {

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 md:p-6">

        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal */}
        <motion.div
          initial={{ scale: 0.94, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.94, opacity: 0, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-5xl h-[90vh] flex flex-col bg-obsidian-900 border border-obsidian-750 rounded-2xl shadow-2xl z-10 overflow-hidden"
        >

          {/* Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-obsidian-750 bg-obsidian-850 shrink-0">

            <div>
              <h3 className="text-sm sm:text-base font-bold text-white">
                Preethi JP — Resume
              </h3>

              <p className="text-[10px] sm:text-xs text-slate-400">
                Original Resume
              </p>
            </div>

            <div className="flex items-center gap-2">

              {/* Open PDF */}
              <a
                href={resumePdf}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 bg-obsidian-800 hover:bg-obsidian-750 rounded-lg border border-obsidian-700"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Open PDF</span>
              </a>

              {/* Download */}
              <a
                href={resumePdf}
                download="Preethi-JP-Resume.pdf"
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white btn-aurora rounded-lg"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Download</span>
              </a>

              {/* Close */}
              <button
                onClick={onClose}
                className="p-1.5 sm:p-2 text-slate-400 hover:text-white hover:bg-obsidian-800 rounded-lg"
                aria-label="Close resume"
              >
                <X className="w-5 h-5" />
              </button>

            </div>
          </div>

          {/* PDF */}
          <div className="flex-1 bg-slate-700 overflow-hidden">
            <iframe
              src={`${resumePdf}#toolbar=1&navpanes=0&scrollbar=1`}
              title="Preethi JP Resume"
              className="w-full h-full border-0"
            />
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};