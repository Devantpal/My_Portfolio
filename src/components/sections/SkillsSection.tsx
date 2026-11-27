import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Cloud,
  Code2,
  GitBranch,
  MonitorCheck,
  Network,
  Shield,
} from 'lucide-react';
import { skillGroups } from '../../data/profile';
import { staggerContainer, staggerItem } from '../../lib/motion';
import type { SkillGroup } from '../../types/portfolio';
import { SectionHeader } from '../ui/SectionHeader';

const categoryIcons: Record<SkillGroup['category'], React.FC<{ className?: string }>> = {
  'IT Operations': MonitorCheck,
  Networking: Network,
  'Cloud / AWS': Cloud,
  DevOps: GitBranch,
  Security: Shield,
  Programming: Code2,
};

const accentStyles: Record<
  SkillGroup['accent'],
  { border: string; iconBg: string; tagHover: string; label: string }
> = {
  cyan: {
    border: 'hover:border-[#00d4ff]/45',
    iconBg: 'border-[#00d4ff]/30 bg-[#00d4ff]/10 text-[#00d4ff]',
    tagHover: 'hover:border-[#00d4ff]/50 hover:bg-[#00d4ff]/10 hover:text-[#00d4ff]',
    label: 'text-[#00d4ff]',
  },
  mint: {
    border: 'hover:border-[#00ffcc]/45',
    iconBg: 'border-[#00ffcc]/30 bg-[#00ffcc]/10 text-[#00ffcc]',
    tagHover: 'hover:border-[#00ffcc]/50 hover:bg-[#00ffcc]/10 hover:text-[#00ffcc]',
    label: 'text-[#00ffcc]',
  },
  violet: {
    border: 'hover:border-violet-400/45',
    iconBg: 'border-violet-400/30 bg-violet-500/10 text-violet-300',
    tagHover: 'hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-violet-200',
    label: 'text-violet-300',
  },
  amber: {
    border: 'hover:border-amber-400/45',
    iconBg: 'border-amber-400/30 bg-amber-500/10 text-amber-300',
    tagHover: 'hover:border-amber-400/50 hover:bg-amber-500/15 hover:text-amber-200',
    label: 'text-amber-300',
  },
};

export const SkillsSection: React.FC = () => {
  const [activeNote, setActiveNote] = useState<{ groupId: string; text: string } | null>(null);

  return (
    <section id="skills" className="relative z-10 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          tag="Technical Capabilities"
          title="Skills &amp; Operations Stack"
          subtitle="Core foundation across IT Operations, Networking, AWS Cloud, DevOps automation, and developing Security expertise—supported by Python and Node.js scripting."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.08 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillGroups.map((group) => {
            const Icon = categoryIcons[group.category];
            const style = accentStyles[group.accent];
            const displayedContext =
              activeNote?.groupId === group.id ? activeNote.text : group.summary;

            return (
              <motion.div
                key={group.id}
                variants={staggerItem}
                className={`group flex flex-col rounded-2xl border border-slate-800/80 bg-[#080d1a]/88 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(0,212,255,0.08)] ${style.border}`}
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${style.iconBg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className={`font-mono text-[10px] tracking-[0.2em] uppercase ${style.label}`}>
                    {group.category}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[#e8f0ff]">{group.title}</h3>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <button
                      key={item.name}
                      type="button"
                      onMouseEnter={() =>
                        setActiveNote({ groupId: group.id, text: `${item.name}: ${item.context}` })
                      }
                      onFocus={() =>
                        setActiveNote({ groupId: group.id, text: `${item.name}: ${item.context}` })
                      }
                      onMouseLeave={() => setActiveNote(null)}
                      onBlur={() => setActiveNote(null)}
                      className={`rounded-md border border-slate-800 bg-[#0d1628]/80 px-2.5 py-1 font-mono text-[11px] text-[#a6badc] transition-all duration-150 ${style.tagHover}`}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>

                <div className="mt-auto pt-4">
                  <div className="min-h-[42px] rounded-lg border border-slate-800/70 bg-[#050810]/70 px-3 py-2 text-[11px] leading-snug text-[#7a90b8]">
                    {displayedContext}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
