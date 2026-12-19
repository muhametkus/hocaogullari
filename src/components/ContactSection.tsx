import { useState, useEffect, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Send, CheckCircle2, Clock } from 'lucide-react';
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

  useEffect(() => {
    if (preselectedService) {
      setServiceType(preselectedService);
    }
  }, [preselectedService]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setFullName('');
      setPhone('');
      setMessage('');

      setTimeout(() => {
        setShowSuccess(false);
      }, 5000);
    }, 650);
  };

  return (
    <section id="iletisim" className="relative bg-[#F8FAFC] py-20 sm:py-28 overflow-hidden">
      {/* Decorative accent */}
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#2563EB]/[0.06] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0F2557]/8 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#0F2557]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                İletişim &amp; Teklif
              </div>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F2557]">
                Hemen İletişime Geçin
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Taşımacılık ihtiyaçlarınız için bize ulaşın. Sizin için özel çözüm üretelim.
              </p>
            </div>

            <div className="space-y-4">
              {/* Phone */}
              <a
                href={CONTACT_INFO.phoneHref}
                className="group flex items-start gap-4 rounded-2xl bg-white p-5 border border-slate-200/90 shadow-sm transition-all duration-300 hover:border-[#2563EB]/40 hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F2557] text-white transition-colors group-hover:bg-[#2563EB]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Telefon
                  </span>
                  <div className="mt-0.5 font-display text-lg font-bold text-[#0F2557] group-hover:text-[#2563EB] transition-colors">
                    {CONTACT_INFO.phoneDisplay}
                  </div>
                </div>
              </a>

              {/* Email */}
              <a
                href={CONTACT_INFO.emailHref}
                className="group flex items-start gap-4 rounded-2xl bg-white p-5 border border-slate-200/90 shadow-sm transition-all duration-300 hover:border-[#2563EB]/40 hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F2557] text-white transition-colors group-hover:bg-[#2563EB]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    E-Posta
                  </span>
                  <div className="mt-0.5 font-display text-base sm:text-lg font-bold text-[#0F2557] break-all group-hover:text-[#2563EB] transition-colors">
                    {CONTACT_INFO.email}
                  </div>
                </div>
              </a>

              {/* Address */}
              <div className="flex items-start gap-4 rounded-2xl bg-white p-5 border border-slate-200/90 shadow-sm">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F2557] text-white">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Adres
                  </span>
                  <p className="mt-0.5 text-sm sm:text-base font-medium text-slate-700 leading-relaxed">
                    {CONTACT_INFO.address}
                  </p>
                </div>
              </div>

              {/* 7/24 Badge */}
              <div className="flex items-center gap-3 rounded-2xl bg-[#0F2557] px-5 py-4 text-white">
                <Clock className="h-5 w-5 text-[#D97706] shrink-0" />
                <p className="text-sm text-slate-200">
                  <strong className="text-white">7/24 Operasyon Desteği:</strong> Acil servis ve
                  filo talepleriniz için her an ulaşabilirsiniz.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Quote Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative overflow-hidden rounded-3xl bg-white p-6 sm:p-10 border border-slate-200/90 shadow-xl shadow-[#0F2557]/6">
              <div className="mb-8">
                <h3 className="font-display text-2xl font-bold text-[#0F2557]">
                  Teklif Formu
                </h3>
                <p className="mt-1.5 text-sm text-slate-500">
                  Bilgilerinizi bırakın, operasyon ekibimiz en kısa sürede sizi arasın.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-semibold text-slate-700 mb-2"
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
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#2563EB]/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-slate-700 mb-2"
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
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#2563EB]/10"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="serviceType"
                    className="block text-sm font-semibold text-slate-700 mb-2"
                  >
                    Hizmet Türü Seçimi
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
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
                          className={`rounded-xl border px-3.5 py-3 text-sm font-semibold transition-all ${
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
                    className="block text-sm font-semibold text-slate-700 mb-2"
                  >
                    Mesajınız
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Güzergah, kişi sayısı, araç tercihi veya tarih bilgilerini paylaşabilirsiniz..."
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#2563EB]/10"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#0F2557] px-6 py-4 text-base font-semibold text-white shadow-lg shadow-[#0F2557]/25 transition-all hover:bg-[#2563EB] disabled:opacity-70"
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

              {/* Success Toast Overlay */}
              <AnimatePresence>
                {showSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 12, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-6 flex items-center gap-3.5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900"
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
      </div>
    </section>
  );
}
