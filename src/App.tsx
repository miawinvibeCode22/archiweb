import React, { useState } from 'react';
import { BannerFrame } from './components/BannerFrame';
import { IntroBanner } from './components/IntroBanner';
import { AthensExplorerBanner } from './components/AthensExplorerBanner';
import { FinancialIndicatorsBanner } from './components/FinancialIndicatorsBanner';
import { HikoHikingBanner } from './components/HikoHikingBanner';
import { SearchModal } from './components/SearchModal';
import { SeriesDrawerModal } from './components/SeriesDrawerModal';
import { SERIES_SLIDES, PORTFOLIO_WORKS } from './data';
import { Maximize2, Minimize2, ArrowUpRight, Compass, ShieldCheck } from 'lucide-react';

export default function App() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSeriesDrawerOpen, setIsSeriesDrawerOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('work');
  const [isFramedMode, setIsFramedMode] = useState(false);

  const activeSlide = SERIES_SLIDES[currentSlideIndex];

  const handleContactScroll = () => {
    setActiveNav('work');
    const el = document.getElementById('work-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-sans relative">
      {/* Top Banner Control Bar (Toggle between Full Screen and Framed Mockup Card Mode) */}
      <div className="fixed top-3 right-3 z-40 hidden lg:flex items-center space-x-2 bg-neutral-900/80 backdrop-blur-md border border-neutral-800 px-3 py-1.5 rounded-full text-[11px] text-neutral-400">
        <span className="font-mono text-[10px] uppercase text-neutral-500">
          View:
        </span>
        <button
          onClick={() => setIsFramedMode(false)}
          className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
            !isFramedMode ? 'bg-white text-black font-semibold' : 'hover:text-white'
          }`}
        >
          Full View
        </button>
        <button
          onClick={() => setIsFramedMode(true)}
          className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
            isFramedMode ? 'bg-white text-black font-semibold' : 'hover:text-white'
          }`}
        >
          Card Frame
        </button>
      </div>

      {/* 1. First Section: Top Hero Banner */}
      {isFramedMode ? (
        <div className="w-full min-h-screen bg-black flex items-center justify-center p-4 sm:p-8 md:p-12">
          <div className="w-full max-w-6xl h-[80vh] min-h-[640px] rounded-2xl overflow-hidden border border-neutral-800 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] relative">
            <BannerFrame
              slide={activeSlide}
              totalSlides={SERIES_SLIDES.length}
              currentSlideIndex={currentSlideIndex}
              onSlideChange={setCurrentSlideIndex}
              onOpenSearch={() => setIsSearchOpen(true)}
              onOpenSeriesModal={() => setIsSeriesDrawerOpen(true)}
              activeNav={activeNav}
              setActiveNav={setActiveNav}
            />
          </div>
        </div>
      ) : (
        <BannerFrame
          slide={activeSlide}
          totalSlides={SERIES_SLIDES.length}
          currentSlideIndex={currentSlideIndex}
          onSlideChange={setCurrentSlideIndex}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenSeriesModal={() => setIsSeriesDrawerOpen(true)}
          activeNav={activeNav}
          setActiveNav={setActiveNav}
        />
      )}

      {/* 2. Second Section: Introduction Banner (Styled like reference layout, background ABOUT ME) */}
      <section id="intro-section" className="w-full">
        <IntroBanner onContactClick={handleContactScroll} />
      </section>

      {/* 3. Third Section: Portfolio & Details */}
      <section id="work-section" className="w-full bg-black py-24 px-6 sm:px-12 md:px-16 border-t border-neutral-900">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-neutral-900 pb-8">
            <div>
              <span className="text-xs font-mono text-neutral-500 tracking-widest uppercase mb-2 block">
                GRADUATE ARCHITECT PORTFOLIO // 2026
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white capitalize font-outfit">
                {activeNav === 'work' ? 'My Experience' : (
                  activeNav === 'about' ? 'About Me' : (
                    activeNav === 'passion' ? 'Experience & Capabilities' : (
                      activeNav === 'blog' ? 'Academic Projects' : 'My Experience'
                    )
                  )
                )}
              </h2>
            </div>
            <p className="text-neutral-400 text-sm max-w-md mt-4 md:mt-0 font-light">
              Recent Bachelor of Architecture (B.Arch) graduate with studio practice, digital design, and sustainable research experience.
            </p>
          </div>

          {/* Dynamic Content based on Nav Tab */}
          {(activeNav === 'work' || activeNav === 'contact') && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {PORTFOLIO_WORKS.map((work) => (
                <div
                  key={work.id}
                  onClick={() => setIsSeriesDrawerOpen(true)}
                  className="group bg-neutral-950 border border-neutral-800 rounded-xl p-6 sm:p-7 hover:border-neutral-600 transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[240px] h-auto"
                >
                  <div>
                    <div className="flex justify-between items-center text-xs font-mono text-neutral-500 mb-4">
                      <span className="text-neutral-400 font-medium">{work.category} • {work.year}</span>
                      <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform shrink-0 ml-2" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 group-hover:text-neutral-200">
                      {work.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
                      {work.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeNav === 'about' && (
            <div className="max-w-3xl space-y-6 text-neutral-300 font-light text-base leading-relaxed">
              <p>
                <strong>Hello, I am a recently graduated Architect (B.Arch)</strong> with a strong foundation in architectural design, sustainable building technology, and digital representation. I am currently seeking full-time junior architect or architectural designer positions within a collaborative practice.
              </p>
              <p>
                Throughout my degree, I developed deep proficiency in <strong>Revit, Rhino 3D, Grasshopper, AutoCAD, V-Ray</strong>, and building performance analysis. My design approach combines rigorous spatial logic, clean minimalist geometry, and environmental responsibility.
              </p>
              <p>
                I am eager to contribute my technical drafting skills, physical modeling craftsmanship, and fresh enthusiasm to real-world commercial, residential, or cultural projects.
              </p>
            </div>
          )}

          {activeNav === 'passion' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl">
                <Compass className="w-6 h-6 text-neutral-400 mb-4" />
                <h4 className="text-lg font-semibold text-white mb-2">Technical & Software Skills</h4>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Proficient in BIM (Revit), parametric modeling (Rhino + Grasshopper), drafting (AutoCAD), rendering (V-Ray / Enscape), and Adobe Creative Cloud.
                </p>
              </div>
              <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl">
                <ShieldCheck className="w-6 h-6 text-neutral-400 mb-4" />
                <h4 className="text-lg font-semibold text-white mb-2">Design Focus & Work Ethic</h4>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Strong grasp of building codes, construction documentation, sustainable passive design, material research, and physical model fabrication.
                </p>
              </div>
            </div>
          )}

          {(activeNav === 'blog' || activeNav === 'contact') && (
            <div className="p-8 bg-neutral-950 border border-neutral-800 rounded-xl text-center max-w-xl mx-auto">
              <p className="text-sm text-neutral-300 mb-4">
                {activeNav === 'blog' ? 'Detailed portfolio PDF and CAD / BIM work samples available upon request.' : 'Available for immediate hire and architectural opportunities.'}
              </p>
              <a
                href="mailto:candidate@architecture-portfolio.com"
                className="inline-block bg-white text-black font-semibold text-xs tracking-widest uppercase px-6 py-3 rounded hover:bg-neutral-200 transition-colors"
              >
                Contact / Request CV
              </a>
            </div>
          )}
        </div>
      </section>

      {/* 4. Fourth Section: Athens Explorer 3D Card Carousel Banner */}
      <section id="explorer-section" className="w-full">
        <AthensExplorerBanner />
      </section>

      {/* 5. Fifth Section: Financial Indicators Banner */}
      <section id="financial-section" className="w-full">
        <FinancialIndicatorsBanner />
      </section>

      {/* 6. Sixth Section: Hiko Hiking Banner */}
      <section id="hiko-section" className="w-full">
        <HikoHikingBanner />
      </section>

      {/* Footer copyright */}
      <footer className="w-full bg-black border-t border-neutral-950 py-8 text-center text-xs text-neutral-600 font-mono">
        © 2026 Sophia Architect. All rights reserved.
      </footer>

      {/* Modals & Overlays */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
      <SeriesDrawerModal
        isOpen={isSeriesDrawerOpen}
        onClose={() => setIsSeriesDrawerOpen(false)}
        slide={activeSlide}
      />
    </div>
  );
}
