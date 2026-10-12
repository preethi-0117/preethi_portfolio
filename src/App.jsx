import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ParticleBackground } from './components/ParticleBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WhatIDo } from './components/WhatIDo';
import { BentoGrid } from './components/BentoGrid';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { CodePlayground } from './components/CodePlayground';
import { Skills } from './components/Skills';
import { EducationCert } from './components/EducationCert';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

// Thin scroll-progress line at very top of viewport
const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0%' }}
      className="fixed top-0 left-0 right-0 h-[3px] z-[100] bg-gradient-to-r from-primary-500 via-accent-500 to-primary-400 shadow-sm shadow-primary-500/50"
    />
  );
};

// Subtle gradient fade divider between page sections
const SectionDivider = () => (
  <div className="relative h-px mx-auto max-w-5xl px-8">
    <div className="h-px bg-gradient-to-r from-transparent via-slate-700/60 to-transparent" />
  </div>
);

export const App = () => {
  const [selectedRole, setSelectedRole] = useState('react');
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-dark-950 text-slate-100 relative selection:bg-primary-500/30 selection:text-white overflow-x-hidden w-full">
      {/* Scroll Progress Indicator */}
      <ScrollProgressBar />

      {/* Interactive Canvas Starfield */}
      <ParticleBackground />

      {/* Floating Navbar */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero
          selectedRole={selectedRole}
          setSelectedRole={setSelectedRole}
          onOpenResume={() => setIsResumeOpen(true)}
        />

        <SectionDivider />
        <WhatIDo />

        <SectionDivider />
        <BentoGrid />

        <SectionDivider />
        <Experience />

        <SectionDivider />
        <Projects selectedRole={selectedRole} />

        <SectionDivider />
        <CodePlayground />

        <SectionDivider />
        <Skills />

        <SectionDivider />
        <EducationCert />

        <SectionDivider />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* In-App Resume & PDF Viewer Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
};

export default App;
