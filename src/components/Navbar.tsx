'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Menu, X, ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO, NAV_LINKS } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onNavigate: (href: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#anasayfa');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const id = NAV_LINKS[i].href.replace('#', '');
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].href);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'h-[72px] bg-[#0F2557]/90 backdrop-blur-md shadow-[0_10px_30px_-10px_rgba(11,17,32,0.55)] border-b border-white/10'
            : 'h-[92px] bg-gradient-to-b from-[#0B1120]/80 via-[#0B1120]/35 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Corporate SVG Logo (Transparent Background, Light Typography on Dark Navy) */}
          <a
            href="#anasayfa"
            onClick={(e) => handleLinkClick(e, '#anasayfa')}
            className="group flex items-center min-w-0 focus:outline-none"
          >
            <BrandLogo
              variant="on-dark"
              className={`w-auto max-w-[54vw] sm:max-w-none transition-all duration-300 group-hover:opacity-90 ${
                scrolled ? 'h-7 sm:h-9' : 'h-8 sm:h-11'
              }`}
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Ana Menü">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 rounded-lg ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-200/85 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute bottom-0.5 left-3.5 right-3.5 h-[2px] rounded-full bg-[#2563EB]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={CONTACT_INFO.phoneHref}
              className="group flex items-center gap-2 text-sm font-medium text-slate-200 hover:text-white transition-colors"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-blue-300 ring-1 ring-white/15 transition-all group-hover:bg-[#2563EB] group-hover:text-white">
                <Phone className="h-3.5 w-3.5" />
              </span>
              <span className="tracking-wide">{CONTACT_INFO.phoneDisplay}</span>
            </a>

            <motion.a
              href="#iletisim"
              onClick={(e) => handleLinkClick(e, '#iletisim')}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition-colors hover:bg-blue-500"
            >
              <span>Teklif Alın</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2.5">
            <a
              href={CONTACT_INFO.phoneHref}
              aria-label="Telefon ile ara"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15"
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition-colors hover:bg-white/20"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0B1120]/98 backdrop-blur-xl px-6 pt-28 pb-10 lg:hidden"
          >
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.05, duration: 0.35 }}
                  className={`flex items-center justify-between border-b border-white/10 py-4 font-display text-2xl font-bold transition-colors ${
                    activeSection === link.href ? 'text-[#2563EB]' : 'text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-5 w-5 text-slate-400" />
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-4"
            >
              <a
                href="#iletisim"
                onClick={(e) => handleLinkClick(e, '#iletisim')}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] py-3.5 text-base font-semibold text-white shadow-lg shadow-blue-600/30"
              >
                Teklif Alın
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <div className="flex flex-col items-center gap-1 text-center text-sm text-slate-400">
                <a href={CONTACT_INFO.phoneHref} className="font-semibold text-white">
                  {CONTACT_INFO.phoneDisplay}
                </a>
                <p className="text-xs">{CONTACT_INFO.address}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
