import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/15 bg-[#0A0A0A]/95 backdrop-blur-xl py-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.75)]'
          : 'border-b border-transparent bg-[#0A0A0A]/60 backdrop-blur-md py-4'
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 md:px-10">
        {/* Minimal circular orange logo */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Shaik Ameer home"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#FF4D1C] font-display text-sm tracking-tight text-[#0A0A0A] transition-transform duration-300 group-hover:scale-110">
            {PROFILE.initials}
          </span>
          <span className="hidden font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white/80 sm:inline-block">
            {PROFILE.name}
          </span>
        </a>

        {/* Desktop nav links */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#A3A3A3] transition-colors hover:text-white"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-[#FF4D1C] transition-all duration-200 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Right availability pill / mobile toggle */}
        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-white/85 transition-colors hover:border-[#FF4D1C]/60 hover:text-white lg:inline-flex"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D1C]" />
            <span>{PROFILE.availability}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="border-b border-white/10 bg-[#0A0A0A]/95 px-6 py-6 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between border-b border-white/10 pb-3 font-display text-3xl uppercase tracking-tight text-white transition-colors hover:text-[#FF4D1C]"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-[#FF4D1C]">0{i + 1}</span>
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
