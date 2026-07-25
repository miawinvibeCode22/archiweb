import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { PORTFOLIO_WORKS } from '../data';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered = PORTFOLIO_WORKS.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 bg-black/90 backdrop-blur-lg z-50 flex flex-col items-center pt-24 px-6 animate-in fade-in duration-200"
      id="search-modal-overlay"
    >
      <div className="w-full max-w-2xl relative">
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-neutral-400 hover:text-white transition-colors cursor-pointer"
          aria-label="Close search"
          id="close-search-modal"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="relative flex items-center border-b border-neutral-700 pb-4">
          <Search className="w-6 h-6 text-neutral-400 mr-4" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search series, collections, concepts..."
            autoFocus
            className="w-full bg-transparent text-xl md:text-2xl text-white placeholder-neutral-500 focus:outline-none font-light tracking-wide"
            id="search-input-field"
          />
        </div>

        <div className="mt-8 space-y-4 max-h-[60vh] overflow-y-auto pr-2">
          {query.trim() !== '' && filtered.length === 0 && (
            <p className="text-neutral-500 text-sm">No results found for "{query}".</p>
          )}

          {(query.trim() === '' ? PORTFOLIO_WORKS : filtered).map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-lg bg-neutral-900/50 hover:bg-neutral-900 border border-neutral-800 transition-all cursor-pointer group"
            >
              <div className="flex justify-between items-start mb-1">
                <h4 className="text-white font-medium group-hover:text-neutral-200">
                  {item.title}
                </h4>
                <span className="text-xs text-neutral-500 tracking-wider font-mono">
                  {item.year}
                </span>
              </div>
              <p className="text-xs text-neutral-400 mb-2">{item.description}</p>
              <span className="inline-block text-[10px] tracking-widest uppercase text-neutral-500 border border-neutral-800 px-2 py-0.5 rounded">
                {item.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
