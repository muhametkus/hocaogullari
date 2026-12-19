import { ArrowUpRight, Phone, Mail, MapPin } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="relative bg-[#0B1120] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Left Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#anasayfa"
              onClick={(e) => handleLink(e, '#anasayfa')}
              className="inline-flex items-center transition-opacity hover:opacity-90"
            >
              <BrandLogo variant="on-dark" className="h-10 sm:h-11 w-auto" />
            </a>

            <p className="max-w-xs text-sm leading-relaxed text-slate-400">
              1983&apos;ten beri güvenli, dakik ve konforlu taşımacılık hizmeti sunuyoruz.
            </p>

            <a
              href="#iletisim"
              onClick={(e) => handleLink(e, '#iletisim')}
              className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-colors hover:bg-blue-500"
            >
              <span>Teklif Alın</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">
              Hızlı Erişim
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { label: 'Anasayfa', href: '#anasayfa' },
                { label: 'Hakkımızda', href: '#hakkimizda' },
                { label: 'Hizmetlerimiz', href: '#hizmetlerimiz' },
                { label: 'İletişim', href: '#iletisim' },
                { label: 'Teklif Al', href: '#iletisim' },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLink(e, item.href)}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">
              Hizmetlerimiz
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                'Personel Taşımacılığı',
                'Öğrenci Taşımacılığı',
                'Özel Taşımacılık',
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#hizmetlerimiz"
                    onClick={(e) => handleLink(e, '#hizmetlerimiz')}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">
              İletişim
            </h4>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#2563EB] shrink-0" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-[#2563EB] shrink-0" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Hocaoğulları Turizm. Tüm hakları saklıdır.</p>
          <p className="text-slate-500">Pendik, İstanbul · Kurumsal Taşımacılık</p>
        </div>
      </div>
    </footer>
  );
}
