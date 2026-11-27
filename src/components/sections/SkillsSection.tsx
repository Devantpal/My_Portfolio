import React from 'react';
import { motion } from 'motion/react';
import { Cloud, Code2, GitBranch, MonitorCheck, Network, Shield } from 'lucide-react';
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

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="relative z-10 px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-[1160px]">
        <SectionHeader
          title="Skills"
          subtitle="Core operational, networking, cloud, automation, and security capabilities."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.08 }}
          className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillGroups.map((group) => {
            const Icon = categoryIcons[group.category];
            const summaryItems = group.items
              .slice(0, 6)
              .map((item) => item.name)
              .join(' · ');

            return (
              <motion.div
                key={group.id}
                variants={staggerItem}
                className="border-t border-white/[0.08] pt-5"
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 text-[#00d4ff]" />
                  <h3 className="font-display text-base font-semibold text-[#e8f0ff]">
                    {group.category}
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#8fa4c8]">{summaryItems}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
