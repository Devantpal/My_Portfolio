import React from 'react';
import { Github, Globe, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profileData } from '../../data/profile';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 border-t border-slate-800/80 bg-[#050810]/90 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <div className="font-display text-lg font-bold tracking-tight text-[#e8f0ff]">
            {profileData.name} <span className="text-[#00d4ff]">·</span> {profileData.role}
          </div>
          <p className="mt-1 font-mono text-xs text-[#4b648a]">
            B.Tech CSE (IoT) 2022–2026 · {profileData.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/projects"
            className="font-mono text-xs text-[#8fa4c8] transition-colors hover:text-[#00d4ff]"
          >
            /projects
          </Link>
          <a
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-lg border border-slate-800 bg-[#080d1a] p-2 text-[#8fa4c8] transition-colors hover:border-[#00d4ff]/40 hover:text-[#00d4ff]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-lg border border-slate-800 bg-[#080d1a] p-2 text-[#8fa4c8] transition-colors hover:border-[#00d4ff]/40 hover:text-[#00d4ff]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${profileData.email}`}
            aria-label="Email"
            className="rounded-lg border border-slate-800 bg-[#080d1a] p-2 text-[#8fa4c8] transition-colors hover:border-[#00d4ff]/40 hover:text-[#00d4ff]"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={profileData.website}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Website"
            className="rounded-lg border border-slate-800 bg-[#080d1a] p-2 text-[#8fa4c8] transition-colors hover:border-[#00d4ff]/40 hover:text-[#00d4ff]"
          >
            <Globe className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};
