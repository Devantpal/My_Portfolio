import React from 'react';
import type { ProjectStatus } from '../../types/portfolio';

const statusStyles: Record<
  ProjectStatus,
  { dot: string; badge: string; pulse?: boolean }
> = {
  LIVE: {
    dot: 'bg-[#00ffcc]',
    badge: 'border-[#00ffcc]/30 bg-[#00ffcc]/10 text-[#00ffcc]',
    pulse: true,
  },
  'ACTIVE DEVELOPMENT': {
    dot: 'bg-[#00d4ff]',
    badge: 'border-[#00d4ff]/30 bg-[#00d4ff]/10 text-[#00d4ff]',
    pulse: true,
  },
  'IN DEVELOPMENT': {
    dot: 'bg-amber-400',
    badge: 'border-amber-400/30 bg-amber-500/10 text-amber-300',
    pulse: true,
  },
  COMPLETED: {
    dot: 'bg-violet-400',
    badge: 'border-violet-400/30 bg-violet-500/10 text-violet-300',
  },
  BETA: {
    dot: 'bg-amber-400',
    badge: 'border-amber-400/30 bg-amber-500/10 text-amber-300',
  },
  EXPERIMENTAL: {
    dot: 'bg-rose-400',
    badge: 'border-rose-400/30 bg-rose-500/10 text-rose-300',
  },
};

export const StatusBadge: React.FC<{ status: ProjectStatus }> = ({ status }) => {
  const style = statusStyles[status];

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider uppercase ${style.badge}`}
    >
      <span className="relative flex h-2 w-2">
        {style.pulse && (
          <span
            className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${style.dot}`}
          />
        )}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${style.dot}`} />
      </span>
      {status}
    </span>
  );
};
