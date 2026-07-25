import React from 'react';
import { SOCIAL_LINKS } from '../data';

export const SocialLinksWidget: React.FC = () => {
  return (
    <div
      className="hidden sm:flex flex-col items-center space-y-6 z-20 select-none"
      id="right-social-links-vertical"
    >
      <div className="flex flex-col space-y-7 text-[11px] tracking-[0.2em] font-medium text-neutral-300">
        {SOCIAL_LINKS.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="writing-mode-vertical rotate-180 hover:text-white transition-colors duration-200 py-1"
            id={`social-link-${link.name.toLowerCase()}`}
          >
            {link.name}
          </a>
        ))}
      </div>
    </div>
  );
};
