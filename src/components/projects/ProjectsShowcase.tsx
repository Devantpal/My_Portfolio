import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Github, Search, Server, Sparkles, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { isSafeExternalUrl } from '../../config/env';
import { projectCategories, projectsData } from '../../data/projects';
import { EASE_OUT_EXPO } from '../../lib/motion';
import type { ProjectCategory } from '../../types/portfolio';
import { SectionHeader } from '../ui/SectionHeader';
import { StatusBadge } from '../ui/StatusBadge';
import { TechBadge } from '../ui/TechBadge';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { ProjectCard } from './ProjectCard';

interface ProjectsShowcaseProps {
  showFeaturedSpotlight?: boolean;
  headingTag?: string;
  headingTitle?: string;
  headingSubtitle?: string;
}

export const ProjectsShowcase: React.FC<ProjectsShowcaseProps> = ({
  showFeaturedSpotlight = true,
  headingTag = 'Infrastructure &amp; Systems',
  headingTitle = 'Projects',
  headingSubtitle = 'Focused collection of cloud infrastructure, security, networking, IoT telemetry, and local AI systems.',
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const flagshipProject = useMemo(
    () => projectsData.find((p) => p.id === 'enterprise-cloudshield') ?? projectsData[0],
    []
  );

  const featuredProjects = useMemo(
    () => projectsData.filter((p) => p.featured),
    []
  );

  const moreProjects = useMemo(
    () => projectsData.filter((p) => !p.featured),
    []
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      ALL: projectsData.length,
      INFRASTRUCTURE: 0,
      CLOUD: 0,
      SECURITY: 0,
      NETWORKING: 0,
      IOT: 0,
      AUTOMATION: 0,
      AI: 0,
    };
    for (const p of projectsData) {
      for (const cat of p.categories) {
        counts[cat] += 1;
      }
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projectsData.filter((project) => {
      const matchesCat =
        selectedCategory === 'ALL' || project.categories.includes(selectedCategory);
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.tagline.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q)) ||
        project.categories.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedCategory]);

  const isDefaultAllView = selectedCategory === 'ALL' && searchQuery.trim() === '';

  return (
    <section id="projects" className="relative z-10 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          tag={headingTag}
          title={headingTitle}
          subtitle={headingSubtitle}
          action={
            showFeaturedSpotlight ? (
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 rounded-xl border border-[#00d4ff]/30 bg-[#00d4ff]/10 px-4 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#00d4ff] uppercase transition-all hover:border-[#00d4ff] hover:bg-[#00d4ff]/20"
              >
                <span>Open Full Explorer ({projectsData.length})</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            ) : undefined
          }
        />

        {/* Flagship Infrastructure Spotlight */}
        {showFeaturedSpotlight && flagshipProject && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="mb-14 overflow-hidden rounded-3xl border border-[#00d4ff]/25 bg-gradient-to-br from-[#080d1a] via-[#080d1a]/95 to-[#0d1628]/90 p-6 shadow-[0_24px_80px_rgba(0,212,255,0.08)] sm:p-8"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#00ffcc]/30 bg-[#00ffcc]/10 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#00ffcc] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Primary Infrastructure Showcase · #{flagshipProject.number}</span>
              </div>
              <StatusBadge status={flagshipProject.status} />
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#050810]">
                  {flagshipProject.screenshots?.[0] && (
                    <img
                      src={flagshipProject.screenshots[0]}
                      alt={`${flagshipProject.title} AWS infrastructure architecture`}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                    />
                  )}
                </div>
              </div>

              <div className="lg:col-span-6">
                <h3 className="font-display text-3xl font-extrabold tracking-tight text-[#e8f0ff] sm:text-4xl">
                  {flagshipProject.title}
                </h3>
                <p className="mt-1.5 font-mono text-xs text-[#00d4ff] sm:text-sm">
                  {flagshipProject.tagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#8fa4c8] sm:text-base">
                  {flagshipProject.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {flagshipProject.technologies.map((tech) => (
                    <TechBadge key={tech} name={tech} />
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to={`/projects/${flagshipProject.id}`}
                    className="group inline-flex items-center gap-2 rounded-xl bg-[#00d4ff] px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#050810] uppercase transition-all hover:bg-[#00ffcc]"
                  >
                    <span>Explore Architecture</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>

                  {isSafeExternalUrl(flagshipProject.githubUrl) && (
                    <a
                      href={flagshipProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-[#0d1628] px-4 py-2.5 font-mono text-xs font-medium tracking-wider text-[#e8f0ff] uppercase transition-colors hover:border-[#00d4ff]/50 hover:text-[#00d4ff]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>View Source</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {flagshipProject.architectureFlow && (
              <div className="mt-8">
                <ArchitectureDiagram
                  nodes={flagshipProject.architectureFlow}
                  summary={flagshipProject.architectureSummary}
                />
              </div>
            )}
          </motion.div>
        )}

        {/* Filter Bar + Search */}
        <div className="mb-10 flex flex-col gap-4 rounded-2xl border border-slate-800/80 bg-[#080d1a]/85 p-4 backdrop-blur-md lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1.5"
          >
            {projectCategories.map((category) => {
              const active = selectedCategory === category;
              const count = categoryCounts[category];
              if (category !== 'ALL' && count === 0) return null;

              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-lg px-3 py-1.5 font-mono text-[11px] font-medium tracking-wider uppercase transition-colors ${
                    active
                      ? 'text-[#050810]'
                      : 'border border-slate-800 bg-[#050810]/70 text-[#8fa4c8] hover:border-[#00d4ff]/35 hover:text-[#e8f0ff]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="active-category-pill"
                      transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#00d4ff] to-[#00ffcc]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span>{category}</span>
                    <span className="opacity-75">({count})</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#4b648a]" />
            <input
              type="text"
              role="searchbox"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects, AWS, IoT, security..."
              aria-label="Search projects"
              className="w-full rounded-xl border border-slate-800 bg-[#050810] py-2.5 pr-9 pl-10 font-mono text-xs text-[#e8f0ff] placeholder:text-[#4b648a] focus:border-[#00d4ff] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear project search"
                onClick={() => setSearchQuery('')}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[#7a90b8] hover:text-[#e8f0ff]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Project Sections */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-[#080d1a]/80 p-12 text-center">
            <p className="font-display text-xl font-bold text-[#e8f0ff]">
              No matching projects found
            </p>
            <p className="mt-2 text-sm text-[#8fa4c8]">
              Try clearing your search query or switching back to ALL categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('ALL');
                setSearchQuery('');
              }}
              className="mt-5 rounded-lg border border-[#00d4ff]/40 bg-[#00d4ff]/10 px-4 py-2 font-mono text-xs text-[#00d4ff] uppercase"
            >
              Reset Filters
            </button>
          </div>
        ) : isDefaultAllView ? (
          <div className="space-y-14">
            {/* Main Infrastructure Showcase (4 Featured Projects) */}
            <div>
              <div className="mb-6 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Server className="h-4 w-4 text-[#00d4ff]" />
                  <h3 className="font-mono text-xs font-semibold tracking-[0.2em] text-[#00d4ff] uppercase">
                    Main Infrastructure Showcase ({featuredProjects.length})
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-[#4b648a]">
                  Featured Cloud, Security, IoT &amp; Systems
                </span>
              </div>

              <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <AnimatePresence mode="popLayout">
                  {featuredProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>

            {/* More Projects (3 Additional Projects) */}
            <div>
              <div className="mb-6 flex items-center justify-between gap-3">
                <h3 className="font-mono text-xs font-semibold tracking-[0.2em] text-[#8fa4c8] uppercase">
                  More Projects ({moreProjects.length})
                </h3>
                <span className="font-mono text-[11px] text-[#4b648a]">
                  Automation, Hardware Control &amp; Applications
                </span>
              </div>

              <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {moreProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} compact />
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
};
