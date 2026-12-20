'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';
import { HERO_SLIDES } from '../data/siteData';

interface HeroSliderProps {
  onNavigate: (href: string) => void;
}

const SLIDE_DURATION = 6500;

export function HeroSlider({ onNavigate }: HeroSliderProps) {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, SLIDE_DURATION);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide, current]);

  const slide = HERO_SLIDES[current];

  return (
    <section
      id="anasayfa"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#0B1120] flex items-center"
    >
      {/* Background Vehicle Images with Ken Burns Effect */}
      <AnimatePresence mode="sync">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{
            opacity: 1,
            scale: 1.0,
            x: ['0%', '-1.5%'],
          }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{
            opacity: { duration: 1.0, ease: 'easeInOut' },
            scale: { duration: 7.5, ease: 'easeOut' },
            x: { duration: 7.5, ease: 'linear' },
          }}
          className="absolute inset-0 z-0"
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="h-full w-full object-cover object-center"
          />
          {/* Deep Corporate Navy Overlays for Readability & Prestige */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1120]/90 via-[#0F2557]/60 to-[#0B1120]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-[#0B1120]/45" />
        </motion.div>
      </AnimatePresence>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-28">
        <div className="max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-6"
            >
              {/* Top Tag with clip-path reveal */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 24, clipPath: 'inset(100% 0 0 0)' },
                  visible: {
                    opacity: 1,
                    y: 0,
                    clipPath: 'inset(0% 0 0 0)',
                    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                  },
                  exit: {
                    opacity: 0,
                    y: -16,
                    clipPath: 'inset(0 0 100% 0)',
                    transition: { duration: 0.35 },
                  },
                }}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur-md"
              >
                <ShieldCheck className="h-4 w-4 text-[#D97706]" />
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-slate-100">
                  {slide.tag}
                </span>
              </motion.div>

              {/* Main Headline with clip-path reveal */}
              <motion.h1
                variants={{
                  hidden: { opacity: 0, y: 40, clipPath: 'inset(100% 0 0 0)' },
                  visible: {
                    opacity: 1,
                    y: 0,
                    clipPath: 'inset(0% 0 0 0)',
                    transition: { duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] },
                  },
                  exit: {
                    opacity: 0,
                    y: -25,
                    clipPath: 'inset(0 0 100% 0)',
                    transition: { duration: 0.35 },
                  },
                }}
                className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight text-white"
              >
                {slide.title}
              </motion.h1>

              {/* Subtitle with clip-path reveal */}
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 28, clipPath: 'inset(100% 0 0 0)' },
                  visible: {
                    opacity: 1,
                    y: 0,
                    clipPath: 'inset(0% 0 0 0)',
                    transition: { duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] },
                  },
                  exit: {
                    opacity: 0,
                    y: -18,
                    clipPath: 'inset(0 0 100% 0)',
                    transition: { duration: 0.3 },
                  },
                }}
                className="max-w-xl text-base sm:text-lg md:text-xl leading-relaxed text-slate-300"
              >
                {slide.subtitle}
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] },
                  },
                  exit: { opacity: 0, y: -12, transition: { duration: 0.25 } },
                }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <motion.a
                  href={slide.primaryCta.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(slide.primaryCta.href);
                  }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#2563EB] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-xl shadow-blue-600/35 transition-colors hover:bg-blue-500"
                >
                  <span>{slide.primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </motion.a>

                <motion.a
                  href={slide.secondaryCta.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(slide.secondaryCta.href);
                  }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                >
                  {slide.secondaryCta.label}
                </motion.a>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Slide Progress Controls (01 - 02 - 03) */}
      <div className="absolute bottom-6 left-0 right-0 z-20">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-start sm:items-end justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Slide Indicators with Progress Bars */}
          <div className="flex w-full sm:w-auto items-center gap-3 sm:gap-5">
            {HERO_SLIDES.map((s, idx) => {
              const isActive = idx === current;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setCurrent(idx)}
                  className="group flex flex-1 sm:flex-none flex-col items-start gap-2 text-left focus:outline-none"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-display text-xs sm:text-sm font-bold tracking-wider transition-colors ${
                        isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                      }`}
                    >
                      {s.number}
                    </span>
                    <span
                      className={`hidden md:inline text-xs font-medium transition-colors ${
                        isActive ? 'text-slate-200' : 'text-slate-400/80 group-hover:text-slate-300'
                      }`}
                    >
                      {s.title}
                    </span>
                  </div>
                  <div className="relative h-[3px] w-full sm:w-28 md:w-36 overflow-hidden rounded-full bg-white/20">
                    {isActive && (
                      <motion.div
                        key={`progress-${current}-${isPaused ? 'paused' : 'playing'}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isPaused ? 0.5 : 1 }}
                        transition={{
                          duration: isPaused ? 0.3 : SLIDE_DURATION / 1000,
                          ease: 'linear',
                        }}
                        className="h-full w-full origin-left bg-gradient-to-r from-[#2563EB] to-[#94A3B8]"
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Prev / Next Arrows */}
          <div className="hidden sm:flex items-center gap-2.5">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Önceki slayt"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white backdrop-blur-md transition-all hover:border-[#2563EB] hover:bg-[#2563EB]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Sonraki slayt"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white backdrop-blur-md transition-all hover:border-[#2563EB] hover:bg-[#2563EB]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
