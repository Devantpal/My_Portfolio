import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  ExternalLink,
  Github,
  Smartphone,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { isSafeExternalUrl } from '../../config/env';
import { EASE_OUT_EXPO } from '../../lib/motion';
import type { Project } from '../../types/portfolio';
import { DownloadButton } from '../ui/DownloadButton';
import { StatusBadge } from '../ui/StatusBadge';
import { TechBadge } from '../ui/TechBadge';

interface ProjectCardProps {
  project: Project;
  compact?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, compact = false }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, visible: false });
  const [imgFailed, setImgFailed] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      visible: true,
    });
  };

  const hasLive = isSafeExternalUrl(project.liveUrl);
  const hasGithub = isSafeExternalUrl(project.githubUrl);
  const previewImage = !imgFailed ? project.screenshots?.[0] : undefined;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
      ref={cardRef}
      data-cursor="card"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((s) => ({ ...s, visible: false }))}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-800/85 bg-[#080d1a]/92 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#00d4ff]/45 hover:shadow-[0_24px_70px_rgba(0,212,255,0.1)]"
    >
      {/* Cursor-following subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.visible ? 1 : 0,
          background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, rgba(0, 212, 255, 0.11), transparent 65%)`,
        }}
      />

      {/* Preview Visual */}
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-800/80 bg-[#050810]">
        {previewImage ? (
          <img
            src={previewImage}
            alt={`${project.title} preview`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div className="tech-grid-bg flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#00d4ff]/30 bg-[#00d4ff]/10 text-[#00d4ff] transition-transform duration-300 group-hover:scale-110">
              {project.isMobileApp ? (
                <Smartphone className="h-6 w-6" />
              ) : (
                <Cpu className="h-6 w-6" />
              )}
            </div>
            <span className="mt-3 font-mono text-[11px] tracking-widest text-[#7a90b8] uppercase">
              {project.categories.join(' · ')}
            </span>
          </div>
        )}

        {/* Gradient overlay & top scrim for crisp badge contrast over light thumbnails */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080d1a] via-[#080d1a]/25 to-[#050810]/75 opacity-90 transition-opacity duration-300 group-hover:opacity-95" />

        {/* Top badges */}
        <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-full bg-[#050810]/80 backdrop-blur-md">
              <StatusBadge status={project.status} />
            </span>
            {project.isMobileApp && (
              <span className="inline-flex items-center gap-1 rounded-full border border-violet-400/35 bg-[#050810]/85 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-violet-300 uppercase backdrop-blur-md">
                <Smartphone className="h-3 w-3" />
                Mobile App
              </span>
            )}
          </div>

          <span className="font-display text-2xl font-extrabold tracking-tighter text-[#e8f0ff]/25 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-[#00d4ff]/65">
            {project.number}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-2 flex flex-wrap gap-1.5">
          {project.categories.map((cat) => (
            <span
              key={cat}
              className="rounded border border-[#00d4ff]/20 bg-[#00d4ff]/[0.07] px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#00d4ff] uppercase"
            >
              {cat}
            </span>
          ))}
        </div>

        <h3 className="font-display text-xl font-bold tracking-tight text-[#e8f0ff] transition-colors duration-200 group-hover:text-[#00d4ff] sm:text-2xl">
          <Link to={`/projects/${project.id}`} className="focus:outline-none">
            {project.title}
          </Link>
        </h3>

        <p className="mt-1 font-mono text-[11px] text-[#00ffcc]/90">{project.tagline}</p>

        {project.relationBadge && (
          <div className="mt-2.5 inline-flex w-fit items-center rounded-full border border-amber-400/25 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] text-amber-300">
            {project.relationBadge}
          </div>
        )}

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#8fa4c8]">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {(compact ? project.technologies.slice(0, 5) : project.technologies.slice(0, 6)).map(
            (tech) => (
              <TechBadge key={tech} name={tech} />
            )
          )}
          {project.technologies.length > (compact ? 5 : 6) && (
            <span className="rounded-md border border-slate-800 bg-[#0d1628]/70 px-2 py-1 font-mono text-[10px] text-[#7a90b8]">
              +{project.technologies.length - (compact ? 5 : 6)}
            </span>
          )}
        </div>

        {/* APK Metadata (only if mobile app download info exists) */}
        {project.download && (
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-slate-800/80 bg-[#050810]/70 px-3 py-2 font-mono text-[10px] text-[#8fa4c8]">
            <span className="text-[#00ffcc]">{project.download.platform}</span>
            <span>·</span>
            <span>{project.download.format}</span>
            <span>·</span>
            <span>v{project.download.version}</span>
            <span>·</span>
            <span>{project.download.size}</span>
          </div>
        )}

        {/* Action Buttons — strictly conditional on real available resources */}
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-5 border-t border-slate-800/70">
          <Link
            to={`/projects/${project.id}`}
            className="group/btn inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#00d4ff]/35 bg-[#00d4ff]/10 px-3 py-2 font-mono text-[11px] font-semibold tracking-wider text-[#00d4ff] uppercase transition-all hover:border-[#00d4ff] hover:bg-[#00d4ff]/20"
          >
            <span>View Project</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
          </Link>

          {hasLive && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/live inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#0d1628]/80 px-3 py-2 font-mono text-[11px] font-medium tracking-wider text-[#e8f0ff] uppercase transition-all hover:border-[#00ffcc]/50 hover:text-[#00ffcc]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live Website</span>
              <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5" />
            </a>
          )}

          {hasGithub && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/gh inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#0d1628]/80 px-3 py-2 font-mono text-[11px] font-medium tracking-wider text-[#8fa4c8] uppercase transition-all hover:border-slate-500 hover:text-[#e8f0ff]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Source Code</span>
              <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5" />
            </a>
          )}

          {project.download ? (
            <DownloadButton
              title={project.title}
              download={project.download}
              label="Download APK"
              className="px-3 py-2 text-[11px]"
            />
          ) : (
            project.isMobileApp && (
              <span
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700/70 bg-[#0d1628]/70 px-3 py-2 font-mono text-[11px] font-medium tracking-wider text-[#7a90b8] uppercase"
                title="Production APK is currently in development."
              >
                APK Coming Soon
              </span>
            )
          )}
        </div>
      </div>
    </motion.article>
  );
};
