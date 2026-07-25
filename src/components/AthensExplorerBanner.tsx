import React, { useState } from 'react';
import {
  Grid,
  ChevronLeft,
  ChevronRight,
  Lock,
  Mic,
  Plus,
  Share2,
  Copy,
  Paperclip,
  Heart,
  User,
  Maximize2,
  MoreHorizontal,
  MapPin,
  Compass
} from 'lucide-react';

interface LocationCard {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  address: string;
  coords: string;
  image: string;
}

const CARDS: LocationCard[] = [
  {
    id: 1,
    title: 'Aura Pavilion',
    subtitle: 'Sustainable Timber & Glass',
    description:
      'A modern lightweight timber canopy structure integrating natural daylighting, native bio-retention landscaping, and passive solar design.',
    address: 'Nordic Eco-Park, Oslo, Norway',
    coords: '59.9139° N, 10.7522° E',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    title: 'The Horizon Tower',
    subtitle: 'High-Rise Residential',
    description:
      'A 42-story luxury residential skyscraper featuring dynamic kinetic solar shading, cantilevered sky gardens, and carbon-neutral energy systems.',
    address: 'Financial Center, Singapore',
    coords: '1.2863° N, 103.8519° E',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    title: 'Zenith Cultural Hub',
    subtitle: 'Civic & Museum Complex',
    description:
      'Curved concrete civic center featuring sculpted acoustic halls, public roof plazas, and seamless indoor-outdoor gallery transitions.',
    address: 'Arts District, Zurich, Switzerland',
    coords: '47.3769° N, 8.5417° E',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    title: 'Veloce Innovation Center',
    subtitle: 'Commercial Tech Campus',
    description:
      'An open-concept collaborative research facility wrapped in double-skin parametric glass facades with integrated green atrium courtyards.',
    address: 'Tech Corridor, Austin, TX',
    coords: '30.2672° N, 97.7431° W',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    title: 'Lumina Waterfront Villa',
    subtitle: 'Residential Retreat',
    description:
      'A cantilevered waterfront residence combining board-formed white concrete, dark timber accents, and floor-to-ceiling frameless glass panels.',
    address: 'Coastal Riviera, Nice, France',
    coords: '43.7102° N, 7.2620° E',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    title: 'Solstice Botanical Gallery',
    subtitle: 'Public Exhibition Pavilion',
    description:
      'A geodesic glass conservatory housing native flora species, powered by geothermal heat exchangers and integrated photovoltaic glass panels.',
    address: 'Design District, Kyoto, Japan',
    coords: '35.0116° N, 135.7681° E',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 7,
    title: 'Nexus Urban Promenade',
    subtitle: 'Pedestrian Infrastructure',
    description:
      'A streamlined steel tension structure connecting urban parkways over a waterfront bay, featuring integrated solar walkways and night lighting.',
    address: 'Metropolitan Bay, Rotterdam, Netherlands',
    coords: '51.9244° N, 4.4777° E',
    image: 'https://images.unsplash.com/photo-1506146332389-18140dc7b2fb?auto=format&fit=crop&w=800&q=80',
  },
];

