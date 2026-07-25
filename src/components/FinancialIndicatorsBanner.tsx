import React from 'react';
import { ArrowUpRight, MessageSquare } from 'lucide-react';

export const FinancialIndicatorsBanner: React.FC = () => {
  return (
    <section className="w-full bg-black py-12 px-4 sm:px-8 md:px-12 text-white overflow-hidden select-none relative">
      {/* Outer Curved Container Frame matching reference layout */}
      <div className="relative w-full min-h-[720px] md:min-h-[780px] bg-black border border-white/20 rounded-[32px] p-6 sm:p-10 md:p-12 shadow-2xl flex flex-col justify-between">
        
        {/* 1. TOP BAR */}
        <div className="w-full flex items-center justify-between z-10 pb-6">
          {/* Top Left Tag */}
          <div className="flex items-center space-x-2 text-xs sm:text-sm text-neutral-300 font-light tracking-wide">
            <span>Investment project</span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/80 inline-block" />
            <span className="text-neutral-400">New residential complex</span>
          </div>

          {/* Top Right "Talk to us" Button */}
          <button
            onClick={() => {
              const el = document.getElementById('work-section');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center space-x-2 text-xs sm:text-sm font-medium text-neutral-200 hover:text-white transition-colors cursor-pointer"
          >
            <span>Talk to us</span>
            <div className="w-7 h-7 rounded-full bg-white/10 border border-white/25 flex items-center justify-center text-white">
              <MessageSquare className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>

        {/* 2. MAIN TITLE */}
        <div className="z-10 my-4 max-w-3xl">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white font-outfit leading-tight">
            Achievement
          </h2>
        </div>

        {/* 3. BENTO GRID OF FINANCIAL INDICATOR CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 z-10 pt-4 mt-auto">
          
          {/* LEFT CARD: Total Cost */}
          <div className="md:col-span-3 bg-neutral-900/40 border border-white/20 rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative min-h-[220px] backdrop-blur-md">
            <div>
              <p className="text-xs sm:text-sm text-neutral-200 font-medium tracking-wide">
                The total cost of the project
              </p>
            </div>
            <div className="mt-8">
              <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-outfit tracking-tight">
                227
              </div>
              <p className="text-xs text-neutral-300 font-light mt-1">
                thousand dollars
              </p>
            </div>

            {/* Bottom Right Diagonal Arrow Icon */}
            <div className="absolute bottom-4 right-4 w-9 h-9 rounded-xl bg-white/10 border border-white/25 flex items-center justify-center text-white">
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </div>

          {/* MIDDLE CARD: Financial Investments Folder Notch */}
          <div className="md:col-span-5 bg-neutral-900/40 border border-white/20 rounded-2xl p-6 sm:p-8 flex flex-col justify-between min-h-[220px] backdrop-blur-md relative overflow-hidden">
            {/* Header label */}
            <div className="mb-4">
              <h3 className="text-sm sm:text-base font-semibold text-white">
                Financial investments
              </h3>
            </div>

            {/* Progress Bar Rows */}
            <div className="space-y-3">
              {/* Row 1 */}
              <div>
                <p className="text-xs text-neutral-300 mb-1">Investments</p>
                <div className="flex items-center justify-between space-x-3">
                  <div className="flex-1 h-7 bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/15">
                    <div className="h-full bg-white/90 rounded-full w-[70%]" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-white font-mono shrink-0">
                    113,5 $
                  </span>
                </div>
              </div>

              {/* Row 2 */}
              <div>
                <p className="text-xs text-neutral-300 mb-1">Attracted funds</p>
                <div className="flex items-center justify-between space-x-3">
                  <div className="flex-1 h-7 bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/15">
                    <div className="h-full bg-white/90 rounded-full w-[45%]" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-white font-mono shrink-0">
                    45,4 $
                  </span>
                </div>
              </div>

              {/* Row 3 */}
              <div>
                <p className="text-xs text-neutral-300 mb-1">Own funds</p>
                <div className="flex items-center justify-between space-x-3">
                  <div className="flex-1 h-7 bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/15">
                    <div className="h-full bg-white/90 rounded-full w-[60%]" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-white font-mono shrink-0">
                    68,1 $
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE NESTED GRID: Payback, Image, Architecture, Net profit */}
          <div className="md:col-span-4 grid grid-cols-2 gap-4">
            
            {/* Payback period Card */}
            <div className="bg-neutral-900/40 border border-white/20 rounded-2xl p-5 flex flex-col justify-between min-h-[140px] backdrop-blur-md">
              <p className="text-xs text-neutral-300 font-medium">
                Payback period
              </p>
              <div>
                <span className="text-3xl sm:text-4xl font-bold text-white font-outfit">5</span>
                <span className="text-xs text-neutral-400 ml-1.5">years</span>
              </div>
            </div>

            {/* Top Right Mini Image Card */}
            <div className="bg-neutral-900/40 border border-white/20 rounded-2xl overflow-hidden min-h-[140px] relative">
              <img
                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80"
                alt="New residential complex preview"
                className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Bottom Mid-Right Architectural Image Card */}
            <div className="bg-neutral-900/40 border border-white/20 rounded-2xl overflow-hidden min-h-[140px] relative">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80"
                alt="Architectural tower preview"
                className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Net Profit Card */}
            <div className="bg-neutral-900/40 border border-white/20 rounded-2xl p-5 flex flex-col justify-between min-h-[140px] backdrop-blur-md">
              <p className="text-xs text-neutral-300 font-medium">
                Net profit
              </p>
              <div>
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white font-outfit">
                  1,1
                </div>
                <p className="text-xs text-neutral-400">mln dollars</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
