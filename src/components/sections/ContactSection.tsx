import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'motion/react';
import { Send } from 'lucide-react';
import { publicConfig } from '../../config/env';
import { profileData } from '../../data/profile';
import { sectionRevealProps } from '../../lib/motion';
import { SectionHeader } from '../ui/SectionHeader';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const name = form.name.trim();
    const email = form.email.trim();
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
        { name, email, subject: 'Portfolio Contact', message },
        { publicKey: publicConfig.emailJs.publicKey }
      );

      setStatus('sent');
      setFeedback('Message sent successfully. Thank you for reaching out!');
      setForm({ name: '', email: '', message: '' });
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
    <section id="contact" className="relative z-10 px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-[1160px]">
        <SectionHeader
          title="Let's build something reliable."
          subtitle="I'm open to opportunities in IT Operations, Cloud, Infrastructure, and related engineering roles."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <motion.div {...sectionRevealProps} className="space-y-6 lg:col-span-5">
            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${profileData.email}`}
                className="inline-flex items-center rounded-lg bg-[#00d4ff] px-4 py-2.5 text-sm font-medium text-[#050810] transition-colors hover:bg-[#38e0ff]"
              >
                Email Me
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-lg border border-white/15 px-4 py-2.5 text-sm text-[#e8f0ff] transition-colors hover:border-[#00d4ff]/45 hover:text-[#00d4ff]"
              >
                LinkedIn
              </a>
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-lg border border-white/15 px-4 py-2.5 text-sm text-[#e8f0ff] transition-colors hover:border-[#00d4ff]/45 hover:text-[#00d4ff]"
              >
                GitHub
              </a>
            </div>

            <div className="font-mono text-xs text-[#7a90b8]">
              {profileData.email}
            </div>
          </motion.div>

          <motion.form
            {...sectionRevealProps}
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl border border-white/[0.08] bg-[#080d1a]/75 p-6 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[11px] text-[#7a90b8] uppercase"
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
                  className="w-full rounded-lg border border-white/10 bg-[#050810] px-3.5 py-2.5 text-sm text-[#e8f0ff] placeholder:text-[#4b648a] focus:border-[#00d4ff] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-[11px] text-[#7a90b8] uppercase"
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
                  className="w-full rounded-lg border border-white/10 bg-[#050810] px-3.5 py-2.5 text-sm text-[#e8f0ff] placeholder:text-[#4b648a] focus:border-[#00d4ff] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-[11px] text-[#7a90b8] uppercase"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder="Share details about the role or project..."
                className="w-full resize-none rounded-lg border border-white/10 bg-[#050810] px-3.5 py-2.5 text-sm text-[#e8f0ff] placeholder:text-[#4b648a] focus:border-[#00d4ff] focus:outline-none"
              />
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#00d4ff] px-5 py-2.5 text-sm font-medium text-[#050810] transition-colors hover:bg-[#38e0ff] disabled:opacity-60"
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
