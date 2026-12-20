'use client';

import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Sparkles, Check, ArrowRight } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/siteData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const iconMap = {
  briefcase: Briefcase,
  graduation: GraduationCap,
  sparkles: Sparkles,
};

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="hizmetlerimiz"
      className="relative bg-[#0B1120] py-20 sm:py-28 text-white overflow-hidden"
    >
      {/* Subtle Background Accents */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#0F2557]/55 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
              Ne Yapıyoruz?
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Hizmetlerimiz
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Kurumsal ve bireysel müşterilerimize yönelik kapsamlı taşımacılık çözümleri.
            </p>
          </div>

          <div className="hidden md:block text-right">
            <span className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
              İstanbul Pendik Merkezli
            </span>
            <p className="mt-1 text-xs text-slate-500">Tüm İstanbul &amp; Şehirlerarası Operasyon</p>
          </div>
        </motion.div>

        {/* 3 Numbered Interactive Service Cards */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service: ServiceItem, idx: number) => {
            const Icon = iconMap[service.iconName];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.65, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0F2557]/60 to-[#0F2557]/25 p-7 sm:p-8 transition-all duration-500 hover:border-[#2563EB]/60 hover:shadow-[0_24px_60px_-20px_rgba(37,99,235,0.35)]"
              >
                {/* Top Number + Icon Row */}
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl sm:text-5xl font-extrabold tracking-tighter text-white/15 transition-colors duration-300 group-hover:text-[#2563EB]/70">
                      {service.number}
                    </span>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-blue-300 ring-1 ring-white/15 transition-all duration-300 group-hover:bg-[#2563EB] group-hover:text-white group-hover:scale-105">
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>

                  <h3 className="mt-7 font-display text-2xl font-bold text-white">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-slate-300/90 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Highlights */}
                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-slate-200">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2563EB]/25 text-blue-300">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Action */}
                <div className="mt-8 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-blue-300 transition-colors group-hover:text-white"
                  >
                    <span>Teklif Talep Et</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </button>
                </div>

                {/* Animated Top Accent Bar */}
                <div className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#2563EB] via-[#94A3B8] to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
