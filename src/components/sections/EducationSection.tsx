import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, GraduationCap } from 'lucide-react';
import { educationData } from '../../data/profile';
import { EASE_OUT_EXPO, sectionRevealProps } from '../../lib/motion';
import { SectionHeader } from '../ui/SectionHeader';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="relative z-10 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          tag="Academic Foundation"
          title="Education"
          subtitle="Formal engineering degree in Computer Science & Engineering (Internet of Things)."
        />

        <div className="space-y-4">
          {educationData.map((edu, index) => (
            <motion.div
              key={edu.id}
              {...sectionRevealProps}
              transition={{ duration: 0.45, delay: index * 0.08, ease: EASE_OUT_EXPO }}
              className="group flex flex-col gap-4 rounded-2xl border border-slate-800/85 bg-[#080d1a]/90 p-6 backdrop-blur-md transition-all duration-300 hover:translate-x-1.5 hover:border-violet-400/40 sm:flex-row sm:items-start sm:gap-6"
            >
              <div className="flex items-center gap-3 sm:w-40 sm:shrink-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/10 text-violet-300">
                  {index === 0 ? (
                    <GraduationCap className="h-5 w-5" />
                  ) : (
                    <BookOpen className="h-4 w-4" />
                  )}
                </div>
                <span className="font-mono text-xs font-medium text-[#8fa4c8]">{edu.dates}</span>
              </div>

              <div className="flex-1">
                <h3 className="font-display text-lg font-bold text-[#e8f0ff] sm:text-xl">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm text-[#8fa4c8]">{edu.institution}</p>
                {edu.focus && (
                  <p className="mt-2 font-mono text-xs text-[#00d4ff]/90">{edu.focus}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
