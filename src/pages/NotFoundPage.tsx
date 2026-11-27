import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { pageVariants } from '../lib/motion';

export const NotFoundPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0 });
    document.title = 'Page Not Found — Devant Pal';
  }, []);

  return (
    <motion.section
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="mx-auto flex min-h-[75vh] max-w-3xl flex-col items-center justify-center px-4 pt-28 pb-16 text-center"
    >
      <span className="rounded-full border border-[#00d4ff]/30 bg-[#00d4ff]/10 px-3.5 py-1 font-mono text-xs tracking-widest text-[#00d4ff] uppercase">
        404 · Route Not Found
      </span>
      <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[#e8f0ff] sm:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#8fa4c8] sm:text-base">
        The requested route does not exist on this portfolio. Return to the main overview or browse the 7 public engineering projects.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[#00d4ff] px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[#050810] uppercase transition-colors hover:bg-[#00ffcc]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#080d1a] px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[#e8f0ff] uppercase transition-colors hover:border-[#00d4ff]/50 hover:text-[#00d4ff]"
        >
          <Layers className="h-4 w-4" />
          <span>Explore Projects</span>
        </Link>
      </div>
    </motion.section>
  );
};
