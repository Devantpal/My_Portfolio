import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, Terminal as TerminalIcon } from 'lucide-react';
import { profileData } from '../../data/profile';
import { projectsData } from '../../data/projects';

interface TerminalEntry {
  cmd: string;
  lines: { text: string; tone?: 'cyan' | 'mint' | 'violet' | 'muted' | 'default' }[];
}

const featuredCount = projectsData.filter((p) => p.featured).length;
const moreCount = projectsData.length - featuredCount;

const PRESET_ENTRIES: Record<string, TerminalEntry['lines']> = {
  whoami: [
    { text: profileData.name, tone: 'mint' },
    { text: 'IT Operations & Cloud Infrastructure · Greater Noida, IN', tone: 'muted' },
  ],
  focus: [
    { text: 'IT Operations · Windows & Linux · Networking', tone: 'cyan' },
    { text: 'AWS · Cloud Infrastructure · DevOps', tone: 'mint' },
    { text: 'Security (Network, Cloud & Access Control)', tone: 'violet' },
  ],
  target: [{ text: 'IT Support → Cloud & Infrastructure → Security', tone: 'cyan' }],
  status: [{ text: 'OPEN TO IT & CLOUD OPPORTUNITIES', tone: 'mint' }],
  projects: [
    {
      text: `${projectsData.length} public builds (${featuredCount} main showcase + ${moreCount} additional): Enterprise CloudShield, Cloud Based Secure Wallet, HeartLyf, DEV Assistant / Aarvi AI, AeroSaffron, Devil's Smartroom, V A A N I`,
      tone: 'cyan',
    },
  ],
  help: [
    {
      text: 'Commands: whoami | focus | target | status | projects | clear',
      tone: 'muted',
    },
  ],
};

const INITIAL_SEQUENCE = ['whoami', 'focus', 'target', 'status'];

const toneClass: Record<NonNullable<TerminalEntry['lines'][number]['tone']>, string> = {
  cyan: 'text-[#00d4ff]',
  mint: 'text-[#00ffcc]',
  violet: 'text-violet-300',
  muted: 'text-[#7a90b8]',
  default: 'text-[#e8f0ff]',
};

export const HeroTerminal: React.FC = () => {
  const [history, setHistory] = useState<TerminalEntry[]>([]);
  const [input, setInput] = useState('');
  const [copied, setCopied] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setHistory(
        INITIAL_SEQUENCE.map((cmd) => ({ cmd, lines: PRESET_ENTRIES[cmd] }))
      );
      return;
    }

    let step = 0;
    const timers: number[] = [];

    const pushNext = () => {
      if (step >= INITIAL_SEQUENCE.length) return;
      const cmd = INITIAL_SEQUENCE[step];
      setHistory((prev) => [...prev, { cmd, lines: PRESET_ENTRIES[cmd] }]);
      step++;
      if (step < INITIAL_SEQUENCE.length) {
        timers.push(window.setTimeout(pushNext, 340));
      }
    };

    timers.push(window.setTimeout(pushNext, 260));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history]);

  const runCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setHistory([]);
      return;
    }
    const response = PRESET_ENTRIES[cmd] ?? [
      {
        text: `command not found: ${cmd}. Try "help", "focus", or "projects".`,
        tone: 'muted' as const,
      },
    ];
    setHistory((prev) => [...prev, { cmd, lines: response }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const handleCopy = async () => {
    const text = history
      .map((entry) => `$ ${entry.cmd}\n${entry.lines.map((l) => l.text).join('\n')}`)
      .join('\n\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be blocked in restricted contexts
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#00d4ff]/20 bg-[#080d1a]/95 shadow-[0_24px_80px_rgba(0,212,255,0.08)] backdrop-blur-xl">
      <div className="terminal-scanlines pointer-events-none absolute inset-0 z-10 opacity-40" />

      {/* Title Bar */}
      <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#0d1628]/90 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
          <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
          <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
          <span className="ml-2 flex items-center gap-1.5 font-mono text-[11px] text-[#7a90b8]">
            <TerminalIcon className="h-3.5 w-3.5 text-[#00d4ff]" />
            devant@ops-console:~
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy terminal output"
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/70 bg-slate-900/80 px-2.5 py-1 font-mono text-[10px] text-[#8fa4c8] transition-colors hover:border-[#00d4ff]/40 hover:text-[#00d4ff]"
        >
          {copied ? <Check className="h-3 w-3 text-[#00ffcc]" /> : <Copy className="h-3 w-3" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      {/* Quick command pills */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/60 bg-[#050810]/60 px-4 py-2">
        {(['whoami', 'focus', 'target', 'projects', 'help', 'clear'] as const).map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="rounded border border-slate-800 bg-[#0d1628]/70 px-2 py-0.5 font-mono text-[10px] text-[#8fa4c8] transition-colors hover:border-[#00d4ff]/40 hover:text-[#00d4ff]"
          >
            $ {cmd}
          </button>
        ))}
      </div>

      {/* Output Area */}
      <div
        ref={bodyRef}
        className="relative z-0 h-[270px] overflow-y-auto px-4 py-4 font-mono text-xs leading-relaxed sm:h-[290px]"
      >
        {history.map((entry, idx) => (
          <div key={`${entry.cmd}-${idx}`} className="mb-3 last:mb-1">
            <div className="flex items-center gap-2 text-[#00d4ff]">
              <span className="text-[#00ffcc]">$</span>
              <span className="font-medium">{entry.cmd}</span>
            </div>
            <div className="mt-1 space-y-0.5 pl-4">
              {entry.lines.map((line, lIdx) => (
                <div key={lIdx} className={toneClass[line.tone ?? 'default']}>
                  {line.text}
                </div>
              ))}
            </div>
          </div>
        ))}

        <form onSubmit={handleSubmit} className="mt-2 flex items-center gap-2">
          <span className="text-[#00ffcc]">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type command (help, focus, projects)..."
            aria-label="Interactive terminal command input"
            className="w-full bg-transparent font-mono text-xs text-[#e8f0ff] placeholder:text-[#4b648a] focus:outline-none"
          />
          <span className="inline-block h-4 w-2 animate-pulse bg-[#00d4ff]" aria-hidden="true" />
        </form>
      </div>

      {/* Static UI visual engineering strip */}
      <div className="grid grid-cols-2 gap-2 border-t border-slate-800/80 bg-[#050810]/85 px-4 py-2.5 font-mono text-[10px] text-[#7a90b8] sm:grid-cols-4">
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00ffcc]" />
          <span>IT OPS · OS</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00d4ff]" />
          <span>NET · TCP/IP</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
          <span>CLOUD · AWS</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          <span>SEC · IAM/VPC</span>
        </div>
      </div>
    </div>
  );
};
