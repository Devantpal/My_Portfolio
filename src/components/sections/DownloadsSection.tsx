import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Package, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projectsData } from '../../data/projects';
import { staggerContainer, staggerItem } from '../../lib/motion';
import { DownloadButton } from '../ui/DownloadButton';
import { SectionHeader } from '../ui/SectionHeader';
import { StatusBadge } from '../ui/StatusBadge';

export const DownloadsSection: React.FC = () => {
  const downloadableApps = projectsData.filter((p) => Boolean(p.download));

  if (downloadableApps.length === 0) return null;

  return (
    <section id="downloads" className="relative z-10 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          tag="Application Builds"
          title="Apps &amp; Builds"
          subtitle="Packaged Android release builds from Devil's Smartroom and V A A N I. Direct APK downloads are served from /released-apps/."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.08 }}
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {downloadableApps.map((app) => {
            const dl = app.download!;

            return (
              <motion.div
                key={app.id}
                variants={staggerItem}
                className="flex flex-col rounded-2xl border border-slate-800/85 bg-[#080d1a]/92 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#00ffcc]/40 hover:shadow-[0_20px_60px_rgba(0,255,204,0.07)]"
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {app.screenshots?.[0] ? (
                      <img
                        src={app.screenshots[0]}
                        alt={`${app.title} icon`}
                        loading="lazy"
                        className="h-12 w-12 rounded-xl border border-slate-700 object-cover"
                      />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#00ffcc]/30 bg-[#00ffcc]/10 text-[#00ffcc]">
                        <Smartphone className="h-6 w-6" />
                      </div>
                    )}
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#e8f0ff]">{app.title}</h3>
                      <p className="font-mono text-[11px] text-[#00d4ff]">{dl.platform}</p>
                    </div>
                  </div>
                  <StatusBadge status={app.status} />
                </div>

                <p className="text-sm leading-relaxed text-[#8fa4c8]">{app.tagline}</p>

                <dl className="mt-5 grid grid-cols-2 gap-2.5 rounded-xl border border-slate-800/80 bg-[#050810]/75 p-3.5 font-mono text-[11px]">
                  <div>
                    <dt className="text-[#4b648a] uppercase">Format</dt>
                    <dd className="mt-0.5 text-[#e8f0ff]">{dl.format}</dd>
                  </div>
                  <div>
                    <dt className="text-[#4b648a] uppercase">Version</dt>
                    <dd className="mt-0.5 text-[#e8f0ff]">v{dl.version}</dd>
                  </div>
                  <div>
                    <dt className="text-[#4b648a] uppercase">Build Size</dt>
                    <dd className="mt-0.5 text-[#e8f0ff]">{dl.size}</dd>
                  </div>
                  <div>
                    <dt className="text-[#4b648a] uppercase">Target</dt>
                    <dd className="mt-0.5 text-[#00ffcc]">{dl.buildType}</dd>
                  </div>
                </dl>

                {dl.notes && (
                  <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-[#7a90b8]">
                    <Package className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00d4ff]" />
                    <span>{dl.notes}</span>
                  </p>
                )}

                <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-5">
                  <DownloadButton
                    title={app.title}
                    download={dl}
                    label="Download APK"
                    className="flex-1"
                  />

                  <Link
                    to={`/projects/${app.id}`}
                    className="group inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#00d4ff]/35 bg-[#00d4ff]/10 px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider text-[#00d4ff] uppercase transition-colors hover:border-[#00d4ff] hover:bg-[#00d4ff]/20"
                  >
                    <span>View Project</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

