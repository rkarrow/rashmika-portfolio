'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Film,
  Palette,
  Box,
  Scissors,
  Play,
  Sparkles,
  Mail,
  Layers,
  PenTool,
} from 'lucide-react';

export default function Hero() {
  const [activeFrame, setActiveFrame] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFrame((prev) => (prev + 1) % 120);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const timecode = `00:00:${String(Math.floor(activeFrame / 30)).padStart(2, '0')}:${String(
    activeFrame % 30
  ).padStart(2, '0')}`;

  return (
    <section className="relative min-h-[94vh] flex flex-col justify-center pt-28 pb-10 overflow-hidden">
      {/* Background Motion Ambience Glows */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-[620px] h-[620px] bg-gradient-to-tr from-cyan-500/15 via-pink-500/10 to-purple-600/15 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute -top-12 right-10 w-96 h-96 bg-pink-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Subtle Designer Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none -z-10"
        style={{
          backgroundImage:
            'linear-gradient(to right, #38bdf8 1px, transparent 1px), linear-gradient(to bottom, #38bdf8 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Copy & Hierarchy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="lg:col-span-7 space-y-6 text-center lg:text-left"
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-elevated/80 border border-cyan-500/30 backdrop-blur-md shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono text-cyan-300">
              Motion Graphics &amp; Graphic Design Studio
            </span>
          </div>

          {/* Heading */}
          <div className="space-y-2">
            <h2 className="text-xs sm:text-sm font-mono tracking-[0.25em] text-pink-400 uppercase flex items-center justify-center lg:justify-start gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Visual Storytelling &amp; Brand Motion</span>
            </h2>
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black text-white tracking-tight leading-[1.06]">
              RASHMIKA <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-pink-400 to-purple-500">
                KAVINDU
              </span>
            </h1>
          </div>

          {/* Disciplines Chips — Ordered: Motion Graphics & Graphic Design FIRST, then 3D & Video Editing */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-400/40 shadow-sm shadow-cyan-500/10">
              <Film className="w-3.5 h-3.5 text-cyan-400" /> Motion Graphics
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold bg-pink-500/15 text-pink-300 border border-pink-400/40 shadow-sm shadow-pink-500/10">
              <Palette className="w-3.5 h-3.5 text-pink-400" /> Graphic Design
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-purple-500/10 text-purple-300 border border-purple-500/20">
              <Box className="w-3.5 h-3.5 text-purple-400" /> 3D Works
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-blue-500/10 text-blue-300 border border-blue-500/20">
              <Scissors className="w-3.5 h-3.5 text-blue-400" /> Video Editing
            </span>
          </div>

          {/* Bio statement */}
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Creative <span className="text-cyan-400 font-semibold">Motion Graphic Designer</span> &amp;{' '}
            <span className="text-pink-400 font-semibold">Graphic Designer</span> crafting broadcast packages, kinetic typography, and visual brand identities — backed by real-time <span className="text-purple-400 font-medium">3D modeling</span> and <span className="text-blue-400 font-medium">commercial video editing</span>. Experience with Swarnaavahini, Dahamaya Creation &amp; Cebit Computers.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
            <a
              href="#motion-reel"
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-mono text-xs uppercase tracking-wider font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-pink-500 hover:brightness-110 text-slate-950 shadow-lg shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5"
            >
              <Play className="w-4 h-4 fill-slate-950" />
              <span>Motion &amp; Design Spotlight</span>
            </a>

            <a
              href="#works"
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-mono text-xs uppercase tracking-wider font-semibold bg-surface-elevated hover:bg-slate-800 text-white border border-pink-500/30 transition-all transform hover:-translate-y-0.5 shadow-md shadow-pink-500/10"
            >
              <Layers className="w-4 h-4 text-pink-400" />
              <span>All Projects</span>
            </a>

            <a
              href="#contact"
              className="flex items-center gap-2 px-5 py-3 rounded-xl font-mono text-xs uppercase tracking-wider text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 transition"
            >
              <Mail className="w-4 h-4 text-cyan-400" />
              <span>Hire Me</span>
            </a>
          </div>

          {/* Key Stats Bar */}
          <div className="pt-6 grid grid-cols-3 gap-4 border-t border-white/10 max-w-lg mx-auto lg:mx-0">
            <div>
              <div className="text-2xl sm:text-3xl font-black text-cyan-400 font-mono">AE / AI</div>
              <div className="text-[11px] text-slate-400 uppercase tracking-wider font-mono">Motion &amp; Design Core</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-pink-400 font-mono">3+ Yrs</div>
              <div className="text-[11px] text-slate-400 uppercase tracking-wider font-mono">Broadcast &amp; Brand Exp</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-purple-400 font-mono">3D + Edit</div>
              <div className="text-[11px] text-slate-400 uppercase tracking-wider font-mono">Maya &amp; Premiere Pro</div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Motion Graphics & Graphic Design Interactive Composition Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:col-span-5 relative flex items-center justify-center"
        >
          <div className="w-full relative rounded-3xl bg-slate-950/90 border border-cyan-500/25 backdrop-blur-xl p-4 overflow-hidden shadow-2xl shadow-cyan-500/10">
            {/* Top Studio Composition Bar */}
            <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-900/90 border border-white/10 mb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                <span className="text-[11px] font-mono text-slate-300 font-semibold">
                  COMP_MAIN_RASHMIKA.aep
                </span>
              </div>
              <div className="text-[11px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                {timecode} • 60 FPS
              </div>
            </div>

            {/* Kinetic Motion & Graphic Composition Artboard */}
            <div className="relative h-64 sm:h-72 rounded-2xl bg-gradient-to-br from-slate-900 via-[#0d1021] to-slate-950 border border-white/10 overflow-hidden flex items-center justify-center">
              {/* Artboard Corner Registration Marks */}
              <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-cyan-400/50" />
              <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-pink-400/50" />
              <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-pink-400/50" />
              <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-cyan-400/50" />

              {/* Animated Geometric Motion Shapes */}
              <motion.div
                animate={{ rotate: 360, scale: [1, 1.08, 1] }}
                transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                className="absolute w-44 h-44 rounded-full border border-dashed border-cyan-400/40"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                className="absolute w-56 h-56 rounded-full border border-pink-500/25"
              />

              {/* Floating Vector Pen Tool Anchor Badge */}
              <motion.div
                animate={{ y: [-6, 6, -6], x: [-3, 3, -3] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-6 right-8 px-2.5 py-1 rounded-lg bg-pink-500/20 border border-pink-400/40 text-pink-300 text-[10px] font-mono flex items-center gap-1 backdrop-blur"
              >
                <PenTool className="w-3 h-3" /> Bezier Curve
              </motion.div>

              {/* Floating Keyframe Pill */}
              <motion.div
                animate={{ y: [6, -6, 6], x: [3, -3, 3] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-6 left-6 px-2.5 py-1 rounded-lg bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-[10px] font-mono flex items-center gap-1 backdrop-blur"
              >
                ◆ Easy Ease 100%
              </motion.div>

              {/* Center Kinetic Typography & Graphic Focal Element */}
              <div className="relative z-10 text-center space-y-2 px-4">
                <motion.div
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                  className="text-[10px] font-mono uppercase tracking-[0.35em] text-cyan-400"
                >
                  Motion • Brand • Design
                </motion.div>
                <motion.div
                  animate={{ scale: [0.98, 1.03, 0.98] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="text-3xl sm:text-4xl font-black tracking-tight text-white"
                >
                  VISUAL <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-pink-400 to-purple-400">
                    IN MOTION
                  </span>
                </motion.div>
              </div>
            </div>

            {/* Mini After Effects Timeline Keyframe Tracks */}
            <div className="mt-3 p-2.5 rounded-xl bg-slate-900/90 border border-white/10 space-y-1.5 relative overflow-hidden">
              {/* Scrubber Playhead */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-cyan-400 z-10 shadow-[0_0_8px_#22d3ee]"
                style={{ left: `${(activeFrame / 120) * 100}%` }}
              />
              <div className="flex items-center gap-2 text-[10px] font-mono">
                <span className="w-20 text-cyan-400 truncate">01 Motion</span>
                <div className="flex-1 h-2.5 rounded bg-cyan-500/20 border border-cyan-400/30 relative">
                  <span className="absolute left-[15%] top-1/2 -translate-y-1/2 text-[9px] text-cyan-300">◆</span>
                  <span className="absolute left-[72%] top-1/2 -translate-y-1/2 text-[9px] text-cyan-300">◆</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-mono">
                <span className="w-20 text-pink-400 truncate">02 Graphic</span>
                <div className="flex-1 h-2.5 rounded bg-pink-500/20 border border-pink-400/30 relative">
                  <span className="absolute left-[28%] top-1/2 -translate-y-1/2 text-[9px] text-pink-300">◆</span>
                  <span className="absolute left-[85%] top-1/2 -translate-y-1/2 text-[9px] text-pink-300">◆</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-mono">
                <span className="w-20 text-purple-400 truncate">03 3D + Edit</span>
                <div className="flex-1 h-2.5 rounded bg-purple-500/20 border border-purple-400/30 relative">
                  <span className="absolute left-[40%] top-1/2 -translate-y-1/2 text-[9px] text-purple-300">◆</span>
                  <span className="absolute left-[92%] top-1/2 -translate-y-1/2 text-[9px] text-purple-300">◆</span>
                </div>
              </div>
            </div>

            {/* Profile Avatar Card */}
            <div className="mt-3 p-3.5 rounded-2xl bg-slate-900/95 border border-cyan-500/30 flex items-center gap-3.5">
              <div className="relative flex-shrink-0">
                <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-cyan-400 ring-offset-2 ring-offset-slate-950">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/rashmika-avatar.png"
                    alt="Rashmika Kavindu"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-slate-950" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <h4 className="text-sm font-bold text-white truncate">Rashmika Kavindu</h4>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-pink-500/20 text-pink-300 font-mono">
                    MOTION &amp; DESIGN
                  </span>
                </div>
                <p className="text-xs text-slate-400 truncate">
                  Pittugala, Malabe • SLIIT Interactive Media
                </p>
                <div className="text-[10px] text-cyan-400 font-mono truncate mt-0.5">
                  After Effects • Photoshop • Illustrator • Maya • Premiere
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Kinetic Marquee Strip */}
      <div className="mt-14 border-y border-white/10 bg-slate-950/60 py-3 overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          className="flex whitespace-nowrap gap-8 text-xs font-mono tracking-[0.2em] uppercase text-slate-400"
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8">
              <span className="text-cyan-400 font-bold">✦ MOTION GRAPHICS</span>
              <span>•</span>
              <span className="text-pink-400 font-bold">✦ GRAPHIC DESIGN</span>
              <span>•</span>
              <span>BROADCAST PACKAGES</span>
              <span>•</span>
              <span>BRAND IDENTITY &amp; POSTERS</span>
              <span>•</span>
              <span>KINETIC TYPOGRAPHY</span>
              <span>•</span>
              <span className="text-purple-400">3D MODELING (MAYA &amp; UNREAL)</span>
              <span>•</span>
              <span className="text-blue-400">COMMERCIAL VIDEO EDITING</span>
              <span>•</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
