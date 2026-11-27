import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProjectsShowcase } from '../components/projects/ProjectsShowcase';
import { pageVariants } from '../lib/motion';

export const ProjectsPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0 });
    document.title = 'Projects — Devant Pal | IT Operations & Cloud Infrastructure';
  }, []);

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="pt-20"
    >
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#8fa4c8] uppercase transition-colors hover:text-[#00d4ff]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>
      </div>

      <ProjectsShowcase
        showFeaturedSpotlight={false}
        headingTag="Infrastructure &amp; Systems"
        headingTitle="My Projects"
        headingSubtitle="7 focused engineering builds spanning AWS cloud infrastructure, security, networking, IoT telemetry, automation, and local AI."
      />
    </motion.div>
  );
};
