import React from 'react';
import { motion } from 'motion/react';
import { Cloud, Compass, ShieldCheck } from 'lucide-react';
import { profileData } from '../../data/profile';
import { sectionRevealProps } from '../../lib/motion';
import { SectionHeader } from '../ui/SectionHeader';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative z-10 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          tag="Operations &amp; Infrastructure Profile"
          title="About &amp; Career Direction"
          subtitle="Focused on reliable systems across IT operations, networking, AWS cloud infrastructure, automation, and developing security foundations."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <motion.div
            {...sectionRevealProps}
            className="rounded-2xl border border-slate-800/80 bg-[#080d1a]/85 p-6 backdrop-blur-md sm:p-8 lg:col-span-7"
          >
            <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-wider text-[#00d4ff] uppercase">
              <ShieldCheck className="h-4 w-4" />
              <span>IT Operations → Cloud &amp; DevOps → Security</span>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-[#8fa4c8] sm:text-base">
              {profileData.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-7 grid grid-cols-1 gap-5 border-t border-slate-800/70 pt-6 sm:grid-cols-3">
              <div>
                <div className="mb-2.5 flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-[#00ffcc] uppercase">
                  <Compass className="h-3.5 w-3.5" />
                  <span>Primary Roles</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {profileData.primaryRoles.map((role) => (
                    <span
                      key={role}
                      className="rounded-md border border-[#00ffcc]/25 bg-[#00ffcc]/10 px-2.5 py-1 font-mono text-[11px] text-[#00ffcc]"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2.5 flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-[#00d4ff] uppercase">
                  <Cloud className="h-3.5 w-3.5" />
                  <span>Secondary Roles</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {profileData.secondaryRoles.map((role) => (
                    <span
                      key={role}
                      className="rounded-md border border-[#00d4ff]/25 bg-[#00d4ff]/10 px-2.5 py-1 font-mono text-[11px] text-[#00d4ff]"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2.5 font-mono text-[10px] tracking-wider text-violet-300 uppercase">
                  Security Track
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {profileData.longTermFocus.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-violet-500/25 bg-violet-500/10 px-2.5 py-1 font-mono text-[11px] text-violet-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            {...sectionRevealProps}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="overflow-hidden rounded-2xl border border-slate-800/80 bg-[#080d1a]/95 backdrop-blur-md lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#0d1628]/80 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
              </div>
              <span className="font-mono text-[11px] text-[#7a90b8]">ops.profile.ts</span>
            </div>

            <pre className="overflow-x-auto p-5 font-mono text-xs leading-7 text-[#8fa4c8]">
              <code>
                <span className="text-violet-300">const</span>{' '}
                <span className="text-[#e8f0ff]">engineer</span> = {'{\n'}
                {'  '}
                <span className="text-[#00d4ff]">name</span>:{' '}
                <span className="text-[#00ffcc]">"Devant Pal"</span>,{'\n'}
                {'  '}
                <span className="text-[#00d4ff]">primary</span>:{' '}
                <span className="text-[#00ffcc]">"IT Operations &amp; Support"</span>,{'\n'}
                {'  '}
                <span className="text-[#00d4ff]">systems</span>: [
                <span className="text-[#00ffcc]">"Windows"</span>,{' '}
                <span className="text-[#00ffcc]">"Linux"</span>,{' '}
                <span className="text-[#00ffcc]">"TCP/IP"</span>],{'\n'}
                {'  '}
                <span className="text-[#00d4ff]">cloud</span>: [
                <span className="text-[#00ffcc]">"AWS"</span>,{' '}
                <span className="text-[#00ffcc]">"VPC"</span>,{' '}
                <span className="text-[#00ffcc]">"IAM"</span>,{' '}
                <span className="text-[#00ffcc]">"Docker"</span>],{'\n'}
                {'  '}
                <span className="text-[#00d4ff]">growingInto</span>: [
                <span className="text-[#00ffcc]">"Network Security"</span>,{' '}
                <span className="text-[#00ffcc]">"Cloud Security"</span>],{'\n'}
                {'  '}
                <span className="text-[#00d4ff]">location</span>:{' '}
                <span className="text-[#00ffcc]">"Greater Noida, IN"</span>{'\n'}
                {'}'};
              </code>
            </pre>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
