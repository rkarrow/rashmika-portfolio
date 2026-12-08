'use client';

import React from 'react';
import { Clapperboard, ExternalLink, Film, Play, Sparkles, Utensils } from 'lucide-react';

interface TrailerItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  driveUrl: string;
  thumbnail: string;
  tags: string[];
  badge: string;
  categoryTag: string;
}

interface TrailerGroup {
  id: string;
  heading: string;
  sublabel: string;
  accent: 'pink' | 'orange';
  items: TrailerItem[];
}

const trailerGroups: TrailerGroup[] = [
  {
    id: 'kids-movie-project',
    heading: 'Kids Movie Project',
    sublabel: 'Sub-Section • Family & Kids Cinema Trailers',
    accent: 'pink',
    items: [
      {
        id: 'kids-movie-1',
        title: 'Kids Movie Project — Official Trailer',
        subtitle: 'Kids Cinema & Motion Trailer',
        description:
          'Vibrant, family-friendly kids movie trailer edited with dynamic pacing, animated titles, sound design, and playful motion graphics.',
        driveUrl:
          'https://drive.google.com/file/d/1z-_7khXqELMNeV2R71OfFH6-crNJfvOQ/view?usp=sharing',
        thumbnail:
          'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1200&auto=format&fit=crop',
        tags: ['Motion Graphics', 'Trailer Edit', 'Kids Movie'],
        badge: 'Trailer #01',
        categoryTag: 'Kids Movie',
      },
    ],
  },
  {
    id: 'street-food-fiesta',
    heading: 'Street Food Fiesta',
    sublabel: 'Sub-Section • Event & Food Festival Trailers',
    accent: 'orange',
    items: [
      {
        id: 'street-food-1',
        title: 'Street Food Fiesta — Event Trailer',
        subtitle: 'Food Festival & Event Promo Trailer',
        description:
          'High-energy promotional trailer for Street Food Fiesta featuring appetizing visuals, fast-cut rhythm, kinetic typography, and upbeat sound sync.',
        driveUrl:
          'https://drive.google.com/file/d/1_9rYj_PgwfRhQfNcm7_YlZVYX1jk4raZ/view?usp=sharing',
        thumbnail:
          'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1200&auto=format&fit=crop',
        tags: ['Event Trailer', 'Motion Graphics', 'Street Food Fiesta'],
        badge: 'Trailer #02',
        categoryTag: 'Event Promo',
      },
    ],
  },
];

export default function TrailersSection() {
  return (
    <section
      id="trailers"
      className="py-24 relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/5"
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono mb-3">
            <Clapperboard className="w-3.5 h-3.5" />
            <span>Cinema &amp; Event Promos</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Trailers
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-xl">
            Movie trailers, event teasers, and motion-edited promotional cuts. Click any trailer card to watch directly on Google Drive.
          </p>
        </div>
      </div>

      {/* Sub-Sections */}
      <div className="space-y-12">
        {trailerGroups.map((group) => {
          const isOrange = group.accent === 'orange';
          return (
            <div key={group.id} className="space-y-6">
              <div className="flex flex-wrap items-center gap-3 pb-3 border-b border-white/10">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-semibold border ${
                    isOrange
                      ? 'bg-amber-500/15 border-amber-500/30 text-amber-300'
                      : 'bg-pink-500/15 border-pink-500/30 text-pink-300'
                  }`}
                >
                  {isOrange ? (
                    <Utensils className="w-3.5 h-3.5 text-amber-400" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5 text-pink-400" />
                  )}
                  {group.heading}
                </span>
                <span className="text-xs font-mono text-slate-400">{group.sublabel}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {group.items.map((trailer) => (
                  <a
                    key={trailer.id}
                    href={trailer.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block rounded-2xl overflow-hidden bg-surface border border-white/10 hover:border-amber-400/60 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-amber-500/10 flex flex-col"
                  >
                    {/* Card Thumbnail */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={trailer.thumbnail}
                        alt={trailer.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full backdrop-blur-md bg-amber-500/20 border border-amber-400/40 text-amber-300">
                          {trailer.badge}
                        </span>
                        <span
                          className={`text-[10px] font-mono px-2 py-1 rounded-full backdrop-blur-md border ${
                            isOrange
                              ? 'bg-orange-500/20 border-orange-400/40 text-orange-200'
                              : 'bg-pink-500/20 border-pink-400/40 text-pink-200'
                          }`}
                        >
                          {trailer.categoryTag}
                        </span>
                      </div>

                      {/* External Drive Pill */}
                      <div className="absolute top-3 right-3">
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-1 rounded-full bg-slate-950/80 border border-white/15 text-slate-200">
                          <ExternalLink className="w-3 h-3 text-amber-400" />
                          Drive
                        </span>
                      </div>

                      {/* Center Play Button */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-14 h-14 rounded-full bg-slate-950/80 backdrop-blur border border-amber-400 text-amber-300 flex items-center justify-center transform group-hover:scale-110 transition-transform shadow-lg shadow-amber-500/25">
                          <Play className="w-6 h-6 fill-amber-400 text-amber-400 ml-0.5" />
                        </div>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="text-[11px] font-mono text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                          <Film className="w-3.5 h-3.5" />
                          <span>{trailer.subtitle}</span>
                        </div>
                        <h3 className="font-bold text-white text-base sm:text-lg group-hover:text-amber-300 transition">
                          {trailer.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                          {trailer.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-white/5 flex items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {trailer.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/5"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="text-xs font-mono font-semibold text-amber-400 inline-flex items-center gap-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform">
                          <span>Watch</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
