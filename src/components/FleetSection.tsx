'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, ArrowUpRight, CheckCircle2, X, ShieldCheck } from 'lucide-react';
import { FLEET_VEHICLES, type FleetVehicle } from '../data/siteData';

interface FleetSectionProps {
  onRequestQuote: (serviceType: FleetVehicle['serviceType']) => void;
}

export function FleetSection({ onRequestQuote }: FleetSectionProps) {
  const [selectedVehicle, setSelectedVehicle] = useState<FleetVehicle | null>(null);

  return (
    <section id="filomuz" className="relative bg-[#F8FAFC] py-20 sm:py-28 overflow-hidden">
      {/* Subtle metallic background accent */}
      <div className="pointer-events-none absolute top-0 right-0 h-96 w-96 rounded-full bg-[#0F2557]/[0.04] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#0F2557]/8 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#0F2557]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
            Filomuz
          </div>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F2557]">
            Araç Filomuz
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Modern ve konforlu araç filomuzla ihtiyacınıza en uygun çözümü sunuyoruz.
          </p>
        </motion.div>

        {/* Fleet Cards Grid */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {FLEET_VEHICLES.map((vehicle, idx) => (
            <motion.article
              key={vehicle.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className="group fleet-card-glow relative flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-200/90 shadow-sm"
            >
              {/* Image Container */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0F2557]">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                {/* Bottom Navy Glow Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2557]/85 via-[#0F2557]/15 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold tracking-wide shadow-md backdrop-blur-md ${
                      idx === 0
                        ? 'bg-[#D97706] text-white'
                        : 'bg-[#0F2557]/90 text-white ring-1 ring-white/20'
                    }`}
                  >
                    {vehicle.badge}
                  </span>
                </div>

                {/* Capacity Pill */}
                <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md ring-1 ring-white/20">
                  <Users className="h-3.5 w-3.5 text-blue-300" />
                  <span>{vehicle.capacity}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="relative flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F2557] transition-colors group-hover:text-[#2563EB]">
                  {vehicle.name}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed flex-1">
                  {vehicle.description}
                </p>

                {/* Feature Chips */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {vehicle.features.slice(0, 2).map((feat) => (
                    <span
                      key={feat}
                      className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2 className="h-3 w-3 text-[#2563EB]" />
                      {feat}
                    </span>
                  ))}
                </div>

                {/* Sliding CTA Button */}
                <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedVehicle(vehicle)}
                    className="text-sm font-semibold text-[#0F2557] transition-colors hover:text-[#2563EB]"
                  >
                    Detaylı İncele
                  </button>

                  <button
                    type="button"
                    onClick={() => onRequestQuote(vehicle.serviceType)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0F2557] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-all duration-300 group-hover:bg-[#2563EB] group-hover:translate-x-0.5 shadow-sm"
                  >
                    <span>Teklif Al</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>

                {/* Bottom Animated Navy Glow Line */}
                <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#0F2557] via-[#2563EB] to-[#94A3B8] transition-transform duration-500 group-hover:scale-x-100" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Vehicle Detail Modal */}
      <AnimatePresence>
        {selectedVehicle && (
          <motion.div
            key="vehicle-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVehicle(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1120]/80 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedVehicle(null)}
                aria-label="Kapat"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1120]/70 text-white backdrop-blur-md transition-colors hover:bg-[#2563EB]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[16/9] w-full bg-[#0F2557]">
                <img
                  src={selectedVehicle.image}
                  alt={selectedVehicle.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between">
                  <div>
                    <span className="inline-block rounded-full bg-[#2563EB] px-3 py-1 text-xs font-bold text-white">
                      {selectedVehicle.badge}
                    </span>
                    <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-white">
                      {selectedVehicle.name}
                    </h3>
                  </div>
                  <span className="rounded-xl bg-white/15 px-3.5 py-2 text-sm font-semibold text-white backdrop-blur-md ring-1 ring-white/20">
                    {selectedVehicle.capacity}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-slate-600 leading-relaxed">{selectedVehicle.description}</p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedVehicle.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-2.5 rounded-xl bg-slate-50 p-3 border border-slate-100"
                    >
                      <ShieldCheck className="h-4 w-4 text-[#2563EB] shrink-0" />
                      <span className="text-sm font-medium text-slate-800">{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedVehicle(null)}
                    className="rounded-full px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
                  >
                    Kapat
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const type = selectedVehicle.serviceType;
                      setSelectedVehicle(null);
                      onRequestQuote(type);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-500 transition-colors"
                  >
                    Bu Araç İçin Teklif Al
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
