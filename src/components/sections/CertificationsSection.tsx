import React from 'react';
import { motion } from 'motion/react';
import { Award, CheckCircle2, ExternalLink } from 'lucide-react';
import { isSafeExternalUrl } from '../../config/env';
import { certificationsData } from '../../data/profile';
import { staggerContainer, staggerItem } from '../../lib/motion';
import { SectionHeader } from '../ui/SectionHeader';

export const CertificationsSection: React.FC = () => {
  return (
    <section id="certifications" className="relative z-10 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          tag="Credentials"
          title="Certifications"
          subtitle="Verified cloud, DevOps, systems programming, and full-stack credentials."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {certificationsData.map((cert) => (
            <motion.div
              key={cert.id}
              variants={staggerItem}
              className={`group flex flex-col justify-between rounded-xl border p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 ${
                cert.featured
                  ? 'border-[#00d4ff]/35 bg-gradient-to-br from-[#00d4ff]/[0.08] via-[#080d1a] to-[#00ffcc]/[0.04] hover:border-[#00ffcc]/50'
                  : 'border-slate-800/85 bg-[#080d1a]/88 hover:border-[#00d4ff]/35'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                    cert.featured
                      ? 'border-[#00ffcc]/35 bg-[#00ffcc]/12 text-[#00ffcc]'
                      : 'border-[#00d4ff]/25 bg-[#00d4ff]/10 text-[#00d4ff]'
                  }`}
                >
                  {cert.featured ? (
                    <Award className="h-4 w-4" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4" />
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold leading-snug text-[#e8f0ff]">
                      {cert.title}
                    </h3>
                    {cert.badge && (
                      <span className="rounded-full border border-[#00ffcc]/30 bg-[#00ffcc]/10 px-2 py-0.5 font-mono text-[9px] tracking-wider text-[#00ffcc] uppercase">
                        {cert.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-1.5 font-mono text-[11px] text-[#7a90b8]">{cert.issuer}</p>

                  {(cert.year || cert.notes) && (
                    <p className="mt-1 font-mono text-[10px] text-[#00d4ff]/80">
                      {[cert.year, cert.notes].filter(Boolean).join(' · ')}
                    </p>
                  )}
                </div>
              </div>

              {isSafeExternalUrl(cert.credentialUrl) && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-fit items-center gap-1.5 font-mono text-[11px] text-[#00d4ff] hover:text-[#00ffcc]"
                >
                  <span>Verify Credential</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
