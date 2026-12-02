import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Cpu, ExternalLink, Github, Smartphone } from 'lucide-react';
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
  const [imgFailed, setImgFailed] = useState(false);

  const hasLive = isSafeExternalUrl(project.liveUrl);
  const hasGithub = isSafeExternalUrl(project.githubUrl);
  const previewImage = !imgFailed ? project.screenshots?.[0] : undefined;
  const maxTags = compact ? 3 : 4;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#080d1a]/75 transition-all duration-200 hover:-translate-y-[3px] hover:border-[#00d4ff]/35"
    >
      {/* 16:9 Visual Preview */}
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.06] bg-[#050810]">
        {previewImage ? (
          <img
            src={previewImage}
            alt={`${project.title} logo`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-contain p-2 transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div className="tech-grid-bg flex h-full w-full flex-col items-center justify-center p-6 text-center opacity-80">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#00d4ff]">
              {project.isMobileApp ? (
                <Smartphone className="h-5 w-5" />
              ) : (
                <Cpu className="h-5 w-5" />
              )}
            </div>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080d1a]/80 via-transparent to-[#050810]/55" />

        <div className="absolute top-3 left-3">
          <span className="inline-flex rounded-full bg-[#050810]/80 backdrop-blur-sm">
            <StatusBadge status={project.status} />
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="font-display text-lg font-semibold tracking-tight text-[#e8f0ff] transition-colors duration-200 group-hover:text-[#00d4ff] sm:text-xl">
          <Link to={`/projects/${project.id}`} className="focus:outline-none">
            {project.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#8fa4c8]">
          {project.description}
        </p>

        {/* 3-4 Technology Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, maxTags).map((tech) => (
            <TechBadge key={tech} name={tech} />
          ))}
        </div>

        {/* Actions */}
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
          <Link
            to={`/projects/${project.id}`}
            className="group/btn inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#00d4ff]/30 bg-[#00d4ff]/10 px-3 py-1.5 font-mono text-[11px] font-medium text-[#00d4ff] transition-colors hover:border-[#00d4ff] hover:bg-[#00d4ff]/15"
          >
            <span>View Project</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
          </Link>

          {hasLive && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-white/10 px-3 py-1.5 font-mono text-[11px] text-[#e8f0ff] transition-colors hover:border-white/25 hover:text-[#00d4ff]"
            >
              <ExternalLink className="h-3 w-3" />
              <span>Live</span>
            </a>
          )}

          {hasGithub && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-white/10 px-3 py-1.5 font-mono text-[11px] text-[#8fa4c8] transition-colors hover:border-white/25 hover:text-[#e8f0ff]"
            >
              <Github className="h-3 w-3" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          )}

          {project.download ? (
            <DownloadButton
              title={project.title}
              download={project.download}
              label="Download APK"
              className="min-h-[38px] px-3 py-1.5 text-[11px]"
            />
          ) : (
            project.isMobileApp && (
              <span
                className="inline-flex min-h-[38px] items-center rounded-lg border border-white/[0.08] px-3 py-1.5 font-mono text-[11px] text-[#7a90b8]"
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
