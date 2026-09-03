'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Property } from '@/types';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { site } from '@/content/site';
import { Play, ExternalLink, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface PropertyGalleryProps {
  images: Property['images'];
  name: string;
  instagramReelUrl?: string;
  droneVideoUrl?: string;
}

function InstagramIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

// Default labels for the 4 core township image slots
const DEFAULT_SLOT_LABELS = [
  'Entry Gate',
  'Plots Drone View',
  'Layout Plan',
  'Site Infrastructure'
];

export function PropertyGallery({
  images,
  name,
  instagramReelUrl,
}: PropertyGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const instaUrl = instagramReelUrl || site.social.instagram || 'https://www.instagram.com/realestate.nestora';

  if (!images || images.length === 0) return null;

  return (
    <div className="flex flex-col gap-5">
      {/* Top Grid: Main Active Image + Side Instagram Drone Video Action Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* Main Image Preview (8 cols on desktop) */}
        <div className="lg:col-span-8 flex flex-col gap-2">
          <Dialog>
            <DialogTrigger render={
              <button className="relative w-full aspect-[16/10] sm:aspect-[16/9] bg-panel rounded-2xl overflow-hidden group outline-none focus-visible:ring-2 focus-visible:ring-sprout focus-visible:ring-offset-2 border border-line shadow-xs">
                <Image
                  src={images[activeIndex].src}
                  alt={images[activeIndex].alt || name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/10 transition-colors duration-300" />
                
                {/* Active Slot Badge */}
                <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-ink/85 backdrop-blur-md text-sprout font-mono text-xs font-bold uppercase tracking-wider border border-white/10">
                  {images[activeIndex].caption || DEFAULT_SLOT_LABELS[activeIndex] || `Photo ${activeIndex + 1}`}
                </div>

                {/* Click to Zoom Pill */}
                <div className="absolute bottom-4 right-4 z-10 px-3 py-1 rounded bg-ink/80 backdrop-blur-sm text-white text-xs font-mono opacity-80 group-hover:opacity-100 transition-opacity">
                  Click to Expand
                </div>
              </button>
            } />
            <DialogContent className="max-w-[92vw] w-full max-h-[92vh] p-0 overflow-hidden bg-transparent border-none shadow-none">
              <DialogTitle className="sr-only">Image gallery for {name}</DialogTitle>
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] md:aspect-[21/9]">
                <Image
                  src={images[activeIndex].src}
                  alt={images[activeIndex].alt || name}
                  fill
                  className="object-contain"
                  sizes="92vw"
                />
              </div>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-ink/90 text-white px-5 py-2.5 rounded-lg text-sm backdrop-blur-md max-w-[90%] text-center border border-white/10">
                <span className="font-bold text-sprout mr-2">
                  {DEFAULT_SLOT_LABELS[activeIndex] || `Photo ${activeIndex + 1}`}:
                </span>
                {images[activeIndex].caption || images[activeIndex].alt}
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Side Drone Video & Verification Card (4 cols on desktop) */}
        <div className="lg:col-span-4 flex flex-col justify-between p-6 rounded-2xl bg-gradient-to-br from-[#1b251e] to-ink border border-white/15 text-white shadow-card relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-2 text-sprout font-mono text-xs font-bold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-4 h-4 text-sprout" />
              <span>Real Site Visuals</span>
            </div>

            <h3 className="font-display text-xl font-bold text-white uppercase tracking-tight mb-2">
              Watch Drone Video on Instagram
            </h3>
            
            <p className="font-sans text-xs text-white/80 leading-relaxed mb-6">
              Watch real aerial drone walkthroughs, plot demarcations, 40ft internal roads, and Sahyadri mountain surroundings on our official Instagram reels.
            </p>

            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2 mb-6">
              <div className="flex items-center gap-2 text-xs text-white/90">
                <CheckCircle2 className="w-3.5 h-3.5 text-sprout shrink-0" />
                <span>Real on-ground footage only</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/90">
                <CheckCircle2 className="w-3.5 h-3.5 text-sprout shrink-0" />
                <span>Fresh updates & construction progress</span>
              </div>
            </div>
          </div>

          {/* Instagram Button Action */}
          <div className="relative z-10 pt-4 border-t border-white/10">
            <a
              href={instaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] hover:opacity-95 hover:scale-[1.01] transition-all duration-200 shadow-md group"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>Watch Drone Video Reel</span>
              <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </a>
            <p className="text-center font-mono text-[0.6875rem] text-white/50 mt-2">
              @realestate.nestora · Official Instagram Profile
            </p>
          </div>
        </div>

      </div>

      {/* Thumbnails Row: 4 Slots with clear category labels */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {images.map((image, index) => {
          const label = DEFAULT_SLOT_LABELS[index] || `Photo ${index + 1}`;
          const isSelected = activeIndex === index;

          return (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "group relative flex flex-col p-1.5 rounded-xl text-left border transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-sprout",
                isSelected
                  ? "bg-sprout/10 border-sprout shadow-sm ring-1 ring-sprout"
                  : "bg-panel border-line hover:border-muted/50 hover:bg-paper"
              )}
            >
              <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden mb-2 bg-muted/20">
                <Image
                  src={image.src}
                  alt={image.alt || label}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="px-1 pb-1">
                <span className={cn(
                  "block font-mono text-[0.6875rem] font-bold uppercase tracking-wider line-clamp-1",
                  isSelected ? "text-canopy" : "text-ink/80"
                )}>
                  {label}
                </span>
                <span className="block font-sans text-[0.6875rem] text-muted line-clamp-1">
                  {image.caption || 'Real verified photo'}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
