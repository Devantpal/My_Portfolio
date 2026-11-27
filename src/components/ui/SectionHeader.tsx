import React from 'react';
import { motion } from 'motion/react';
import { sectionRevealProps } from '../../lib/motion';

interface SectionHeaderProps {
  tag?: string;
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
    <motion.div {...sectionRevealProps} className="mb-10 md:mb-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          {tag && (
            <div className="mb-2 font-mono text-[11px] tracking-[0.2em] text-[#00d4ff]/80 uppercase">
              {tag}
            </div>
          )}
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#e8f0ff] sm:text-3xl md:text-4xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2.5 max-w-[65ch] text-sm leading-relaxed text-[#8fa4c8] sm:text-base">
              {subtitle}
            </p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </motion.div>
  );
};
