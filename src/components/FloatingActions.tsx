'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';

interface FloatingActionsProps {
  onScrollTop: () => void;
}

export function FloatingActions({ onScrollTop }: FloatingActionsProps) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            onClick={onScrollTop}
            aria-label="Yukarı çık"
            initial={{ opacity: 0, scale: 0.7, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 16 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0F2557] text-white shadow-lg shadow-[#0B1120]/30 ring-1 ring-white/20 transition-colors hover:bg-[#2563EB]"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Quick Phone Call Button */}
      <motion.a
        href={CONTACT_INFO.phoneHref}
        aria-label="Hemen Ara"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-lg shadow-blue-600/35 ring-1 ring-white/20 transition-colors hover:bg-blue-500"
      >
        <Phone className="h-5 w-5" />
      </motion.a>
    </div>
  );
}
