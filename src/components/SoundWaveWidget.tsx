import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export const SoundWaveWidget: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="flex items-center space-x-3 select-none z-20">
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="group relative flex items-center space-x-1.5 p-2 rounded-lg hover:bg-neutral-900/60 transition-all cursor-pointer"
        aria-label="Toggle Sound Wave Atmosphere"
        id="sound-wave-equalizer-button"
      >
        {/* Equalizer Waveform Lines matching the reference image */}
        <div className="flex items-center space-x-1 h-6 px-1">
          <span
            className={`w-[2.5px] bg-white rounded-full transition-all duration-300 ${
              isPlaying ? 'animate-eq-1' : 'h-1.5 bg-neutral-500'
            }`}
          />
          <span
            className={`w-[2.5px] bg-white rounded-full transition-all duration-300 ${
              isPlaying ? 'animate-eq-2' : 'h-3 bg-neutral-500'
            }`}
          />
          <span
            className={`w-[2.5px] bg-white rounded-full transition-all duration-300 ${
              isPlaying ? 'animate-eq-3' : 'h-5 bg-neutral-500'
            }`}
          />
          <span
            className={`w-[2.5px] bg-white rounded-full transition-all duration-300 ${
              isPlaying ? 'animate-eq-4' : 'h-2 bg-neutral-500'
            }`}
          />
          <span
            className={`w-[2.5px] bg-white rounded-full transition-all duration-300 ${
              isPlaying ? 'animate-eq-5' : 'h-4 bg-neutral-500'
            }`}
          />
          <span
            className={`w-[2.5px] bg-white rounded-full transition-all duration-300 ${
              isPlaying ? 'animate-eq-6' : 'h-2 bg-neutral-500'
            }`}
          />
        </div>

        {/* Small Volume Icon indicator */}
        <div className="text-neutral-400 group-hover:text-white transition-colors">
          {isPlaying ? (
            <Volume2 className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 text-neutral-500" />
          )}
        </div>

        {/* Floating Tooltip */}
        {showTooltip && (
          <div className="absolute left-0 -top-8 px-2.5 py-1 bg-neutral-900 text-neutral-300 text-[10px] tracking-wider uppercase rounded border border-neutral-800 whitespace-nowrap shadow-lg">
            {isPlaying ? 'Alpine Atmosphere: Active' : 'Atmosphere: Muted'}
          </div>
        )}
      </button>
    </div>
  );
};
