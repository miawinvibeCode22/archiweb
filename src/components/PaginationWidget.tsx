import React from 'react';

interface PaginationWidgetProps {
  total: number;
  activeIndex: number;
  onChange: (index: number) => void;
}

export const PaginationWidget: React.FC<PaginationWidgetProps> = ({
  total,
  activeIndex,
  onChange,
}) => {
  return (
    <div
      className="flex items-center space-x-3 z-20 select-none"
      id="pagination-dots-container"
    >
      {Array.from({ length: total }).map((_, index) => {
        const isActive = index === activeIndex;
        return (
          <button
            key={index}
            onClick={() => onChange(index)}
            aria-label={`Go to slide ${index + 1}`}
            className="p-1 cursor-pointer transition-all duration-300 focus:outline-none"
            id={`pagination-dot-${index}`}
          >
            {isActive ? (
              // Active filled dot
              <span className="block w-2.5 h-2.5 rounded-full bg-white transition-all duration-300 transform scale-110 shadow-[0_0_8px_rgba(255,255,255,0.6)]" />
            ) : (
              // Inactive hollow outline circle
              <span className="block w-2.5 h-2.5 rounded-full border border-neutral-400 hover:border-white transition-all duration-300" />
            )}
          </button>
        );
      })}
    </div>
  );
};
