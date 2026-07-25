import React from 'react';
import { ChevronLeft, ChevronRight, ChevronUp, ChevronDown, Send, Globe, Mail } from 'lucide-react';

interface IntroBannerProps {
  onContactClick: () => void;
}

export const IntroBanner: React.FC<IntroBannerProps> = ({ onContactClick }) => {
  return (
    <div className="w-full py-10 px-4 sm:px-8 md:px-12 bg-black text-white">
      {/* Curved Container Frame matching reference layout */}
      <div className="relative w-full min-h-[640px] md:min-h-[700px] bg-black border border-white/20 rounded-[28px] overflow-hidden flex flex-col justify-between p-6 sm:p-10 md:p-12 shadow-2xl">

        {/* 1. TOP HEADER CONTACT LINKS */}
        <div className="w-full flex items-center justify-between z-30 relative">
          <div className="flex flex-col space-y-2">
            <span className="text-xs sm:text-sm text-neutral-300 font-light tracking-wide">
              Contact Sophia
            </span>
            <div className="flex items-center space-x-2">
              <a
                href="mailto:sophia.carter@architecture-design.com"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 flex items-center justify-center text-white transition-all cursor-pointer"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <button
                onClick={onContactClick}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 flex items-center justify-center text-white transition-all cursor-pointer"
                aria-label="Send Message"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="text-xs font-mono tracking-widest text-neutral-400 uppercase">
            ARCHITECTURAL DESIGNER // 2026
          </div>
        </div>

        {/* 2. MAIN CONTENT AREA */}
        <div className="relative w-full flex-1 flex items-center my-auto z-10 py-8">
          
          {/* Big Background Title: "ABOUT ME" (Replacing Gornee Tyr) */}
          <div className="absolute right-0 sm:right-6 md:right-12 lg:right-16 top-1/2 -translate-y-1/2 z-0 pointer-events-none select-none text-right font-outfit uppercase font-extrabold tracking-tight leading-[0.82] text-white/90">
            <div className="text-[64px] sm:text-[100px] md:text-[130px] lg:text-[160px] xl:text-[180px]">
              ABOUT
            </div>
            <div className="text-[64px] sm:text-[100px] md:text-[130px] lg:text-[160px] xl:text-[180px] pr-6 sm:pr-14 md:pr-20">
              ME
            </div>
          </div>

          {/* Left Side Frosted Glass Panel Overlay */}
          <div className="relative z-10 w-full max-w-lg md:max-w-xl bg-white/[0.08] backdrop-blur-2xl border border-white/20 rounded-2xl p-6 sm:p-8 md:p-10 shadow-2xl flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-outfit leading-tight border-l-2 border-white pl-3">
                About me
              </h2>
              <div className="text-xs sm:text-sm text-neutral-200 font-light leading-relaxed space-y-3">
                <p>
                  Hello, I'm Sophia Carter, an architectural designer passionate about creating thoughtful, sustainable, and human-centered spaces. I believe architecture should not only solve functional challenges but also improve the way people experience their environment.
                </p>
                <p>
                  I am excited to apply to your firm because of its reputation for innovative design, attention to detail, and commitment to meaningful architecture. I hope to contribute my creativity, technical expertise, and collaborative mindset while continuing to grow alongside an inspiring team.
                </p>
              </div>
            </div>

            {/* Oval Pill Button */}
            <div className="pt-2">
              <button
                onClick={onContactClick}
                className="inline-flex items-center justify-center px-8 py-3 rounded-full border border-white/80 bg-white/10 hover:bg-white hover:text-black text-white text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 shadow-lg cursor-pointer"
                id="my-experience-pill-btn"
              >
                My experience
              </button>
            </div>
          </div>

          {/* Right Vertical Slider Axis (Matching Reference Image) */}
          <div className="absolute right-2 sm:right-6 md:right-8 top-1/2 -translate-y-1/2 hidden sm:flex flex-col items-center space-y-3 z-20 text-white/70">
            <ChevronUp className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
            <div className="w-2.5 h-2.5 rotate-45 border border-white/90 bg-white/30" />
            <div className="w-[1.5px] h-20 bg-gradient-to-b from-white/60 via-white/30 to-white/60" />
            <ChevronDown className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
          </div>

        </div>

        {/* 3. BOTTOM RIGHT CAROUSEL CONTROLS */}
        <div className="w-full flex items-center justify-end z-20 pt-2">
          <div className="flex items-center space-x-2 bg-neutral-900/90 border border-white/25 p-1.5 rounded-lg backdrop-blur-md">
            <button
              className="w-10 h-9 flex items-center justify-center rounded bg-white/10 hover:bg-white/30 text-white transition-colors cursor-pointer"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              className="w-10 h-9 flex items-center justify-center rounded bg-white/10 hover:bg-white/30 text-white transition-colors cursor-pointer"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
