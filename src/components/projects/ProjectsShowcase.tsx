import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projectCategories, projectsData } from '../../data/projects';
import { EASE_OUT_EXPO } from '../../lib/motion';
import type { ProjectCategory } from '../../types/portfolio';
import { SectionHeader } from '../ui/SectionHeader';
import { ProjectCard } from './ProjectCard';

interface ProjectsShowcaseProps {
  showFeaturedSpotlight?: boolean;
  headingTag?: string;
  headingTitle?: string;
  headingSubtitle?: string;
}

export const ProjectsShowcase: React.FC<ProjectsShowcaseProps> = ({
  showFeaturedSpotlight = false,
  headingTitle = 'Projects',
  headingSubtitle = 'Selected infrastructure, cloud security, networking, IoT, and systems builds.',
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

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
    <section id="projects" className="relative z-10 px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-[1160px]">
        <SectionHeader
          title={headingTitle}
          subtitle={headingSubtitle}
          action={
            !showFeaturedSpotlight ? (
              <Link
                to="/projects"
                className="group inline-flex items-center gap-1.5 font-mono text-xs text-[#00d4ff] transition-colors hover:text-[#e8f0ff]"
              >
                <span>All Projects ({projectsData.length})</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            ) : undefined
          }
        />

        {/* Minimal Segmented Filter Pills + Search */}
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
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
                  className={`relative rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wider uppercase transition-colors ${
                    active
                      ? 'text-[#050810]'
                      : 'border border-white/10 text-[#8fa4c8] hover:border-[#00d4ff]/35 hover:text-[#e8f0ff]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="active-category-pill"
                      transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                      className="absolute inset-0 rounded-full bg-[#00d4ff]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#4b648a]" />
            <input
              type="text"
              role="searchbox"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              aria-label="Search projects"
              className="w-full rounded-lg border border-white/10 bg-[#080d1a]/80 py-2 pr-9 pl-9 text-sm text-[#e8f0ff] placeholder:text-[#4b648a] focus:border-[#00d4ff] focus:outline-none"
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

        {/* Project Grids */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-xl border border-white/[0.08] bg-[#080d1a]/60 p-10 text-center">
            <p className="font-display text-lg font-semibold text-[#e8f0ff]">
              No matching projects found
            </p>
            <p className="mt-1.5 text-sm text-[#8fa4c8]">
              Try clearing your search query or switching back to ALL.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('ALL');
                setSearchQuery('');
              }}
              className="mt-4 rounded-lg border border-[#00d4ff]/35 bg-[#00d4ff]/10 px-4 py-2 font-mono text-xs text-[#00d4ff] uppercase"
            >
              Reset Filters
            </button>
          </div>
        ) : isDefaultAllView ? (
          <div className="space-y-14">
            <div>
              <h3 className="mb-5 font-mono text-xs font-medium tracking-[0.18em] text-[#8fa4c8] uppercase">
                Main Infrastructure Showcase ({featuredProjects.length})
              </h3>
              <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <AnimatePresence mode="popLayout">
                  {featuredProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>

            <div>
              <h3 className="mb-5 font-mono text-xs font-medium tracking-[0.18em] text-[#8fa4c8] uppercase">
                More Projects ({moreProjects.length})
              </h3>
              <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <AnimatePresence mode="popLayout">
                  {moreProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} compact />
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2">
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
