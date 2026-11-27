import React from 'react';
import { motion } from 'motion/react';
import { experienceData } from '../../data/profile';
import { EASE_OUT_EXPO, sectionRevealProps } from '../../lib/motion';
import { SectionHeader } from '../ui/SectionHeader';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="relative z-10 px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-[1160px]">
        <SectionHeader title="Experience" />

        <div className="relative space-y-10 border-l border-white/[0.08] pl-6 sm:pl-8">
          {experienceData.map((exp, index) => (
            <motion.article
              key={exp.id}
              {...sectionRevealProps}
              transition={{ duration: 0.45, delay: index * 0.06, ease: EASE_OUT_EXPO }}
              className="relative"
            >
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[29px] h-2.5 w-2.5 rounded-full border border-[#00d4ff] bg-[#050810] sm:-left-[37px]"
              />

              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#e8f0ff] sm:text-xl">
                    {exp.role}
                  </h3>
                  <div className="mt-0.5 text-sm font-medium text-[#00d4ff]">{exp.company}</div>
                </div>
                <div className="font-mono text-xs text-[#647aa0] sm:text-right">
                  {exp.dates}
                  <span className="mx-1.5">·</span>
                  <span>{exp.location}</span>
                </div>
              </div>

              <ul className="mt-3.5 max-w-[68ch] space-y-2">
                {exp.bullets.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#8fa4c8]"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#4b648a]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
