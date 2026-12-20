'use client';

import { useState, useEffect, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Send, CheckCircle2, AlertCircle, Clock, Navigation } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';

interface ContactSectionProps {
  preselectedService: string;
}

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState('Personel Taşımacılığı');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setServiceType(preselectedService);
    }
  }, [preselectedService]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;

    setIsSubmitting(true);
    setErrorMsg(null);
    setShowSuccess(false);

    try {
      const response = await fetch('/api/teklif', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          phone,
          serviceType,
          message,
        }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setErrorMsg(data.error ?? 'Mesaj gönderilemedi. Lütfen tekrar deneyiniz.');
        return;
      }

      setShowSuccess(true);
      setFullName('');
      setPhone('');
      setMessage('');

      setTimeout(() => {
        setShowSuccess(false);
      }, 5000);
    } catch {
      setErrorMsg('Sunucuya bağlanılamadı. Lütfen telefon hattımızdan bize ulaşınız.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="iletisim" className="relative bg-[#F8FAFC] py-16 sm:py-24 lg:py-28 overflow-hidden">
      {/* Decorative accent */}
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#2563EB]/[0.06] blur-3xl" />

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
            İletişim &amp; Teklif
          </div>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F2557]">
            Hemen İletişime Geçin
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed">
            Taşımacılık ihtiyaçlarınız için bize ulaşın. Sizin için özel çözüm üretelim.
          </p>
        </motion.div>

        {/* Balanced Two-Column Grid */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Compact Contact Cards without Awkward Empty Space */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col justify-between gap-4"
          >
            {/* Phone */}
            <a
              href={CONTACT_INFO.phoneHref}
              className="group flex items-center gap-4 rounded-2xl bg-white p-4 sm:p-5 border border-slate-200/90 shadow-sm transition-all duration-300 hover:border-[#2563EB]/40 hover:shadow-md"
            >
              <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F2557] text-white transition-colors group-hover:bg-[#2563EB]">
                <Phone className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Telefon
                </span>
                <div className="mt-0.5 font-display text-base sm:text-lg font-bold text-[#0F2557] group-hover:text-[#2563EB] transition-colors">
                  {CONTACT_INFO.phoneDisplay}
                </div>
              </div>
            </a>

            {/* Email */}
            <a
              href={CONTACT_INFO.emailHref}
              className="group flex items-center gap-4 rounded-2xl bg-white p-4 sm:p-5 border border-slate-200/90 shadow-sm transition-all duration-300 hover:border-[#2563EB]/40 hover:shadow-md"
            >
              <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F2557] text-white transition-colors group-hover:bg-[#2563EB]">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  E-Posta
                </span>
                <div className="mt-0.5 font-display text-sm sm:text-base lg:text-lg font-bold text-[#0F2557] break-all group-hover:text-[#2563EB] transition-colors">
                  {CONTACT_INFO.email}
                </div>
              </div>
            </a>

            {/* Address (Natural Compact Height — No Extra White Gap) */}
            <div className="flex items-start gap-4 rounded-2xl bg-white p-4 sm:p-5 border border-slate-200/90 shadow-sm">
              <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F2557] text-white">
                <MapPin className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Adres
                </span>
                <p className="mt-1 text-sm sm:text-base font-medium text-slate-700 leading-relaxed">
                  {CONTACT_INFO.address}
                </p>
                <a
                  href={CONTACT_INFO.mapsDirectionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#0F2557]/8 px-3.5 py-2 text-xs font-semibold text-[#0F2557] transition-colors hover:bg-[#2563EB] hover:text-white"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>Yol Tarifi Al</span>
                </a>
              </div>
            </div>

            {/* 7/24 Support Banner */}
            <div className="flex items-center gap-3.5 rounded-2xl bg-[#0F2557] px-4 py-4 sm:px-5 sm:py-5 text-white">
              <Clock className="h-5 w-5 text-[#D97706] shrink-0" />
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                <strong className="text-white">7/24 Operasyon Desteği:</strong> Acil servis ve
                filo talepleriniz için her an ulaşabilirsiniz.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Quote Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex"
          >
            <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-3xl bg-white p-5 sm:p-7 lg:p-8 border border-slate-200/90 shadow-xl shadow-[#0F2557]/6">
              <div>
                <div className="mb-5">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F2557]">
                    Teklif Formu
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-500">
                    Bilgilerinizi bırakın, operasyon ekibimiz en kısa sürede sizi arasın.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5"
                      >
                        Ad ve Soyad
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Örn. Ahmet Yılmaz"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 sm:py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#2563EB]/10"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5"
                      >
                        Telefon Numarası
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="0 (5XX) XXX XX XX"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 sm:py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#2563EB]/10"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5">
                      Hizmet Türü Seçimi
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {[
                        'Personel Taşımacılığı',
                        'Öğrenci Taşımacılığı',
                        'Özel Taşımacılık',
                        'Diğer',
                      ].map((option) => {
                        const active = serviceType === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setServiceType(option)}
                            className={`rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-semibold transition-all ${
                              active
                                ? 'border-[#2563EB] bg-[#2563EB]/8 text-[#0F2557] ring-2 ring-[#2563EB]/20'
                                : 'border-slate-200 bg-slate-50/60 text-slate-600 hover:border-slate-300 hover:bg-white'
                            }`}
                          >
                            {option.replace(' Taşımacılığı', '')}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5"
                    >
                      Mesajınız
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Güzergah, kişi sayısı, araç tercihi veya tarih bilgilerini paylaşabilirsiniz..."
                      className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 sm:py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#2563EB]/10"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#0F2557] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#0F2557]/25 transition-all hover:bg-[#2563EB] disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    ) : (
                      <>
                        <span>Mesajı Gönder</span>
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </motion.button>
                </form>
              </div>

              {/* Error Alert */}
              <AnimatePresence>
                {errorMsg && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="mt-4 flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-3.5 text-red-900"
                  >
                    <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />
                    <p className="text-xs sm:text-sm font-medium">{errorMsg}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Success Toast Overlay */}
              <AnimatePresence>
                {showSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 16, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 12, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-4 flex items-center gap-3.5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold">
                        Mesajınız Başarıyla İletildi!
                      </p>
                      <p className="text-xs text-emerald-700 mt-0.5">
                        Teşekkür ederiz. Operasyon ekibimiz en kısa sürede sizinle iletişime
                        geçecektir.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Embedded Google Map Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 sm:mt-10 overflow-hidden rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-[#0F2557]/6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 px-5 py-4 sm:px-8 sm:py-5">
            <div className="flex items-start sm:items-center gap-3.5 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F2557] text-white">
                <MapPin className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-base sm:text-lg font-bold text-[#0F2557]">
                  Konumumuz
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  {CONTACT_INFO.address}
                </p>
              </div>
            </div>

            <a
              href={CONTACT_INFO.mapsDirectionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition-all hover:bg-[#0F2557] shrink-0"
            >
              <Navigation className="h-4 w-4" />
              <span>Yol Tarifi Al</span>
            </a>
          </div>

          <div className="relative h-[280px] sm:h-[360px] lg:h-[400px] w-full bg-slate-100">
            <iframe
              title="Hocaoğulları Turizm Konum Haritası"
              src={CONTACT_INFO.mapsEmbedSrc}
              className="h-full w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
