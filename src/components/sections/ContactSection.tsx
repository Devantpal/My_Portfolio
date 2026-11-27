import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'motion/react';
import {
  Check,
  Copy,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { publicConfig } from '../../config/env';
import { profileData } from '../../data/profile';
import { sectionRevealProps } from '../../lib/motion';
import { SectionHeader } from '../ui/SectionHeader';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setStatus('error');
      setFeedback('Please fill in your name, email, and message.');
      return;
    }

    if (!EMAIL_RE.test(email)) {
      setStatus('error');
      setFeedback('Please provide a valid email address.');
      return;
    }

    if (message.length < 10) {
      setStatus('error');
      setFeedback('Message should be at least 10 characters.');
      return;
    }

    setStatus('sending');
    setFeedback('');

    try {
      await emailjs.send(
        publicConfig.emailJs.serviceId,
        publicConfig.emailJs.templateId,
        { name, email, subject: subject || 'Portfolio Contact', message },
        { publicKey: publicConfig.emailJs.publicKey }
      );

      setStatus('sent');
      setFeedback('Message sent successfully. Thank you for reaching out!');
      setForm({ name: '', email: '', subject: '', message: '' });
      window.setTimeout(() => {
        setStatus('idle');
        setFeedback('');
      }, 4500);
    } catch {
      setStatus('error');
      setFeedback('Unable to send message right now. Please email devantpall@gmail.com directly.');
    }
  };

  return (
    <section id="contact" className="relative z-10 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          tag="Connect"
          title="Let's Build Reliable Systems"
          subtitle="Open to IT Support, Desktop Support, Service Desk, NOC, Junior System Administrator, Cloud Support, and DevOps opportunities."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <motion.div {...sectionRevealProps} className="space-y-4 lg:col-span-5">
            <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/85 bg-[#080d1a]/90 p-4">
              <a
                href={`mailto:${profileData.email}`}
                className="flex min-w-0 items-center gap-3 text-sm text-[#e8f0ff] hover:text-[#00d4ff]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00d4ff]/25 bg-[#00d4ff]/10 text-[#00d4ff]">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="truncate">{profileData.email}</span>
              </a>
              <button
                type="button"
                aria-label="Copy email address"
                onClick={() => handleCopy('email', profileData.email)}
                className="rounded-lg border border-slate-800 p-2 text-[#7a90b8] hover:border-[#00d4ff]/40 hover:text-[#00d4ff]"
              >
                {copiedField === 'email' ? (
                  <Check className="h-3.5 w-3.5 text-[#00ffcc]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/85 bg-[#080d1a]/90 p-4">
              <a
                href={`tel:${profileData.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 text-sm text-[#e8f0ff] hover:text-[#00d4ff]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00d4ff]/25 bg-[#00d4ff]/10 text-[#00d4ff]">
                  <Phone className="h-4 w-4" />
                </span>
                <span>{profileData.phone}</span>
              </a>
              <button
                type="button"
                aria-label="Copy phone number"
                onClick={() => handleCopy('phone', profileData.phone)}
                className="rounded-lg border border-slate-800 p-2 text-[#7a90b8] hover:border-[#00d4ff]/40 hover:text-[#00d4ff]"
              >
                {copiedField === 'phone' ? (
                  <Check className="h-3.5 w-3.5 text-[#00ffcc]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-slate-800/85 bg-[#080d1a]/90 p-4 text-sm text-[#e8f0ff] transition-colors hover:border-[#00d4ff]/40 hover:text-[#00d4ff]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00d4ff]/25 bg-[#00d4ff]/10 text-[#00d4ff]">
                <Github className="h-4 w-4" />
              </span>
              <span>github.com/Devantpal</span>
            </a>

            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-slate-800/85 bg-[#080d1a]/90 p-4 text-sm text-[#e8f0ff] transition-colors hover:border-[#00d4ff]/40 hover:text-[#00d4ff]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00d4ff]/25 bg-[#00d4ff]/10 text-[#00d4ff]">
                <Linkedin className="h-4 w-4" />
              </span>
              <span>linkedin.com/in/devantpal</span>
            </a>

            <div className="flex items-center gap-3 rounded-xl border border-slate-800/85 bg-[#080d1a]/90 p-4 text-sm text-[#8fa4c8]">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#0d1628] text-[#00ffcc]">
                <MapPin className="h-4 w-4" />
              </span>
              <span>{profileData.location}</span>
            </div>

            <a
              href={profileData.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-slate-800/85 bg-[#080d1a]/90 p-4 text-sm text-[#8fa4c8] transition-colors hover:border-[#00d4ff]/40 hover:text-[#00d4ff]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#0d1628] text-[#00d4ff]">
                <Globe className="h-4 w-4" />
              </span>
              <span>devantpal.in</span>
            </a>
          </motion.div>

          <motion.form
            {...sectionRevealProps}
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-slate-800/85 bg-[#080d1a]/92 p-6 backdrop-blur-md sm:p-8 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-[#7a90b8] uppercase"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-slate-800 bg-[#050810] px-4 py-3 text-sm text-[#e8f0ff] placeholder:text-[#4b648a] focus:border-[#00d4ff] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-[#7a90b8] uppercase"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-slate-800 bg-[#050810] px-4 py-3 text-sm text-[#e8f0ff] placeholder:text-[#4b648a] focus:border-[#00d4ff] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-[#7a90b8] uppercase"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                placeholder="IT Support / Cloud / NOC role or project inquiry"
                className="w-full rounded-xl border border-slate-800 bg-[#050810] px-4 py-3 text-sm text-[#e8f0ff] placeholder:text-[#4b648a] focus:border-[#00d4ff] focus:outline-none"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-[#7a90b8] uppercase"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder="Share details about the role, architecture challenge, or collaboration..."
                className="w-full resize-none rounded-xl border border-slate-800 bg-[#050810] px-4 py-3 text-sm text-[#e8f0ff] placeholder:text-[#4b648a] focus:border-[#00d4ff] focus:outline-none"
              />
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00d4ff] to-[#00ffcc] px-6 py-3.5 font-mono text-xs font-semibold tracking-wider text-[#050810] uppercase transition-all hover:-translate-y-0.5 hover:shadow-[0_0_32px_rgba(0,212,255,0.35)] disabled:opacity-60"
              >
                <span>
                  {status === 'sending'
                    ? 'Sending...'
                    : status === 'sent'
                      ? 'Message Sent'
                      : 'Send Message'}
                </span>
                <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>

              {feedback && (
                <p
                  role="status"
                  className={`font-mono text-xs ${
                    status === 'error' ? 'text-rose-400' : 'text-[#00ffcc]'
                  }`}
                >
                  {feedback}
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};
