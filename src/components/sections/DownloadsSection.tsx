import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { projectsData } from '../../data/projects';
import { sectionRevealProps } from '../../lib/motion';
import { DownloadButton } from '../ui/DownloadButton';
import { SectionHeader } from '../ui/SectionHeader';

export const DownloadsSection: React.FC = () => {
  const releasedApps = projectsData.filter((p) => Boolean(p.download));
  const upcomingApps = projectsData.filter((p) => p.isMobileApp && !p.download);

  if (releasedApps.length === 0 && upcomingApps.length === 0) return null;

  return (
    <section id="downloads" className="relative z-10 px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-[1160px]">
        <SectionHeader
          title="Released Apps"
          subtitle="Verified Android release builds and upcoming applications."
        />

        <motion.div
          {...sectionRevealProps}
          className="divide-y divide-white/[0.08] rounded-xl border border-white/[0.08] bg-[#080d1a]/60"
        >
          {releasedApps.map((app) => {
            const dl = app.download!;
            return (
              <div
                key={app.id}
                className="flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
              >
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <Link
                    to={`/projects/${app.id}`}
                    className="font-display text-base font-semibold text-[#e8f0ff] transition-colors hover:text-[#00d4ff] sm:text-lg"
                  >
                    {app.title}
                  </Link>
                  <span className="font-mono text-xs text-[#00d4ff]">v{dl.version}</span>
                  <span className="font-mono text-xs text-[#647aa0]">{dl.platform}</span>
                  <span className="font-mono text-xs text-[#647aa0]">{dl.size}</span>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  {dl.betaTesting ? (
                    <>
                      <div className="flex flex-col items-start gap-1 sm:items-end">
                        <span className="font-mono text-[10px] tracking-wider text-[#00ffcc] uppercase">
                          Production
                        </span>
                        <DownloadButton
                          title={`${app.title} Production`}
                          download={dl}
                          label="Download APK"
                          variant="primary"
                        />
                      </div>
                      <div className="flex flex-col items-start gap-1 sm:items-end">
                        <span className="font-mono text-[10px] tracking-wider text-amber-300 uppercase">
                          Beta Testing
                        </span>
                        <DownloadButton
                          title={`${app.title} Beta Testing`}
                          download={dl.betaTesting}
                          label="Download APK"
                          variant="secondary"
                        />
                      </div>
                    </>
                  ) : (
                    <DownloadButton title={app.title} download={dl} label="Download APK" />
                  )}
                </div>
              </div>
            );
          })}

          {upcomingApps.map((app) => (
            <div
              key={app.id}
              className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
            >
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <Link
                  to={`/projects/${app.id}`}
                  className="font-display text-base font-medium text-[#e8f0ff] transition-colors hover:text-[#00d4ff]"
                >
                  {app.title}
                </Link>
                <span className="font-mono text-xs text-amber-300/90">In Development</span>
              </div>

              <span className="font-mono text-xs text-[#7a90b8]">APK Coming Soon</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
