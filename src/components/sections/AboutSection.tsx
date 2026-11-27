import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { profileData } from '../../data/profile';
import { sectionRevealProps } from '../../lib/motion';
import { SectionHeader } from '../ui/SectionHeader';

const CAREER_TRACK = ['IT Operations', 'Cloud & DevOps', 'Security'];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative z-10 px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-[1160px]">
        <SectionHeader title="About" />

        <motion.div {...sectionRevealProps} className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-4 text-base leading-relaxed text-[#8fa4c8] lg:col-span-7">
            <p className="max-w-[65ch]">{profileData.aboutParagraphs[0]}</p>
            <p className="max-w-[65ch]">{profileData.aboutParagraphs[1]}</p>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-white/[0.07] lg:pl-8">
            <div className="font-mono text-xs tracking-wider text-[#647aa0] uppercase">
              Career Direction
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {CAREER_TRACK.map((stage, idx) => (
                <React.Fragment key={stage}>
                  <span
                    className={`rounded-lg border px-3 py-1.5 text-sm font-medium ${
                      idx === 0
                        ? 'border-[#00d4ff]/40 bg-[#00d4ff]/10 text-[#00d4ff]'
                        : 'border-white/10 bg-white/[0.02] text-[#e8f0ff]'
                    }`}
                  >
                    {stage}
                  </span>
                  {idx < CAREER_TRACK.length - 1 && (
                    <ArrowRight className="h-3.5 w-3.5 text-[#4b648a]" aria-hidden="true" />
                  )}
                </React.Fragment>
              ))}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#7a90b8]">
              Targeting IT Support, Desktop Support, Service Desk, NOC, and Junior System
              Administrator roles while advancing in AWS Cloud, DevOps, and Security.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
