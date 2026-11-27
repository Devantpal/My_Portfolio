import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Briefcase, Calendar, ChevronDown, MapPin } from 'lucide-react';
import { experienceData } from '../../data/profile';
import { EASE_OUT_EXPO, sectionRevealProps } from '../../lib/motion';
import { SectionHeader } from '../ui/SectionHeader';

export const ExperienceSection: React.FC = () => {
  const [openId, setOpenId] = useState<string>(experienceData[0]?.id ?? '');

  return (
    <section id="experience" className="relative z-10 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          tag="Work &amp; Lab History"
          title="Experience"
          subtitle="Production operations internship and hands-on AWS, Linux, and networking lab work."
        />

        <div className="relative pl-8 sm:pl-12">
          {/* Animated timeline rail */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
            className="absolute top-2 bottom-2 left-3 w-px origin-top bg-gradient-to-b from-[#00d4ff] via-[#8b5cf6]/50 to-transparent sm:left-5"
          />

          <div className="space-y-6">
            {experienceData.map((exp, index) => {
              const isOpen = openId === exp.id;

              return (
                <motion.div
                  key={exp.id}
                  {...sectionRevealProps}
                  transition={{ duration: 0.5, delay: index * 0.08, ease: EASE_OUT_EXPO }}
                  className="relative"
                >
                  <div
                    className={`absolute top-6 -left-8 flex h-6 w-6 items-center justify-center rounded-full border-2 bg-[#050810] transition-all sm:-left-12 sm:h-7 sm:w-7 ${
                      isOpen
                        ? 'border-[#00ffcc] shadow-[0_0_14px_rgba(0,255,204,0.45)]'
                        : 'border-[#00d4ff]/60'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isOpen ? 'bg-[#00ffcc]' : 'bg-[#00d4ff]'
                      }`}
                    />
                  </div>

                  <div
                    className={`overflow-hidden rounded-2xl border bg-[#080d1a]/90 backdrop-blur-md transition-colors duration-300 ${
                      isOpen ? 'border-[#00d4ff]/40' : 'border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? '' : exp.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-4 p-6 text-left"
                    >
                      <div>
                        <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#00d4ff] uppercase">
                          <Briefcase className="h-3.5 w-3.5" />
                          <span>{exp.company}</span>
                        </div>
                        <h3 className="mt-1.5 font-display text-xl font-bold text-[#e8f0ff] sm:text-2xl">
                          {exp.role}
                        </h3>
                        <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-xs text-[#7a90b8]">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-[#00d4ff]/70" />
                            {exp.dates}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-[#00d4ff]/70" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-transform duration-300 ${
                          isOpen
                            ? 'rotate-180 border-[#00d4ff]/40 bg-[#00d4ff]/10 text-[#00d4ff]'
                            : 'border-slate-700 text-[#7a90b8]'
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-slate-800/70 px-6 pt-5 pb-6">
                            {exp.highlights && (
                              <div className="mb-4 flex flex-wrap gap-2">
                                {exp.highlights.map((chip) => (
                                  <span
                                    key={chip}
                                    className="rounded-full border border-[#00ffcc]/25 bg-[#00ffcc]/10 px-3 py-1 font-mono text-[11px] text-[#00ffcc]"
                                  >
                                    {chip}
                                  </span>
                                ))}
                              </div>
                            )}

                            <ul className="space-y-2.5">
                              {exp.bullets.map((bullet, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#8fa4c8]"
                                >
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00d4ff]" />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
