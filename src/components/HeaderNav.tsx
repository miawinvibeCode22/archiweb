import React, { useState } from 'react';
import { Search, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data';

interface HeaderNavProps {
  onOpenSearch: () => void;
  activeNav: string;
  setActiveNav: (id: string) => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  onOpenSearch,
  activeNav,
  setActiveNav,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full pt-6 md:pt-10 px-6 sm:px-12 md:px-16 flex items-center justify-between z-30 relative select-none">
      {/* Brand Logo */}
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          setActiveNav('work');
        }}
        className="text-xs sm:text-sm md:text-base font-bold tracking-[0.2em] text-white hover:opacity-80 transition-opacity font-outfit uppercase shrink-0 mr-8 lg:mr-12"
        id="nav-logo-sophia"
      >
        Sophia
      </a>

      {/* Desktop Navigation Links */}
      <nav className="hidden md:flex items-center space-x-4 lg:space-x-8">
        {NAV_ITEMS.map((item) => {
          const isActive = activeNav === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                setActiveNav(item.id);
              }}
              className={`text-[10px] lg:text-[11px] tracking-[0.2em] uppercase font-semibold whitespace-nowrap transition-all duration-300 relative py-1 ${
                isActive
                  ? 'text-white'
                  : 'text-neutral-400 hover:text-white'
              }`}
              id={`nav-item-${item.id}`}
            >
              {item.label}
              {isActive && (
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white transition-all duration-300" />
              )}
            </a>
          );
        })}
      </nav>

      {/* Right Actions: Search Icon & Mobile Menu Toggle */}
      <div className="flex items-center space-x-4">
        <button
          onClick={onOpenSearch}
          aria-label="Search"
          className="p-2 text-neutral-300 hover:text-white transition-colors duration-200 cursor-pointer rounded-full hover:bg-neutral-900/60"
          id="search-button-trigger"
        >
          <Search className="w-5 h-5 stroke-[1.75]" />
        </button>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Navigation Menu"
          className="md:hidden p-2 text-neutral-300 hover:text-white transition-colors duration-200 cursor-pointer"
          id="mobile-menu-toggle"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 top-[72px] bg-black/95 backdrop-blur-md z-40 flex flex-col items-center justify-center space-y-8 md:hidden border-t border-neutral-900 animate-in fade-in duration-200"
          id="mobile-nav-modal"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                setActiveNav(item.id);
                setMobileMenuOpen(false);
              }}
              className="text-lg tracking-[0.3em] font-semibold text-neutral-200 hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
