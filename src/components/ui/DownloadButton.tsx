import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Clock, Download, Loader2 } from 'lucide-react';
import { isSafeApkDownloadUrl } from '../../config/env';
import { buildSafeFilename, startSafeDownload, type DownloadState } from '../../lib/downloads';
import type { ProjectDownload } from '../../types/portfolio';

interface DownloadButtonProps {
  title: string;
  download?: ProjectDownload;
  label?: string;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export const DownloadButton: React.FC<DownloadButtonProps> = ({
  title,
  download,
  label = 'Download APK',
  variant = 'primary',
  className = '',
}) => {
  const [state, setState] = useState<DownloadState>('idle');

  useEffect(() => {
    if (state !== 'started' && state !== 'error') return;
    const timer = window.setTimeout(() => setState('idle'), 3000);
    return () => window.clearTimeout(timer);
  }, [state]);

  if (!download) {
    return null;
  }

  const hasValidUrl = isSafeApkDownloadUrl(download.url);

  if (!hasValidUrl) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        title="APK build compiled locally; public release URL not configured yet."
        className={`inline-flex min-h-[40px] cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-slate-700/70 bg-[#0d1628]/70 px-3.5 py-2 font-mono text-[11px] font-medium tracking-wider text-[#7a90b8] uppercase opacity-85 ${className}`}
      >
        <Clock className="h-3.5 w-3.5 text-[#00d4ff]/70" />
        <span>APK · Coming Soon</span>
      </button>
    );
  }

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (state === 'preparing') return;

    setState('preparing');
    const filename = buildSafeFilename(
      `${title}-${download.version}`,
      download.format.toLowerCase() === 'apk' ? 'apk' : 'zip'
    );

    window.setTimeout(() => {
      const ok = startSafeDownload(download.url, filename);
      setState(ok ? 'started' : 'error');
    }, 320);
  };

  const variantClasses =
    variant === 'secondary'
      ? 'border-amber-400/35 bg-amber-500/10 text-amber-300 hover:border-amber-400 hover:bg-amber-500/15'
      : 'border-[#00ffcc]/40 bg-[#00ffcc]/12 text-[#00ffcc] hover:border-[#00ffcc] hover:bg-[#00ffcc]/20 hover:shadow-[0_0_24px_rgba(0,255,204,0.2)]';

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`group/dl inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border px-3.5 py-2 font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-200 hover:-translate-y-0.5 ${variantClasses} ${className}`}
    >
      <AnimatePresence initial={false}>
        {state === 'preparing' ? (
          <motion.span
            key="preparing"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="inline-flex items-center gap-2"
          >
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            <span>Preparing...</span>
          </motion.span>
        ) : state === 'started' ? (
          <motion.span
            key="started"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="inline-flex items-center gap-2"
          >
            <Check className="h-3.5 w-3.5" />
            <span>Download started</span>
          </motion.span>
        ) : state === 'error' ? (
          <motion.span
            key="error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            Blocked by browser
          </motion.span>
        ) : (
          <motion.span
            key="ready"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="inline-flex items-center gap-2"
          >
            <Download className="h-3.5 w-3.5 transition-transform duration-200 group-hover/dl:translate-y-0.5" />
            <span>{label}</span>
            <span className="rounded bg-[#00ffcc]/15 px-1.5 py-0.5 text-[10px] font-medium normal-case">
              v{download.version}
            </span>
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
};
