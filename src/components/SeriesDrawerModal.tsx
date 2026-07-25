import React from 'react';
import { X, ChevronRight, Layers, Compass, Image as ImageIcon } from 'lucide-react';
import { SeriesSlide } from '../types';

interface SeriesDrawerModalProps {
  isOpen: boolean;
  onClose: () => void;
  slide: SeriesSlide;
}

export const SeriesDrawerModal: React.FC<SeriesDrawerModalProps> = ({
  isOpen,
  onClose,
  slide,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex justify-end animate-in fade-in duration-300"
      id="series-drawer-overlay"
    >
      <div className="w-full max-w-xl bg-neutral-950 border-l border-neutral-800 h-full p-8 md:p-12 overflow-y-auto flex flex-col justify-between relative shadow-2xl">
        {/* Header & Close */}
        <div>
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-neutral-800">
            <span className="text-xs font-mono tracking-widest text-neutral-500 uppercase">
              SERIES INDEX // {slide.seriesNumber}
            </span>
            <button
              onClick={onClose}
              className="p-2 text-neutral-400 hover:text-white transition-colors cursor-pointer rounded-full hover:bg-neutral-900"
              aria-label="Close series drawer"
              id="close-series-drawer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="mb-6">
            <p className="text-sm font-light tracking-wider text-neutral-400 uppercase mb-1">
              {slide.subtitle}
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
              {slide.title}
            </h2>
            <p className="text-neutral-300 text-sm leading-relaxed mb-6 font-light">
              {slide.description}
            </p>

            <div className="flex items-center space-x-6 text-xs text-neutral-400 border-y border-neutral-900 py-3 mb-8">
              <div className="flex items-center space-x-2">
                <Layers className="w-4 h-4 text-neutral-500" />
                <span>{slide.itemsCount} Artworks</span>
              </div>
              <div className="flex items-center space-x-2">
                <Compass className="w-4 h-4 text-neutral-500" />
                <span>{slide.category}</span>
              </div>
            </div>
          </div>

          {/* Series Gallery Grid Placeholders */}
          <div className="space-y-4 mb-8">
            <h3 className="text-xs tracking-widest uppercase text-neutral-500 font-semibold mb-3">
              Curated Collection Highlights
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="group relative aspect-4/3 bg-neutral-900 border border-neutral-800 rounded p-3 flex flex-col justify-between hover:border-neutral-600 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between text-neutral-600 group-hover:text-neutral-400 transition-colors">
                    <ImageIcon className="w-4 h-4" />
                    <span className="text-[10px] font-mono">0{idx + 1}</span>
                  </div>
                  <div>
                    <span className="text-xs font-medium text-white block group-hover:translate-x-0.5 transition-transform">
                      {slide.title} Study #{idx + 1}
                    </span>
                    <span className="text-[10px] text-neutral-500 block">Mono Print / 2026</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action button */}
        <div className="pt-6 border-t border-neutral-900 flex justify-end">
          <button
            onClick={onClose}
            className="flex items-center space-x-2 bg-white text-black font-semibold px-6 py-3 rounded text-xs tracking-widest uppercase hover:bg-neutral-200 transition-colors cursor-pointer"
          >
            <span>Close Overview</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
