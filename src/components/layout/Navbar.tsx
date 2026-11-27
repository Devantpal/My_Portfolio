import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Terminal, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { projectsData } from '../../data/projects';
import { EASE_OUT_EXPO } from '../../lib/motion';

const NAV_ITEMS = [
  { label: 'Home', id: 'hero' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Apps', id: 'downloads' },
  { label: 'Education', id: 'education' },
  { label: 'Certifications', id: 'certifications' },
  { label: 'Contact', id: 'contact' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 28);
      if (!isHome) return;

      const offset = 140;
      let current = 'hero';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            current = item.id;
          }
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    if (!isHome) {
      navigate(`/#${sectionId}`);
      return;
    }
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'border-b border-[#00d4ff]/15 bg-[#050810]/85 py-3 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
            : 'border-b border-transparent bg-[#050810]/30 py-4 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            onClick={(e) => {
              if (isHome) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="group flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff] rounded-lg px-1"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#00d4ff]/30 bg-[#00d4ff]/10 text-[#00d4ff] transition-transform duration-200 group-hover:scale-105">
              <Terminal className="h-4 w-4" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-[#e8f0ff] sm:text-xl">
              DEVANT <span className="text-[#00d4ff]">PAL</span>
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active = isHome && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative rounded-md px-3 py-1.5 font-mono text-[11px] tracking-wider uppercase transition-colors ${
                    active ? 'text-[#00d4ff]' : 'text-[#8fa4c8] hover:text-[#e8f0ff]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                      className="absolute right-2 bottom-0 left-2 h-[2px] rounded-full bg-gradient-to-r from-[#00d4ff] to-[#00ffcc]"
                    />
                  )}
                </button>
              );
            })}
            <Link
              to="/projects"
              className={`ml-2 rounded-lg border px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider uppercase transition-all ${
                location.pathname.startsWith('/projects')
                  ? 'border-[#00ffcc]/50 bg-[#00ffcc]/15 text-[#00ffcc]'
                  : 'border-[#00d4ff]/30 bg-[#00d4ff]/10 text-[#00d4ff] hover:border-[#00d4ff]/60 hover:bg-[#00d4ff]/20'
              }`}
            >
              All Projects
            </Link>
          </nav>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#080d1a] text-[#e8f0ff] transition-colors hover:border-[#00d4ff]/40 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#050810]/96 px-6 pt-24 pb-10 backdrop-blur-xl lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const active = isHome && activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left font-mono text-sm tracking-wider uppercase transition-colors ${
                      active
                        ? 'border-[#00d4ff]/40 bg-[#00d4ff]/10 text-[#00d4ff]'
                        : 'border-slate-800/70 bg-[#080d1a]/70 text-[#8fa4c8]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs opacity-60">→</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <Link
                to="/projects"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center rounded-xl border border-[#00ffcc]/40 bg-[#00ffcc]/12 px-5 py-3.5 font-mono text-xs font-semibold tracking-wider text-[#00ffcc] uppercase"
              >
                Explore All {projectsData.length} Projects
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
