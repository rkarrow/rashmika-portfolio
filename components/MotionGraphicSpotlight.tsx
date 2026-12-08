'use client';

import React, { useState, useEffect } from 'react';
import { ProjectItem, initialProjects } from '@/lib/initialData';
import ProjectModal from './ProjectModal';
import {
  Film,
  Palette,
  Play,
  Eye,
  Sparkles,
  Maximize2,
  Layers,
  Clapperboard,
} from 'lucide-react';

export default function MotionGraphicSpotlight() {
  const [spotlightItems, setSpotlightItems] = useState<ProjectItem[]>(() =>
    initialProjects.filter((p) => p.category === 'motion' || p.category === 'graphic')
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    async function loadSpotlight() {
      try {
        const res = await fetch('/api/projects');
        const data = await res.json();
        if (data.success && Array.isArray(data.data)) {
          const primary = data.data.filter(
            (p: ProjectItem) => p.category === 'motion' || p.category === 'graphic'
          );
          if (primary.length > 0) {
            setSpotlightItems(primary);
          }
        }
      } catch {
        // fallback already set
      }
    }
    loadSpotlight();
  }, []);

  const activeItem = spotlightItems[activeIndex] || spotlightItems[0];

  return (
    <section
      id="motion-reel"
      className="py-24 relative overflow-hidden bg-slate-950/70 border-b border-white/5"
    >
      {/* Background Glow */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
            <Clapperboard className="w-3.5 h-3.5" />
            <span>Primary Discipline • Motion &amp; Design</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Motion Graphics &amp; Graphic Design Stage
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Broadcast television packages, kinetic typography, brand identities, and high-impact visual posters crafted in After Effects, Photoshop &amp; Illustrator.
          </p>
        </div>

        {/* Interactive Stage Grid */}
        {activeItem && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Main Preview Stage */}
            <div className="lg:col-span-8 flex flex-col rounded-2xl overflow-hidden bg-slate-950 border border-cyan-500/25 shadow-2xl">
              {/* Top Stage Bar */}
              <div className="px-4 py-3 flex items-center justify-between border-b border-white/10 bg-slate-900/80">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-2.5 h-2.5 rounded-full animate-pulse ${
                      activeItem.category === 'motion' ? 'bg-cyan-400' : 'bg-pink-400'
                    }`}
                  />
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-200 truncate font-semibold">
                    {activeItem.title}
                  </span>
                  <span
                    className={`hidden sm:inline-block text-[10px] px-2 py-0.5 rounded-full font-mono border ${
                      activeItem.category === 'motion'
                        ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30'
                        : 'bg-pink-500/10 text-pink-300 border-pink-500/30'
                    }`}
                  >
                    {activeItem.categoryLabel}
                  </span>
                </div>

                <button
                  onClick={() => setModalProject(activeItem)}
                  className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-mono text-slate-300 hover:text-white flex items-center gap-1.5 transition flex-shrink-0"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Full View</span>
                </button>
              </div>

              {/* Media Preview Viewport */}
              <div className="relative aspect-video w-full bg-black flex-1">
                {activeItem.category === 'motion' && activeItem.videoUrl ? (
                  activeItem.videoUrl.includes('youtube.com') ||
                  activeItem.videoUrl.includes('youtu.be') ? (
                    <iframe
                      key={activeItem.id}
                      src={
                        activeItem.videoUrl.includes('embed')
                          ? activeItem.videoUrl
                          : `https://www.youtube.com/embed/${
                              activeItem.videoUrl.split('v=')[1]?.split('&')[0] || ''
                            }`
                      }
                      title={activeItem.title}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : activeItem.videoUrl.includes('vimeo.com') ? (
                    <iframe
                      key={activeItem.id}
                      src={activeItem.videoUrl}
                      title={activeItem.title}
                      className="w-full h-full border-0"
                      allowFullScreen
                    />
                  ) : (
                    <video
                      key={activeItem.id}
                      src={activeItem.videoUrl}
                      controls
                      className="w-full h-full object-contain"
                    />
                  )
                ) : (
                  <div
                    onClick={() => setModalProject(activeItem)}
                    className="relative w-full h-full cursor-pointer group overflow-hidden"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={activeItem.thumbnail}
                      alt={activeItem.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent flex items-end p-6">
                      <div className="space-y-1">
                        <span className="text-[11px] font-mono text-pink-400 uppercase tracking-wider">
                          {activeItem.client || 'Design Showcase'} • {activeItem.year}
                        </span>
                        <p className="text-sm text-slate-200 max-w-xl line-clamp-2">
                          {activeItem.description}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Stage Footer Info */}
              <div className="px-5 py-3.5 bg-slate-900/70 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-cyan-400" />
                  {activeItem.software.map((tool) => (
                    <span
                      key={tool}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/10"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <span className="text-[11px] font-mono text-slate-400">
                  {activeItem.client ? `Client: ${activeItem.client}` : activeItem.year}
                </span>
              </div>
            </div>

            {/* Right Column: Motion & Graphic Playlist Selector */}
            <div className="lg:col-span-4 flex flex-col justify-between space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-pink-400" />
                <span>Featured Motion &amp; Design Reel</span>
              </div>

              <div className="space-y-3 flex-1 overflow-y-auto max-h-[420px] pr-1">
                {spotlightItems.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  const isMotion = item.category === 'motion';
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveIndex(idx)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all duration-200 flex items-center gap-3.5 ${
                        isActive
                          ? isMotion
                            ? 'bg-surface-elevated border-cyan-400 shadow-lg shadow-cyan-500/10 ring-1 ring-cyan-400/40'
                            : 'bg-surface-elevated border-pink-400 shadow-lg shadow-pink-500/10 ring-1 ring-pink-400/40'
                          : 'bg-surface/50 border-white/5 hover:border-white/20 hover:bg-surface'
                      }`}
                    >
                      <div className="relative w-20 h-14 rounded-lg overflow-hidden bg-slate-950 flex-shrink-0 border border-white/10">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                          {isMotion ? (
                            <Play className="w-4 h-4 text-cyan-300 fill-cyan-300" />
                          ) : (
                            <Eye className="w-4 h-4 text-pink-300" />
                          )}
                        </div>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          {isMotion ? (
                            <Film className="w-3 h-3 text-cyan-400 flex-shrink-0" />
                          ) : (
                            <Palette className="w-3 h-3 text-pink-400 flex-shrink-0" />
                          )}
                          <span
                            className={`text-[10px] font-mono uppercase ${
                              isMotion ? 'text-cyan-400' : 'text-pink-400'
                            }`}
                          >
                            {item.categoryLabel}
                          </span>
                        </div>
                        <h4
                          className={`text-sm font-bold truncate ${
                            isActive ? 'text-white' : 'text-slate-200'
                          }`}
                        >
                          {item.title}
                        </h4>
                        <p className="text-[11px] text-slate-400 truncate">
                          {item.software.slice(0, 3).join(' • ')}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <a
                href="#works"
                className="w-full py-3 rounded-xl font-mono text-xs uppercase tracking-wider font-semibold text-center bg-white/5 hover:bg-white/10 border border-white/10 text-cyan-300 transition"
              >
                Browse Full Creative Catalog ↓
              </a>
            </div>
          </div>
        )}
      </div>

      {modalProject && (
        <ProjectModal project={modalProject} onClose={() => setModalProject(null)} />
      )}
    </section>
  );
}
