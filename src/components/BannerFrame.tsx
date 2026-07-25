import React from 'react';
import { HeaderNav } from './HeaderNav';
import { SoundWaveWidget } from './SoundWaveWidget';
import { PaginationWidget } from './PaginationWidget';
import { SeriesSlide } from '../types';
import { ChevronRight } from 'lucide-react';

interface BannerFrameProps {
  slide: SeriesSlide;
  totalSlides: number;
  currentSlideIndex: number;
  onSlideChange: (index: number) => void;
  onOpenSearch: () => void;
  onOpenSeriesModal: () => void;
  activeNav: string;
  setActiveNav: (id: string) => void;
}

export const BannerFrame: React.FC<BannerFrameProps> = ({
  slide,
  totalSlides,
  currentSlideIndex,
  onSlideChange,
  onOpenSearch,
  onOpenSeriesModal,
  activeNav,
  setActiveNav,
}) => {
  return (
    <div
      className="relative w-full h-screen min-h-[680px] bg-black text-white flex flex-col justify-between overflow-hidden select-none"
      id="apreatif-banner-container"
    >
      {/* Background Structure */}
      <div className="absolute inset-0 bg-grid-overlay pointer-events-none z-0 opacity-40" />

      {/* Top and Bottom Decorative Lines */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent z-10" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent z-10" />

      {/* 1. TOP NAVBAR */}
      <HeaderNav
        onOpenSearch={onOpenSearch}
        activeNav={activeNav}
        setActiveNav={setActiveNav}
      />

      {/* 2. CENTER HERO CONTENT */}
      <main className="relative z-10 my-auto px-6 sm:px-12 md:px-16 flex flex-col items-center justify-center text-center">
        {/* Center Framed Box Container */}
        <div className="w-full max-w-5xl border-y border-white/20 py-8 md:py-12 relative my-2 px-4 transition-all duration-300">
          {/* Corner Square Accents */}
          <div className="absolute -top-1 -left-1 w-2 h-2 bg-white" />
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-white" />
          <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-white" />
          <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-white" />

          {/* Eyebrow Subtitle */}
          <p
            className="text-[28px] sm:text-[31px] font-extralight tracking-tight text-white/90 mb-1 sm:mb-2 md:mb-3 transition-all duration-500 font-sans"
            id="banner-subtitle"
          >
            {slide.subtitle}
          </p>

          {/* Main Title */}
          <h1
            className="text-[64px] sm:text-[84px] md:text-[100px] font-extrabold tracking-tight leading-none text-white transition-all duration-500 font-outfit uppercase sm:normal-case"
            id="banner-main-title"
          >
            {slide.title}
          </h1>
        </div>

        {/* CTA Link */}
        <div className="mt-6 sm:mt-8 md:mt-10">
          <button
            onClick={onOpenSeriesModal}
            className="group inline-flex items-center space-x-2 text-xs sm:text-sm tracking-[0.25em] uppercase font-semibold text-white/90 hover:text-white transition-all duration-300 py-2.5 px-6 rounded-none border border-white/40 hover:border-white hover:bg-white/10 cursor-pointer relative"
            id="more-details-btn"
          >
            <span>MORE DETAILS</span>
            <ChevronRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </main>

      {/* 3. BOTTOM BAR WITH SOUNDWAVE AND PAGINATION */}
      <footer className="w-full pb-8 md:pb-12 px-6 sm:px-12 md:px-16 flex items-end justify-between z-20 relative">
        {/* Bottom Left: Equalizer Sound Wave */}
        <div className="flex-1 flex justify-start">
          <SoundWaveWidget />
        </div>

        {/* Bottom Center: Pagination Dots */}
        <div className="flex-1 flex justify-center">
          <PaginationWidget
            total={totalSlides}
            activeIndex={currentSlideIndex}
            onChange={onSlideChange}
          />
        </div>

        {/* Bottom Right: Spacer */}
        <div className="flex-1 flex justify-end" />
      </footer>
    </div>
  );
};


