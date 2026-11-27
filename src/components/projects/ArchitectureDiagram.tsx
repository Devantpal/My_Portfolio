import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Cloud, Cpu, Database, Lock, Monitor, Server } from 'lucide-react';
import type { ArchitectureNode } from '../../types/portfolio';
import { EASE_OUT_EXPO } from '../../lib/motion';

const layerConfig: Record<
  ArchitectureNode['layer'],
  { border: string; badge: string; icon: React.FC<{ className?: string }> }
> = {
  hardware: {
    border: 'border-[#00ffcc]/35 bg-[#00ffcc]/[0.06]',
    badge: 'text-[#00ffcc]',
    icon: Cpu,
  },
  edge: {
    border: 'border-[#00d4ff]/35 bg-[#00d4ff]/[0.06]',
    badge: 'text-[#00d4ff]',
    icon: Cpu,
  },
  backend: {
    border: 'border-violet-400/35 bg-violet-500/[0.08]',
    badge: 'text-violet-300',
    icon: Server,
  },
  cloud: {
    border: 'border-sky-400/35 bg-sky-500/[0.07]',
    badge: 'text-sky-300',
    icon: Cloud,
  },
  client: {
    border: 'border-emerald-400/35 bg-emerald-500/[0.07]',
    badge: 'text-emerald-300',
    icon: Monitor,
  },
  security: {
    border: 'border-amber-400/35 bg-amber-500/[0.08]',
    badge: 'text-amber-300',
    icon: Lock,
  },
};

export const ArchitectureDiagram: React.FC<{
  nodes: ArchitectureNode[];
  summary?: string;
}> = ({ nodes, summary }) => {
  if (!nodes || nodes.length === 0) return null;

  return (
    <div className="rounded-2xl border border-slate-800/80 bg-[#080d1a]/90 p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-[#00d4ff] uppercase">
          <Database className="h-4 w-4" />
          <span>System Architecture Flow</span>
        </div>
        <span className="font-mono text-[10px] text-[#4b648a] uppercase">
          {nodes.length} stages
        </span>
      </div>

      <div className="flex flex-col gap-2.5 lg:flex-row lg:items-stretch">
        {nodes.map((node, index) => {
          const cfg = layerConfig[node.layer];
          const Icon = cfg.icon;

          return (
            <React.Fragment key={node.id}>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06, ease: EASE_OUT_EXPO }}
                className={`flex min-w-0 flex-1 flex-col rounded-xl border p-3.5 transition-transform duration-200 hover:-translate-y-0.5 ${cfg.border}`}
              >
                <div className={`mb-1.5 flex items-center gap-1.5 font-mono text-[10px] uppercase ${cfg.badge}`}>
                  <Icon className="h-3.5 w-3.5" />
                  <span>{node.layer}</span>
                </div>
                <div className="font-display text-sm font-bold text-[#e8f0ff]">{node.label}</div>
                {node.sublabel && (
                  <div className="mt-1 text-[11px] leading-snug text-[#8fa4c8]">
                    {node.sublabel}
                  </div>
                )}
              </motion.div>

              {index < nodes.length - 1 && (
                <div
                  aria-hidden="true"
                  className="flex items-center justify-center text-[#00d4ff]/60"
                >
                  <ArrowRight className="h-4 w-4 rotate-90 lg:rotate-0" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {summary && (
        <p className="mt-4 border-t border-slate-800/70 pt-3.5 text-xs leading-relaxed text-[#8fa4c8] sm:text-sm">
          {summary}
        </p>
      )}
    </div>
  );
};
