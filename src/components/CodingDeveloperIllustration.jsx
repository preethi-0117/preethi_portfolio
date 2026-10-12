import React from 'react';
import { motion } from 'framer-motion';

export const CodingDeveloperIllustration = () => {
  return (
    <div className="relative w-full max-w-[480px] lg:max-w-[540px] aspect-[4/3] mx-auto select-none">
      
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-aurora-violet/20 via-aurora-mint/15 to-transparent rounded-full blur-2xl pointer-events-none -z-10" />

      {/* Main SVG Composition */}
      <svg
        viewBox="0 0 600 480"
        className="w-full h-full drop-shadow-2xl"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Gradients */}
          <linearGradient id="deskGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#181e2e" />
            <stop offset="100%" stopColor="#0e111a" />
          </linearGradient>

          <linearGradient id="screenGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0b0d14" />
            <stop offset="100%" stopColor="#141824" />
          </linearGradient>

          <linearGradient id="screenBorder" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#2dd4bf" />
          </linearGradient>

          <linearGradient id="chairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#21293e" />
            <stop offset="100%" stopColor="#10131d" />
          </linearGradient>

          <linearGradient id="hairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e182e" />
            <stop offset="100%" stopColor="#2a1b40" />
          </linearGradient>

          <linearGradient id="hoodieGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>

          {/* Glow Filters */}
          <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <filter id="subtleGlow" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Ambient Backlight Behind Desk */}
        <circle cx="300" cy="220" r="160" fill="url(#screenBorder)" opacity="0.08" filter="url(#neonGlow)" />

        {/* 1. Futuristic Desk */}
        <ellipse cx="300" cy="380" rx="260" ry="40" fill="url(#deskGrad)" stroke="#21293e" strokeWidth="2" />
        <path d="M120 380 L140 450 M480 380 L460 450" stroke="#181e2e" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="300" cy="378" rx="230" ry="24" fill="#090b11" opacity="0.6" />

        {/* 2. Main Center Monitor (React & Code) */}
        <g>
          {/* Stand */}
          <path d="M285 320 L315 320 L310 365 L290 365 Z" fill="#181e2e" stroke="#21293e" />
          <ellipse cx="300" cy="365" rx="35" ry="6" fill="#131724" stroke="#21293e" />

          {/* Bezel & Screen */}
          <rect x="180" y="160" width="240" height="150" rx="10" fill="url(#screenGrad1)" stroke="url(#screenBorder)" strokeWidth="2" />
          
          {/* Code Window Header */}
          <rect x="182" y="162" width="236" height="18" rx="8" fill="#10131d" />
          <circle cx="196" cy="171" r="3" fill="#f43f5e" />
          <circle cx="206" cy="171" r="3" fill="#fbbf24" />
          <circle cx="216" cy="171" r="3" fill="#2dd4bf" />
          <text x="230" y="174" fill="#64748b" fontSize="8" fontFamily="monospace">App.jsx — React 18</text>

          {/* Animated Code Lines */}
          <g>
            <rect x="195" y="190" width="70" height="5" rx="2" fill="#8b5cf6" opacity="0.9" />
            <rect x="270" y="190" width="40" height="5" rx="2" fill="#2dd4bf" opacity="0.8" />
            
            <rect x="205" y="202" width="90" height="4" rx="2" fill="#38bdf8" opacity="0.7" />
            <rect x="205" y="212" width="110" height="4" rx="2" fill="#c084fc" opacity="0.8" />
            
            <rect x="215" y="224" width="55" height="4" rx="2" fill="#2dd4bf" opacity="0.7" />
            <rect x="275" y="224" width="45" height="4" rx="2" fill="#f43f5e" opacity="0.7" />
            
            <rect x="205" y="236" width="80" height="4" rx="2" fill="#94a3b8" opacity="0.6" />
            <rect x="195" y="248" width="50" height="5" rx="2" fill="#8b5cf6" opacity="0.8" />

            {/* Blinking Cursor */}
            <rect x="250" y="248" width="4" height="6" fill="#2dd4bf" className="animate-pulse" />

            {/* Mini React Atom on Screen */}
            <circle cx="370" cy="235" r="8" fill="none" stroke="#38bdf8" strokeWidth="1.5" opacity="0.6" />
            <ellipse cx="370" cy="235" rx="16" ry="6" fill="none" stroke="#38bdf8" strokeWidth="1" transform="rotate(30 370 235)" opacity="0.5" />
            <ellipse cx="370" cy="235" rx="16" ry="6" fill="none" stroke="#38bdf8" strokeWidth="1" transform="rotate(-30 370 235)" opacity="0.5" />
          </g>

          {/* Screen Light Reflection */}
          <path d="M185 165 L320 165 L260 305 L185 305 Z" fill="white" opacity="0.02" />
        </g>

        {/* 3. Secondary Left Monitor (Flask & MySQL Database Query) */}
        <g transform="rotate(12 120 230)">
          <rect x="50" y="180" width="115" height="135" rx="8" fill="url(#screenGrad1)" stroke="#8b5cf6" strokeWidth="1.5" />
          <rect x="52" y="182" width="111" height="16" rx="6" fill="#10131d" />
          <text x="60" y="193" fill="#2dd4bf" fontSize="7" fontFamily="monospace">MySQL Schema</text>

          {/* Database Cylinder Graphic on Screen */}
          <ellipse cx="107" cy="215" rx="22" ry="7" fill="#181e2e" stroke="#2dd4bf" strokeWidth="1.2" />
          <path d="M85 215 v12 c0 4 10 7 22 7 s22 -3 22 -7 v-12" fill="#181e2e" stroke="#2dd4bf" strokeWidth="1.2" />
          <path d="M85 227 v12 c0 4 10 7 22 7 s22 -3 22 -7 v-12" fill="#181e2e" stroke="#2dd4bf" strokeWidth="1.2" />
          
          <rect x="62" y="260" width="70" height="3" rx="1.5" fill="#a855f7" opacity="0.8" />
          <rect x="62" y="268" width="55" height="3" rx="1.5" fill="#38bdf8" opacity="0.8" />
          <rect x="62" y="276" width="80" height="3" rx="1.5" fill="#10b981" opacity="0.8" />
        </g>

        {/* 4. Ergonomic Chair Back */}
        <g>
          <path d="M255 230 Q300 215 345 230 L355 350 Q300 365 245 350 Z" fill="url(#chairGrad)" stroke="#21293e" strokeWidth="2" />
          {/* Headrest */}
          <rect x="270" y="185" width="60" height="35" rx="10" fill="#181e2e" stroke="#21293e" />
        </g>

        {/* 5. Developer Character (Preethi - Focused & Coding) */}
        <g>
          {/* Hair - Back layer */}
          <path d="M260 210 Q300 170 340 210 Q350 250 340 280 Q300 290 260 280 Z" fill="url(#hairGrad)" />

          {/* Torso & Hoodie */}
          <path d="M255 260 Q300 248 345 260 L360 360 Q300 375 240 360 Z" fill="url(#hoodieGrad)" />
          
          {/* Hoodie details & collar */}
          <path d="M280 260 Q300 275 320 260" stroke="#a855f7" strokeWidth="2" fill="none" />
          <path d="M295 270 L295 295 M305 270 L305 295" stroke="#c084fc" strokeWidth="1.5" strokeLinecap="round" />

          {/* Head & Neck */}
          <rect x="290" y="240" width="20" height="22" rx="4" fill="#fcd34d" opacity="0.8" />
          <ellipse cx="300" cy="225" rx="24" ry="26" fill="#fde68a" />

          {/* Hair - Front & Bun/Ponytail */}
          <path d="M276 215 Q300 188 324 215 Q330 240 326 250 Q315 230 300 230 Q285 230 274 250 Z" fill="#181224" />
          
          {/* Developer Glasses */}
          <rect x="283" y="218" width="14" height="10" rx="3" fill="#10131d" stroke="#2dd4bf" strokeWidth="1.5" />
          <rect x="303" y="218" width="14" height="10" rx="3" fill="#10131d" stroke="#2dd4bf" strokeWidth="1.5" />
          <line x1="297" y1="223" x2="303" y2="223" stroke="#2dd4bf" strokeWidth="1.5" />

          {/* Headphones */}
          <path d="M273 218 Q300 190 327 218" stroke="#8b5cf6" strokeWidth="3" fill="none" />
          <rect x="270" y="216" width="6" height="16" rx="3" fill="#a855f7" />
          <rect x="324" y="216" width="6" height="16" rx="3" fill="#a855f7" />

          {/* Animated Typing Arms & Hands */}
          <g>
            {/* Left Arm */}
            <path d="M255 275 Q245 320 275 342" stroke="url(#hoodieGrad)" strokeWidth="16" strokeLinecap="round" fill="none" />
            <ellipse cx="277" cy="343" rx="7" ry="5" fill="#fde68a" className="animate-pulse" />

            {/* Right Arm */}
            <path d="M345 275 Q355 320 325 342" stroke="url(#hoodieGrad)" strokeWidth="16" strokeLinecap="round" fill="none" />
            <ellipse cx="323" cy="343" rx="7" ry="5" fill="#fde68a" className="animate-pulse" />
          </g>
        </g>

        {/* 6. Mechanical Keyboard & Mouse on Desk */}
        <g>
          {/* Keyboard with RGB Glow */}
          <rect x="260" y="340" width="80" height="22" rx="4" fill="#10131d" stroke="#21293e" />
          <rect x="264" y="343" width="72" height="4" rx="1" fill="#8b5cf6" opacity="0.7" />
          <rect x="264" y="349" width="72" height="4" rx="1" fill="#2dd4bf" opacity="0.7" />
          <rect x="264" y="355" width="72" height="4" rx="1" fill="#f43f5e" opacity="0.7" />

          {/* Ergonomic Mouse */}
          <ellipse cx="365" cy="352" rx="7" ry="11" fill="#181e2e" stroke="#2dd4bf" strokeWidth="1" />
        </g>

        {/* 7. Hot Coffee Mug with Rising Animated Steam */}
        <g transform="translate(425, 345)">
          {/* Mug */}
          <rect x="0" y="0" width="20" height="24" rx="4" fill="#8b5cf6" />
          <path d="M20 5 C25 5 25 15 20 17" stroke="#8b5cf6" strokeWidth="3" fill="none" />
          {/* Steam Waved Lines */}
          <path d="M6 -4 Q10 -10 6 -16 Q2 -22 6 -28" stroke="#2dd4bf" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.7" className="animate-pulse" />
          <path d="M14 -2 Q18 -8 14 -14 Q10 -20 14 -26" stroke="#c084fc" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.7" className="animate-pulse" />
        </g>

        {/* 8. Modern Desk Plant */}
        <g transform="translate(155, 335)">
          <path d="M4 18 L18 18 L15 32 L7 32 Z" fill="#1f293d" stroke="#334155" />
          {/* Leaves */}
          <path d="M11 18 Q5 6 11 0 Q17 6 11 18" fill="#10b981" />
          <path d="M11 18 Q2 12 0 6 Q6 6 11 18" fill="#34d399" />
          <path d="M11 18 Q20 12 22 6 Q16 6 11 18" fill="#059669" />
        </g>

        {/* 9. Floating Orbital Tech Emblems (React, Python, MySQL, Git) */}
        
        {/* Floating React Atom Badge */}
        <g className="animate-float" transform="translate(450, 110)">
          <circle cx="25" cy="25" r="22" fill="#0b0f17" stroke="#38bdf8" strokeWidth="2" filter="url(#subtleGlow)" />
          <circle cx="25" cy="25" r="4" fill="#38bdf8" />
          <ellipse cx="25" cy="25" rx="14" ry="5.5" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
          <ellipse cx="25" cy="25" rx="14" ry="5.5" fill="none" stroke="#38bdf8" strokeWidth="1.5" transform="rotate(60 25 25)" />
          <ellipse cx="25" cy="25" rx="14" ry="5.5" fill="none" stroke="#38bdf8" strokeWidth="1.5" transform="rotate(120 25 25)" />
        </g>

        {/* Floating Flask / Python Badge */}
        <g className="animate-float" style={{ animationDelay: '1.5s' }} transform="translate(90, 95)">
          <circle cx="24" cy="24" r="20" fill="#0b0f17" stroke="#8b5cf6" strokeWidth="2" filter="url(#subtleGlow)" />
          <text x="14" y="29" fill="#c084fc" fontSize="13" fontWeight="bold" fontFamily="monospace">&lt;Py/&gt;</text>
        </g>

        {/* Floating SQL Cylinder Badge */}
        <g className="animate-float" style={{ animationDelay: '3s' }} transform="translate(480, 230)">
          <circle cx="22" cy="22" r="18" fill="#0b0f17" stroke="#2dd4bf" strokeWidth="2" filter="url(#subtleGlow)" />
          <text x="11" y="26" fill="#2dd4bf" fontSize="10" fontWeight="bold" fontFamily="monospace">SQL</text>
        </g>

        {/* Floating Redux / State Badge */}
        <g className="animate-float" style={{ animationDelay: '2.2s' }} transform="translate(40, 250)">
          <circle cx="20" cy="20" r="17" fill="#0b0f17" stroke="#a855f7" strokeWidth="1.8" filter="url(#subtleGlow)" />
          <text x="9" y="24" fill="#a855f7" fontSize="9" fontWeight="bold" fontFamily="monospace">REDUX</text>
        </g>

      </svg>
    </div>
  );
};
