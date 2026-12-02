import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  Lock,
  Smartphone,
  Wrench,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ArchitectureDiagram } from '../components/projects/ArchitectureDiagram';
import { DownloadButton } from '../components/ui/DownloadButton';
import { StatusBadge } from '../components/ui/StatusBadge';
import { TechBadge } from '../components/ui/TechBadge';
import { isSafeExternalUrl } from '../config/env';
import { projectsData } from '../data/projects';
import { EASE_OUT_EXPO, pageVariants, sectionRevealProps } from '../lib/motion';

export const ProjectDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const projectIndex = projectsData.findIndex((p) => p.id === id);
  const project = projectIndex >= 0 ? projectsData[projectIndex] : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0 });
    document.title = project
      ? `${project.title} — Devant Pal | Project Architecture`
      : 'Project Not Found — Devant Pal';
  }, [project]);

  if (!project) {
    return (
      <motion.section
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 pt-28 text-center"
      >
        <h1 className="font-display text-3xl font-bold text-[#e8f0ff]">Project Not Found</h1>
        <p className="mt-3 text-sm text-[#8fa4c8]">
          The requested project entry does not exist in the portfolio catalog.
        </p>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#00d4ff] px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[#050810] uppercase"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>
      </motion.section>
    );
  }

  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const nextProject = projectsData[(projectIndex + 1) % projectsData.length];
  const hasLive = isSafeExternalUrl(project.liveUrl);
  const hasGithub = isSafeExternalUrl(project.githubUrl);
  const hasDocs = isSafeExternalUrl(project.docsUrl);

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="relative z-10 px-4 pt-28 pb-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Top Back Navigation */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#8fa4c8] uppercase transition-colors hover:text-[#00d4ff]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Projects</span>
          </Link>

          <span className="font-mono text-xs text-[#4b648a]">
            PROJECT #{project.number} · {project.categories.join(' / ')}
          </span>
        </div>

        {/* Project Hero */}
        <div className="relative overflow-hidden rounded-3xl border border-[#00d4ff]/25 bg-gradient-to-br from-[#080d1a] via-[#080d1a]/95 to-[#0d1628] p-6 shadow-[0_24px_80px_rgba(0,212,255,0.08)] sm:p-10">
          <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-45" />
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#00d4ff]/10 blur-[90px]" />

          <div className="relative z-10">
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <StatusBadge status={project.status} />
              {project.isMobileApp && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/35 bg-violet-500/10 px-3 py-1 font-mono text-[10px] tracking-wider text-violet-300 uppercase">
                  <Smartphone className="h-3 w-3" />
                  Mobile Application
                </span>
              )}
              {project.relationBadge && (
                <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 font-mono text-[10px] text-amber-300">
                  {project.relationBadge}
                </span>
              )}
            </div>

            <div className="font-mono text-xs tracking-[0.2em] text-[#00d4ff] uppercase">
              {project.categories.join(' · ')}
            </div>

            <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-[#e8f0ff] sm:text-5xl md:text-6xl">
              {project.title}
            </h1>

            <p className="mt-3 max-w-3xl text-base text-[#00ffcc]/90 sm:text-lg">
              {project.tagline}
            </p>

            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#8fa4c8] sm:text-base">
              {project.description}
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-7 flex flex-wrap gap-3">
              {hasLive && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#00d4ff] px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[#050810] uppercase transition-all hover:bg-[#00ffcc]"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Open Live Website</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}

              {hasGithub && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#0d1628] px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[#e8f0ff] uppercase transition-colors hover:border-[#00d4ff]/50 hover:text-[#00d4ff]"
                >
                  <Github className="h-4 w-4" />
                  <span>View Source</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}

              {hasDocs && (
                <a
                  href={project.docsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#0d1628] px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[#e8f0ff] uppercase transition-colors hover:border-[#00d4ff]/50 hover:text-[#00d4ff]"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Documentation</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}

              {project.download ? (
                project.download.betaTesting ? (
                  <>
                    <DownloadButton
                      title={`${project.title} Production`}
                      download={project.download}
                      label="Download Main APK"
                      variant="primary"
                      className="px-5 py-3"
                    />
                    <DownloadButton
                      title={`${project.title} Beta Testing`}
                      download={project.download.betaTesting}
                      label="Download Testing APK"
                      variant="secondary"
                      className="px-5 py-3"
                    />
                  </>
                ) : (
                  <DownloadButton
                    title={project.title}
                    download={project.download}
                    label="Download APK"
                    className="px-5 py-3"
                  />
                )
              ) : (
                project.isMobileApp && (
                  <span
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700/70 bg-[#0d1628]/70 px-5 py-3 font-mono text-xs font-medium tracking-wider text-[#7a90b8] uppercase"
                    title="Production APK is currently in development."
                  >
                    APK Coming Soon
                  </span>
                )
              )}

              {project.extraLinks?.map((extra) =>
                isSafeExternalUrl(extra.url) ? (
                  <a
                    key={extra.url}
                    href={extra.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#050810]/80 px-4 py-3 font-mono text-xs text-[#8fa4c8] uppercase transition-colors hover:border-[#00d4ff]/40 hover:text-[#00d4ff]"
                  >
                    <span>{extra.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : null
              )}
            </div>

            {/* Tech Stack */}
            <div className="mt-8 border-t border-slate-800/80 pt-6">
              <div className="mb-3 font-mono text-[11px] tracking-[0.2em] text-[#7a90b8] uppercase">
                Technology Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <TechBadge key={tech} name={tech} size="md" />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* APK Build Details Card (if applicable) */}
        {project.download && (
          <motion.div
            {...sectionRevealProps}
            className="mt-8 rounded-2xl border border-[#00ffcc]/25 bg-[#080d1a]/90 p-6"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="font-mono text-xs tracking-wider text-[#00ffcc] uppercase">
                  {project.download.betaTesting
                    ? 'Main Release · Production APK'
                    : 'Application Package Metadata'}
                </div>
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-[#8fa4c8]">
                  <span>Platform: {project.download.platform}</span>
                  <span>Format: {project.download.format}</span>
                  <span>Version: v{project.download.version}</span>
                  <span>Size: {project.download.size}</span>
                  <span>Build: {project.download.buildType}</span>
                </div>
                {project.download.notes && (
                  <p className="mt-2 text-xs text-[#7a90b8]">{project.download.notes}</p>
                )}
              </div>

              <DownloadButton
                title={
                  project.download.betaTesting
                    ? `${project.title} Production`
                    : project.title
                }
                download={project.download}
                label={
                  project.download.betaTesting
                    ? 'Download Main APK'
                    : `Download ${project.download.format}`
                }
              />
            </div>

            {project.download.betaTesting && (
              <div className="mt-5 flex flex-col gap-4 border-t border-slate-800/80 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="font-mono text-xs tracking-wider text-amber-300 uppercase">
                    Beta Testing · Testing APK
                  </div>
                  <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-[#8fa4c8]">
                    <span>Platform: {project.download.betaTesting.platform}</span>
                    <span>Format: {project.download.betaTesting.format}</span>
                    <span>Version: v{project.download.betaTesting.version}</span>
                    <span>Size: {project.download.betaTesting.size}</span>
                    <span>Build: {project.download.betaTesting.buildType}</span>
                  </div>
                  {project.download.betaTesting.notes && (
                    <p className="mt-2 text-xs text-[#7a90b8]">
                      {project.download.betaTesting.notes}
                    </p>
                  )}
                </div>

                <DownloadButton
                  title={`${project.title} Beta Testing`}
                  download={project.download.betaTesting}
                  label="Download Testing APK"
                  variant="secondary"
                />
              </div>
            )}
          </motion.div>
        )}

        {/* Screenshots Gallery */}
        {project.screenshots && project.screenshots.length > 0 && (
          <motion.section {...sectionRevealProps} className="mt-10">
            <h2 className="mb-4 font-display text-2xl font-bold text-[#e8f0ff]">
              Visual Preview &amp; Screenshots
            </h2>
            <div
              className={`grid gap-5 ${
                project.screenshots.length > 1 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {project.screenshots.map((src, idx) =>
                failedImages[src] ? null : (
                  <div
                    key={src}
                    className="overflow-hidden rounded-2xl border border-slate-800/85 bg-[#050810] p-4"
                  >
                    <img
                      src={src}
                      alt={
                        project.screenshots && project.screenshots.length > 1
                          ? `${project.title} logo ${idx + 1}`
                          : `${project.title} logo`
                      }
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [src]: true }))
                      }
                      className="mx-auto max-h-[380px] w-full object-contain transition-transform duration-500 hover:scale-[1.02]"
                    />
                  </div>
                )
              )}
            </div>
          </motion.section>
        )}

        {/* Overview + Problem / Solution */}
        <motion.section {...sectionRevealProps} className="mt-10 space-y-6">
          <div className="rounded-2xl border border-slate-800/85 bg-[#080d1a]/90 p-6 sm:p-8">
            <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-wider text-[#00d4ff] uppercase">
              <Layers className="h-4 w-4" />
              <span>Overview</span>
            </div>
            <p className="text-sm leading-relaxed text-[#8fa4c8] sm:text-base">
              {project.details.overview}
            </p>
          </div>

          {(project.details.problem || project.details.solution) && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.details.problem && (
                <div className="rounded-2xl border border-slate-800/85 bg-[#080d1a]/90 p-6">
                  <div className="mb-2.5 font-mono text-xs tracking-wider text-rose-300 uppercase">
                    Problem Statement
                  </div>
                  <p className="text-sm leading-relaxed text-[#8fa4c8]">
                    {project.details.problem}
                  </p>
                </div>
              )}

              {project.details.solution && (
                <div className="rounded-2xl border border-slate-800/85 bg-[#080d1a]/90 p-6">
                  <div className="mb-2.5 font-mono text-xs tracking-wider text-[#00ffcc] uppercase">
                    Engineering Solution
                  </div>
                  <p className="text-sm leading-relaxed text-[#8fa4c8]">
                    {project.details.solution}
                  </p>
                </div>
              )}
            </div>
          )}
        </motion.section>

        {/* Architecture Flow */}
        {project.architectureFlow && (
          <motion.section {...sectionRevealProps} className="mt-10">
            <ArchitectureDiagram
              nodes={project.architectureFlow}
              summary={project.architectureSummary}
            />
          </motion.section>
        )}

        {/* Key Features */}
        <motion.section {...sectionRevealProps} className="mt-10">
          <div className="rounded-2xl border border-slate-800/85 bg-[#080d1a]/90 p-6 sm:p-8">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-wider text-[#00d4ff] uppercase">
              <Cpu className="h-4 w-4" />
              <span>Key Implemented Features</span>
            </div>
            <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {project.features.map((feat, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-800/70 bg-[#050810]/65 p-3.5 text-sm text-[#8fa4c8]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00ffcc]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.section>

        {/* Security, Development, Challenges, Result */}
        <motion.section
          {...sectionRevealProps}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {project.details.security && project.details.security.length > 0 && (
            <div className="rounded-2xl border border-slate-800/85 bg-[#080d1a]/90 p-6">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-wider text-amber-300 uppercase">
                <Lock className="h-4 w-4" />
                <span>Security Design</span>
              </div>
              <ul className="space-y-2.5 text-sm text-[#8fa4c8]">
                {project.details.security.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.details.development && project.details.development.length > 0 && (
            <div className="rounded-2xl border border-slate-800/85 bg-[#080d1a]/90 p-6">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-wider text-violet-300 uppercase">
                <Wrench className="h-4 w-4" />
                <span>Development &amp; Tooling</span>
              </div>
              <ul className="space-y-2.5 text-sm text-[#8fa4c8]">
                {project.details.development.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.details.challenges && project.details.challenges.length > 0 && (
            <div className="rounded-2xl border border-slate-800/85 bg-[#080d1a]/90 p-6">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-wider text-rose-300 uppercase">
                <AlertTriangle className="h-4 w-4" />
                <span>Engineering Challenges</span>
              </div>
              <ul className="space-y-2.5 text-sm text-[#8fa4c8]">
                {project.details.challenges.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.details.result && (
            <div className="rounded-2xl border border-slate-800/85 bg-[#080d1a]/90 p-6">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-wider text-[#00ffcc] uppercase">
                <CheckCircle2 className="h-4 w-4" />
                <span>Current Status &amp; Outcome</span>
              </div>
              <p className="text-sm leading-relaxed text-[#8fa4c8]">{project.details.result}</p>
            </div>
          )}
        </motion.section>

        {/* Next Project Footer */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-800/85 bg-[#080d1a]/90 p-6 sm:flex-row sm:items-center">
          <div>
            <div className="font-mono text-[10px] tracking-widest text-[#4b648a] uppercase">
              Next Project
            </div>
            <div className="mt-1 font-display text-xl font-bold text-[#e8f0ff]">
              {nextProject.number}. {nextProject.title}
            </div>
          </div>

          <Link
            to={`/projects/${nextProject.id}`}
            className="group inline-flex items-center gap-2 rounded-xl border border-[#00d4ff]/35 bg-[#00d4ff]/10 px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#00d4ff] uppercase transition-colors hover:border-[#00d4ff] hover:bg-[#00d4ff]/20"
          >
            <span>Inspect Next</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