export const AthensExplorerBanner: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const activeCard = CARDS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + CARDS.length) % CARDS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % CARDS.length);
  };

  return (
    <section className="w-full bg-black py-12 px-4 sm:px-8 md:px-12 text-white overflow-hidden select-none relative">
      {/* Container Frame */}
      <div className="relative w-full min-h-[780px] md:min-h-[850px] bg-black border border-white/15 rounded-[32px] p-4 sm:p-8 flex flex-col justify-between overflow-hidden shadow-2xl">
        
        {/* 1. TOP BROWSER / SPATIAL CONTROL BAR (Safari VisionOS Style) */}
        <div className="w-full max-w-4xl mx-auto z-30 bg-neutral-900/70 border border-white/15 rounded-full px-4 py-2.5 backdrop-blur-xl flex items-center justify-between text-neutral-300 text-xs sm:text-sm shadow-lg">
          {/* Left Grid & Nav Controls */}
          <div className="flex items-center space-x-2">
            <button className="p-1.5 rounded-full hover:bg-white/10 transition-colors" aria-label="Grid Menu">
              <Grid className="w-4 h-4 text-neutral-300" />
            </button>
            <button onClick={handlePrev} className="p-1.5 rounded-full hover:bg-white/10 transition-colors" aria-label="Back">
              <ChevronLeft className="w-4 h-4 text-neutral-300" />
            </button>
            <button onClick={handleNext} className="p-1.5 rounded-full hover:bg-white/10 transition-colors" aria-label="Forward">
              <ChevronRight className="w-4 h-4 text-neutral-300" />
            </button>
          </div>

          {/* Center Address Field */}
          <div className="flex-1 max-w-md mx-3 bg-white/5 border border-white/10 rounded-full px-4 py-2 flex items-center justify-between text-xs text-neutral-200">
            <span className="font-serif text-[11px] text-neutral-400">aA</span>
            <div className="flex items-center space-x-2 text-white font-bold tracking-wider">
              <Lock className="w-3.5 h-3.5 text-neutral-400" />
              <span className="text-sm sm:text-base md:text-lg font-black font-outfit uppercase tracking-widest text-white">
                My Projects
              </span>
            </div>
            <Mic className="w-3.5 h-3.5 text-neutral-400" />
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-2">
            <button className="p-1.5 rounded-full hover:bg-white/10 transition-colors" aria-label="Add">
              <Plus className="w-4 h-4 text-neutral-300" />
            </button>
            <button className="p-1.5 rounded-full hover:bg-white/10 transition-colors" aria-label="Share">
              <Share2 className="w-4 h-4 text-neutral-300" />
            </button>
            <button className="p-1.5 rounded-full hover:bg-white/10 transition-colors" aria-label="Copy">
              <Copy className="w-4 h-4 text-neutral-300" />
            </button>
          </div>
        </div>

        {/* 2. LEFT FLOATING DOCK / TOOLBAR */}
        <div className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-30 hidden sm:flex flex-col space-y-4 bg-neutral-900/80 border border-white/15 p-2.5 rounded-full backdrop-blur-xl text-neutral-300 shadow-xl">
          <button className="p-2 hover:text-white transition-colors" aria-label="Link">
            <Paperclip className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsLiked(!isLiked)}
            className={`p-2 transition-colors ${isLiked ? 'text-red-500 fill-red-500' : 'hover:text-white'}`}
            aria-label="Favorite"
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
          </button>
          <button className="p-2 hover:text-white transition-colors" aria-label="Profile">
            <User className="w-4 h-4" />
          </button>
        </div>

        {/* 3. 3D PERSPECTIVE FAN CAROUSEL AREA */}
        <div className="relative w-full flex-1 flex items-center justify-center my-8 min-h-[460px] perspective-[1200px]">
          
          {/* Card Fan Assembly */}
          <div className="relative w-full max-w-5xl h-[480px] flex items-center justify-center">
            
            {CARDS.map((card, idx) => {
              // Calculate relative offset from active card (-2, -1, 0, 1, 2)
              let offset = idx - activeIndex;
              if (offset < -3) offset += CARDS.length;
              if (offset > 3) offset -= CARDS.length;

              const isCenter = offset === 0;
              const isLeft1 = offset === -1 || (offset === CARDS.length - 1);
              const isRight1 = offset === 1 || (offset === -(CARDS.length - 1));
              const isLeft2 = offset === -2 || (offset === CARDS.length - 2);
              const isRight2 = offset === 2 || (offset === -(CARDS.length - 2));

              // Visibility filter
              if (Math.abs(offset) > 2) return null;

              // Styles according to perspective fan effect
              let transformStyle = '';
              let zIndex = 10;
              let opacity = 0.4;
              let filter = 'blur(2px)';

              if (isCenter) {
                transformStyle = 'translateX(0%) scale(1) rotateY(0deg)';
                zIndex = 30;
                opacity = 1;
                filter = 'none';
              } else if (isLeft1) {
                transformStyle = 'translateX(-55%) scale(0.85) rotateY(18deg)';
                zIndex = 20;
                opacity = 0.75;
                filter = 'blur(1px)';
              } else if (isRight1) {
                transformStyle = 'translateX(55%) scale(0.85) rotateY(-18deg)';
                zIndex = 20;
                opacity = 0.75;
                filter = 'blur(1px)';
              } else if (isLeft2) {
                transformStyle = 'translateX(-100%) scale(0.72) rotateY(32deg)';
                zIndex = 10;
                opacity = 0.45;
                filter = 'blur(2px)';
              } else if (isRight2) {
                transformStyle = 'translateX(100%) scale(0.72) rotateY(-32deg)';
                zIndex = 10;
                opacity = 0.45;
                filter = 'blur(2px)';
              }

              return (
                <div
                  key={card.id}
                  onClick={() => setActiveIndex(idx)}
                  style={{
                    transform: transformStyle,
                    zIndex,
                    opacity,
                    filter,
                  }}
                  className={`absolute w-[290px] sm:w-[340px] md:w-[380px] h-[450px] sm:h-[480px] rounded-[28px] overflow-hidden border border-white/20 bg-neutral-900/90 backdrop-blur-2xl transition-all duration-500 ease-out cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex flex-col justify-between p-5 text-white ${
                    isCenter ? 'ring-1 ring-white/30' : ''
                  }`}
                >
                  {/* Card Background Image Layer */}
                  <div className="absolute inset-0 z-0">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover opacity-40 mix-blend-overlay"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />
                  </div>

                  {/* Card Header Overlay */}
                  <div className="relative z-10 flex items-center justify-between">
                    {isCenter ? (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsExpanded(!isExpanded);
                        }}
                        className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-[11px] font-medium tracking-wide backdrop-blur-md transition-all"
                      >
                        <Maximize2 className="w-3 h-3" />
                        <span>Expand</span>
                      </button>
                    ) : (
                      <span className="text-[11px] font-mono tracking-wider text-neutral-400 uppercase">
                        {card.subtitle}
                      </span>
                    )}

                    <button
                      onClick={(e) => e.stopPropagation()}
                      className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white backdrop-blur-md transition-colors"
                      aria-label="More"
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Card Body Overlay */}
                  <div className="relative z-10 space-y-3 mt-auto">
                    <div className="flex items-baseline justify-between">
                      <h3 className="text-2xl sm:text-3xl font-bold font-outfit text-white tracking-tight">
                        {card.title}
                      </h3>
                      <span className="text-xs font-mono text-neutral-400">
                        {card.id} / {CARDS.length}
                      </span>
                    </div>

                    <p className="text-xs text-neutral-300 font-light leading-relaxed line-clamp-3">
                      {card.description}
                    </p>

                    {/* Location and Coordinates */}
                    <div className="pt-2 border-t border-white/10 text-[10px] font-mono text-neutral-400 space-y-1">
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-3 h-3 text-neutral-300 shrink-0" />
                        <span className="truncate">{card.address}</span>
                      </div>
                      <div className="text-neutral-500 pl-4">{card.coords}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. BOTTOM FLOATING CONTROL PILL PLAYER */}
        <div className="w-full flex flex-col items-center z-30 space-y-4 pt-2">
          <div className="bg-neutral-900/80 border border-white/20 rounded-full px-4 py-2 backdrop-blur-xl flex items-center space-x-4 shadow-2xl">
            {/* Left Prev Arrow */}
            <button
              onClick={handlePrev}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-all cursor-pointer"
              aria-label="Previous Location"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Center Thumbnail + Info */}
            <div className="flex items-center space-x-3">
              <img
                src={activeCard.image}
                alt={activeCard.title}
                className="w-9 h-9 rounded-full object-cover border border-white/30"
              />
              <div className="text-left">
                <div className="text-xs font-semibold text-white tracking-wide">
                  My Projects — {activeCard.title}
                </div>
                <div className="text-[10px] text-neutral-400 font-light">
                  Modern Architectural Designs & Spatial Concepts
                </div>
              </div>
            </div>

            {/* Heart Favorite Button */}
            <button
              onClick={() => setIsLiked(!isLiked)}
              className={`p-1.5 rounded-full transition-colors ${
                isLiked ? 'text-red-500' : 'text-neutral-400 hover:text-white'
              }`}
              aria-label="Like"
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
            </button>

            {/* Right Next Arrow */}
            <button
              onClick={handleNext}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-all cursor-pointer"
              aria-label="Next Location"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* 5. BOTTOM PAGINATION DOTS */}
          <div className="flex items-center space-x-2">
            {CARDS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`transition-all rounded-full ${
                  idx === activeIndex
                    ? 'w-5 h-1.5 bg-white'
                    : 'w-1.5 h-1.5 bg-white/30 hover:bg-white/60'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
