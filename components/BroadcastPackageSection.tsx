'use client';

import React from 'react';
import { Tv, Play, ExternalLink, Radio, Layers, Clock, Sparkles } from 'lucide-react';

interface BroadcastModule {
  id: string;
  step: string;
  label: string;
  title: string;
  description: string;
  driveUrl: string;
  thumbnail: string;
  tools: string[];
}

const broadcastModules: BroadcastModule[] = [
  {
    id: 'broadcast-main',
    step: '01',
    label: 'Main',
    title: 'Main Broadcast Opener',
    description:
      'Primary television show opener and title reveal featuring dynamic 3D/2D camera motion, broadcast lighting, and brand typography.',
    driveUrl:
      'https://drive.google.com/file/d/1rPGmVFAQ3Ve2Lo7eg-UU1pmTTbWeBJLn/view?usp=sharing',
    thumbnail:
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1200&auto=format&fit=crop',
    tools: ['After Effects', 'Broadcast Motion'],
  },
  {
    id: 'broadcast-lower-third',
    step: '02',
    label: 'Lower Third',
    title: 'Animated Lower Thirds',
    description:
      'Clean, high-readability on-air lower third graphics system built with smooth keyframe easing for presenter names and segment titles.',
    driveUrl:
      'https://drive.google.com/file/d/1UVJDuvFUGMNxdNMLe7FAYe-yi6PoRZTh/view?usp=sharing',
    thumbnail:
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop',
    tools: ['After Effects', 'Typography'],
  },
  {
    id: 'broadcast-countdown',
    step: '03',
    label: 'Countdown',
    title: 'Broadcast Countdown',
    description:
      'High-energy pre-show countdown sequence synchronized with rhythmic motion beats, numeric animation, and broadcast-safe framing.',
    driveUrl:
      'https://drive.google.com/file/d/112Z8t11-_Xm_uYxqgYOtoq3xLXHJVvYX/view?usp=sharing',
    thumbnail:
      'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=80&w=1200&auto=format&fit=crop',
    tools: ['After Effects', 'Premiere Pro'],
  },
  {
    id: 'broadcast-package-4',
    step: '04',
    label: 'Package Element',
    title: 'Broadcast Motion Element',
    description:
      'Custom-designed television motion graphic package component completing the unified visual identity for on-air broadcast.',
    driveUrl:
      'https://drive.google.com/file/d/1nwYqlkJYXFWMkRfHFTnA3p4IN1uOBTNG/view?usp=sharing',
    thumbnail:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    tools: ['After Effects', 'Motion Design'],
  },
];

export default function BroadcastPackageSection() {
  return (
    <section
      id="broadcast-package"
      className="py-24 relative overflow-hidden bg-slate-950/70 border-y border-white/5"
    >
      {/* Ambient Broadcast Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
                <Tv className="w-3.5 h-3.5" />
                <span>Original Broadcast Suite</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-mono">
                <Radio className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                <span>Not Yet Telecast on TV</span>
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              My Broadcast Design Motion Package
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
              An original, end-to-end television broadcast motion graphics package designed and animated independently — <span className="text-amber-300 font-medium">not yet telecast on TV</span>. Click any module below to watch on Google Drive.
            </p>
          </div>
        </div>

        {/* 4 Individual Broadcast Module Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {broadcastModules.map((mod) => (
            <a
              key={mod.id}
              href={mod.driveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl overflow-hidden bg-surface border border-white/10 hover:border-cyan-400/60 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-cyan-500/10 flex flex-col"
            >
              {/* Card Thumbnail */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={mod.thumbnail}
                  alt={mod.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                {/* Top Badges */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 backdrop-blur-md">
                    {mod.step} • {mod.label}
                  </span>
                </div>

                {/* Drive Pill */}
                <div className="absolute top-3 right-3">
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-950/80 border border-white/15 text-slate-200">
                    <ExternalLink className="w-3 h-3 text-cyan-400" />
                    Drive
                  </span>
                </div>

                {/* Center Play Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-slate-950/80 backdrop-blur border border-cyan-400 text-cyan-300 flex items-center justify-center transform group-hover:scale-110 transition-transform shadow-lg shadow-cyan-500/25">
                    <Play className="w-5 h-5 fill-cyan-400 text-cyan-400 ml-0.5" />
                  </div>
                </div>

                {/* Unaired Notice */}
                <div className="absolute bottom-2.5 left-3">
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400/30 text-amber-300">
                    <Clock className="w-2.5 h-2.5" />
                    Unaired / Not Telecast
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <h3 className="font-bold text-white text-base group-hover:text-cyan-300 transition">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                    {mod.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/5 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1">
                    {mod.tools.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="text-[11px] font-mono font-semibold text-cyan-400 inline-flex items-center gap-1 flex-shrink-0">
                    <span>Watch</span>
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
