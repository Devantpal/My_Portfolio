import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowRight, Download, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profileData } from '../../data/profile';
import { EASE_OUT_EXPO } from '../../lib/motion';
import { HeroTerminal } from './HeroTerminal';

export const HeroSection: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setCharIndex(profileData.roles[0].length);
      return;
    }

    const currentRole = profileData.roles[roleIndex];
    let timeoutId = 0;

    if (!deleting && charIndex < currentRole.length) {
      timeoutId = window.setTimeout(() => setCharIndex((c) => c + 1), 65);
    } else if (!deleting && charIndex === currentRole.length) {
      timeoutId = window.setTimeout(() => setDeleting(true), 1700);
    } else if (deleting && charIndex > 0) {
      timeoutId = window.setTimeout(() => setCharIndex((c) => c - 1), 36);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % profileData.roles.length);
    }

    return () => window.clearTimeout(timeoutId);
  }, [charIndex, deleting, roleIndex]);

  const typedRole = profileData.roles[roleIndex].slice(0, charIndex);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center px-4 pt-28 pb-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#00ffcc]/25 bg-[#00ffcc]/[0.06] px-4 py-1.5 font-mono text-[11px] tracking-[0.18em] text-[#00ffcc] uppercase"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#00ffcc]" />
            <span>{profileData.availability}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: EASE_OUT_EXPO }}
            className="font-display text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-7xl lg:text-8xl"
          >
            <span className="block bg-gradient-to-r from-[#e8f0ff] via-[#e8f0ff] to-[#00d4ff] bg-clip-text text-transparent">
              Devant
            </span>
            <span
              className="block text-transparent"
              style={{ WebkitTextStroke: '1.5px rgba(0, 212, 255, 0.35)' }}
            >
              Pal
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="mt-5 font-mono text-xs font-semibold tracking-[0.2em] text-[#00d4ff] uppercase sm:text-sm"
          >
            {profileData.headline}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="mt-3 flex min-h-[28px] items-center gap-2 font-mono text-sm text-[#8fa4c8] sm:text-base"
          >
            <span className="text-[#00d4ff]">$</span>
            <span className="text-[#e8f0ff]">{typedRole}</span>
            <span className="inline-block h-5 w-0.5 animate-pulse bg-[#00d4ff]" aria-hidden="true" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: EASE_OUT_EXPO }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-[#8fa4c8] sm:text-lg"
          >
            {profileData.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.23, ease: EASE_OUT_EXPO }}
            className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-800/80 bg-[#080d1a]/80 px-3.5 py-1.5 font-mono text-xs text-[#a6badc]"
          >
            <span className="text-[#00ffcc]">Track:</span>
            <span>{profileData.trajectory}</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26, ease: EASE_OUT_EXPO }}
            className="mt-8 flex flex-wrap gap-3.5"
          >
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-[#00d4ff] px-6 py-3.5 font-mono text-xs font-semibold tracking-wider text-[#050810] uppercase shadow-[0_0_32px_rgba(0,212,255,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#00ffcc] hover:shadow-[0_0_40px_rgba(0,255,204,0.38)]"
            >
              <Layers className="h-4 w-4" />
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <a
              href="#downloads"
              className="group inline-flex items-center gap-2 rounded-xl border border-[#00ffcc]/35 bg-[#00ffcc]/10 px-5 py-3.5 font-mono text-xs font-semibold tracking-wider text-[#00ffcc] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00ffcc] hover:bg-[#00ffcc]/15"
            >
              <Download className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              <span>Apps &amp; APKs</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-[#080d1a]/70 px-5 py-3.5 font-mono text-xs font-semibold tracking-wider text-[#e8f0ff] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00d4ff]/50 hover:text-[#00d4ff]"
            >
              <span>Get In Touch</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.34, ease: EASE_OUT_EXPO }}
            className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {profileData.stats.map((stat) => (
              <div
                key={stat.label}
                className="group rounded-xl border border-slate-800/80 bg-[#080d1a]/85 p-4 backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-[#00d4ff]/35"
              >
                <div className="font-display text-2xl font-extrabold text-[#00d4ff] sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 font-mono text-[10px] tracking-wider text-[#e8f0ff] uppercase">
                  {stat.label}
                </div>
                <div className="mt-0.5 text-[11px] text-[#4b648a]">{stat.detail}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT_EXPO }}
          className="lg:col-span-5"
        >
          <HeroTerminal />
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 font-mono text-[10px] tracking-[0.25em] text-[#4b648a] uppercase transition-colors hover:text-[#00d4ff] sm:flex"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </a>
    </section>
  );
};
