import React from 'react';
import {
  Cloud,
  Cpu,
  Database,
  Flame,
  Lock,
  Server,
  Smartphone,
  Terminal,
  Wrench,
} from 'lucide-react';

function pickTechIcon(name: string) {
  const lower = name.toLowerCase();
  if (lower.includes('aws') || lower.includes('cloud') || lower.includes('terraform')) {
    return Cloud;
  }
  if (lower.includes('esp32') || lower.includes('ecg') || lower.includes('dht') || lower.includes('oled') || lower.includes('arduino') || lower.includes('tinyml')) {
    return Cpu;
  }
  if (lower.includes('firebase')) return Flame;
  if (lower.includes('flutter') || lower.includes('android') || lower.includes('dart')) {
    return Smartphone;
  }
  if (lower.includes('security') || lower.includes('aes') || lower.includes('jwt') || lower.includes('auth') || lower.includes('rules')) {
    return Lock;
  }
  if (lower.includes('sql') || lower.includes('mongo') || lower.includes('db') || lower.includes('supabase')) {
    return Database;
  }
  if (lower.includes('node') || lower.includes('express') || lower.includes('fastapi') || lower.includes('docker')) {
    return Server;
  }
  if (lower.includes('linux') || lower.includes('bash') || lower.includes('typescript')) {
    return Terminal;
  }
  return Wrench;
}

interface TechBadgeProps {
  name: string;
  size?: 'sm' | 'md';
}

export const TechBadge: React.FC<TechBadgeProps> = ({ name, size = 'sm' }) => {
  const Icon = pickTechIcon(name);
  const padding = size === 'sm' ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs';

  return (
    <span
      className={`group/badge inline-flex items-center gap-1.5 rounded-md border border-slate-700/70 bg-[#0d1628]/80 font-mono text-[#a6badc] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00d4ff]/45 hover:bg-[#00d4ff]/10 hover:text-[#00d4ff] ${padding}`}
    >
      <Icon className="h-3 w-3 text-[#4b648a] transition-transform duration-200 group-hover/badge:scale-110 group-hover/badge:text-[#00d4ff]" />
      <span>{name}</span>
    </span>
  );
};
