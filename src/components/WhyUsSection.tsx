'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Clock, Award } from 'lucide-react';
import { VALUE_PROPS } from '../data/siteData';

const iconMap = {
  shield: ShieldCheck,
  clock: Clock,
  award: Award,
};

export function WhyUsSection() {
  return (
    <section id="hakkimizda" className="relative bg-[#F8FAFC] py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & 1983 Heritage Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0F2557]/8 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#0F2557]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />
              Hakkımızda · 1983&apos;ten Beri
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F2557]">
              Neden Hocaoğulları?
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 text-base text-slate-600 leading-relaxed"
          >
            1983 yılında İstanbul Pendik&apos;te temelleri atılan Hocaoğulları Turizm; kurumsal
            disiplin, güçlü araç filosu ve güler yüzlü hizmet anlayışıyla taşımacılıkta güvenin
            simgesidir.
          </motion.p>
        </div>

        {/* 3 Value Cards */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {VALUE_PROPS.map((prop, idx) => {
            const Icon = iconMap[prop.iconName];
            return (
              <motion.div
                key={prop.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-2xl bg-white p-8 border border-slate-200/90 shadow-sm transition-all duration-300 hover:border-[#0F2557]/25 hover:shadow-xl hover:shadow-[#0F2557]/8"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F2557] text-white shadow-lg shadow-[#0F2557]/20 transition-all duration-300 group-hover:bg-[#2563EB] group-hover:scale-105">
                  <Icon className="h-7 w-7" />
                </div>

                <h3 className="mt-6 font-display text-xl sm:text-2xl font-bold text-[#0F2557]">
                  {prop.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {prop.description}
                </p>

                <div className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-[#2563EB]/[0.05] transition-transform duration-500 group-hover:scale-150" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
