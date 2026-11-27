import React from 'react';
import { profileData } from '../../data/profile';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-[#050810] py-10">
      <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-4 px-5 text-sm sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <span className="text-[#e8f0ff]">© {new Date().getFullYear()} {profileData.name}</span>
          <span className="mx-2 text-[#4b648a]">·</span>
          <span className="text-[#8fa4c8]">{profileData.headline}</span>
        </div>

        <div className="flex items-center gap-6 text-sm text-[#8fa4c8]">
          <a
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#00d4ff]"
          >
            GitHub
          </a>
          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#00d4ff]"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profileData.email}`}
            className="transition-colors hover:text-[#00d4ff]"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
};
