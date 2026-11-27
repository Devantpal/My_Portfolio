import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { EASE_OUT_EXPO } from '../../lib/motion';

const NAV_ITEMS = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Apps', id: 'downloads' },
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
      setIsScrolled(window.scrollY > 24);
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
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-250 ${
          isScrolled
            ? 'border-b border-white/[0.07] bg-[#050810]/85 py-3 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent py-4'
        }`}
      >
        <div className="mx-auto flex max-w-[1160px] items-center justify-between px-5 sm:px-6 lg:px-8">
          <Link
            to="/"
            onClick={(e) => {
              if (isHome) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="rounded-md font-display text-base font-bold tracking-tight text-[#e8f0ff] transition-colors hover:text-[#00d4ff] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff] sm:text-lg"
          >
            Devant Pal
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = isHome && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                    active ? 'text-[#00d4ff]' : 'text-[#8fa4c8] hover:text-[#e8f0ff]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <Link
              to="/projects"
              className={`ml-3 rounded-lg border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                location.pathname.startsWith('/projects')
                  ? 'border-[#00d4ff]/50 bg-[#00d4ff]/15 text-[#00d4ff]'
                  : 'border-white/15 bg-white/[0.03] text-[#e8f0ff] hover:border-[#00d4ff]/40 hover:text-[#00d4ff]'
              }`}
            >
              Projects
            </Link>
          </nav>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#080d1a] text-[#e8f0ff] transition-colors hover:border-[#00d4ff]/40 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#050810]/96 px-6 pt-24 pb-10 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const active = isHome && activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm transition-colors ${
                      active
                        ? 'border-[#00d4ff]/40 bg-[#00d4ff]/10 text-[#00d4ff]'
                        : 'border-white/[0.07] bg-[#080d1a]/60 text-[#8fa4c8]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs opacity-60">→</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6">
              <Link
                to="/projects"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center rounded-xl border border-[#00d4ff]/40 bg-[#00d4ff]/10 px-5 py-3.5 font-mono text-xs font-medium tracking-wider text-[#00d4ff] uppercase"
              >
                Explore All Projects
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
