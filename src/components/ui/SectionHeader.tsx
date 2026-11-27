import React from 'react';
import { motion } from 'motion/react';
import { EASE_OUT_EXPO, sectionRevealProps } from '../../lib/motion';

interface SectionHeaderProps {
  tag: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  tag,
  title,
  subtitle,
  action,
}) => {
  return (
    <motion.div {...sectionRevealProps} className="mb-12 md:mb-16">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-2.5 flex items-center gap-2 font-mono text-xs tracking-[0.24em] text-[#00d4ff] uppercase">
            <span className="opacity-50">//</span>
            <span>{tag}</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#e8f0ff] sm:text-4xl md:text-5xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#8fa4c8] sm:text-base">
              {subtitle}
            </p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>

      <motion.div
        initial={{ scaleX: 0, opacity: 0.4 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        className="mt-6 h-px w-full origin-left bg-gradient-to-r from-[#00d4ff]/40 via-[#8b5cf6]/25 to-transparent"
      />
    </motion.div>
  );
};
