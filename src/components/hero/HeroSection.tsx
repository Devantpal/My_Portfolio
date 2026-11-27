import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profileData } from '../../data/profile';
import { EASE_OUT_EXPO } from '../../lib/motion';
import { HeroTerminal } from './HeroTerminal';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative flex min-h-[88vh] items-center px-5 pt-28 pb-16 sm:px-6 lg:px-8 lg:pt-32 lg:pb-24"
    >
      <div className="mx-auto grid w-full max-w-[1160px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
            className="font-mono text-xs tracking-[0.18em] text-[#00d4ff] uppercase"
          >
            {profileData.headline}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="mt-4 font-display font-bold tracking-tight text-[#e8f0ff]"
            style={{ fontSize: 'clamp(2.75rem, 6.2vw, 4.75rem)', lineHeight: 1.04 }}
          >
            Hi, I&apos;m Devant Pal.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#8fa4c8] sm:text-lg"
          >
            {profileData.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24, ease: EASE_OUT_EXPO }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-[#00d4ff] px-5 py-3 text-sm font-medium text-[#050810] transition-colors duration-200 hover:bg-[#38e0ff]"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            <a
              href="#contact"
              className="inline-flex items-center rounded-lg border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-[#e8f0ff] transition-colors duration-200 hover:border-[#00d4ff]/45 hover:text-[#00d4ff]"
            >
              Contact Me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.32, ease: EASE_OUT_EXPO }}
            className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#647aa0]"
          >
            <span>{profileData.location}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#8fa4c8]">{profileData.availability}</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: EASE_OUT_EXPO }}
          className="lg:col-span-5"
        >
          <HeroTerminal />
        </motion.div>
      </div>
    </section>
  );
};
