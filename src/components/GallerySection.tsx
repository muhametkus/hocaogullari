'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/siteData';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  // Keyboard navigation (Escape, ArrowLeft, ArrowRight)
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section id="galeri" className="relative bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0F2557]/8 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#0F2557]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
              Galeri
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F2557]">
              Filomuzdan Kareler
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-slate-600">
            Modern araçlarımız, ferah iç kabinlerimiz ve profesyonel operasyon standartlarımızdan
            seçkin görüntüler.
          </p>
        </motion.div>

        {/* 6-Image Bento Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[220px] sm:auto-rows-[240px] gap-4 sm:gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative overflow-hidden rounded-2xl bg-[#0F2557] text-left focus:outline-none focus:ring-2 focus:ring-[#2563EB] ${item.spanClass}`}
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Hover Dark Navy Overlay with Magnifier & "Görüntüle" */}
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0F2557]/80 opacity-0 backdrop-blur-[2px] transition-all duration-350 group-hover:opacity-100 p-4 text-center">
                <div className="flex h-12 w-12 translate-y-3 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-lg transition-transform duration-350 group-hover:translate-y-0">
                  <Search className="h-5 w-5" />
                </div>
                <span className="mt-3 translate-y-3 font-display text-sm font-bold uppercase tracking-[0.2em] text-white transition-transform duration-350 delay-75 group-hover:translate-y-0">
                  Görüntüle
                </span>
                <span className="mt-1 translate-y-3 text-xs text-slate-300 transition-transform duration-350 delay-100 group-hover:translate-y-0">
                  {item.title}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Modern Lightbox Modal with AnimatePresence */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0B1120]/94 backdrop-blur-md p-4 sm:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Galeriyi kapat"
              className="absolute top-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition-colors hover:bg-[#2563EB]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Prev Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Önceki fotoğraf"
              className="absolute left-4 sm:left-8 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition-colors hover:bg-[#2563EB]"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Sonraki fotoğraf"
              className="absolute right-4 sm:right-8 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition-colors hover:bg-[#2563EB]"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* Image Display */}
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full flex flex-col items-center"
            >
              <img
                src={activeItem.src}
                alt={activeItem.title}
                className="max-h-[76vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl ring-1 ring-white/15"
              />
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 w-full max-w-3xl px-2 text-white">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
                    {activeItem.category}
                  </span>
                  <h3 className="mt-0.5 font-display text-lg font-bold">{activeItem.title}</h3>
                </div>
                <span className="rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-slate-300">
                  {activeIndex + 1} / {GALLERY_ITEMS.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
