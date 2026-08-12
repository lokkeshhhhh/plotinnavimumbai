"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { Property } from '@/types';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

interface PropertyGalleryProps {
  images: Property['images'];
  name: string;
}

export function PropertyGallery({ images, name }: PropertyGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images || images.length === 0) return null;

  return (
    <div className="flex flex-col gap-3">
      {/* Main Image */}
      <Dialog>
        <DialogTrigger render={
          <button className="relative w-full aspect-[4/3] sm:aspect-[16/9] bg-panel rounded-[8px] overflow-hidden group outline-none focus-visible:ring-2 focus-visible:ring-sprout focus-visible:ring-offset-2">
            <Image
              src={images[activeIndex].src}
              alt={images[activeIndex].alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/5 transition-colors duration-300" />
            <span className="sr-only">Open image gallery</span>
          </button>
        } />
        <DialogContent className="max-w-[90vw] w-full max-h-[90vh] p-0 overflow-hidden bg-transparent border-none shadow-none">
          <DialogTitle className="sr-only">Image gallery for {name}</DialogTitle>
          <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] md:aspect-[21/9]">
            <Image
              src={images[activeIndex].src}
              alt={images[activeIndex].alt}
              fill
              className="object-contain"
              sizes="90vw"
            />
          </div>
          {images[activeIndex].caption && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-ink/80 text-white px-4 py-2 rounded-sm text-sm backdrop-blur-sm max-w-[90%] text-center">
              {images[activeIndex].caption}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "relative w-24 h-16 sm:w-32 sm:h-20 shrink-0 rounded-[4px] overflow-hidden snap-start outline-none focus-visible:ring-2 focus-visible:ring-sprout transition-opacity",
                activeIndex === index ? "ring-2 ring-canopy ring-offset-2 opacity-100" : "opacity-60 hover:opacity-100"
              )}
            >
              <Image
                src={image.src}
                alt={`Thumbnail ${index + 1}`}
                fill
                sizes="(max-width: 640px) 96px, 128px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
