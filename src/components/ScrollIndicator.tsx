import React from 'react';
import { ArrowDown } from 'lucide-react';

interface ScrollIndicatorProps {
  onScrollClick?: () => void;
}

export const ScrollIndicator: React.FC<ScrollIndicatorProps> = ({ onScrollClick }) => {
  return (
    <button
      onClick={onScrollClick}
      className="group flex flex-col items-center space-y-2 z-20 cursor-pointer select-none"
      id="scroll-indicator-button"
      aria-label="Scroll down"
    >
      <span className="writing-mode-vertical rotate-180 text-[10px] tracking-[0.25em] uppercase font-semibold text-neutral-300 group-hover:text-white transition-colors duration-200">
        SCROLL
      </span>
      <div className="p-1 animate-scroll-down text-neutral-300 group-hover:text-white transition-colors">
        <ArrowDown className="w-3.5 h-3.5 stroke-[2]" />
      </div>
    </button>
  );
};
