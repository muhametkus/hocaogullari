import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans, Montserrat } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '700'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Hocaoğulları Turizm | 1983'ten Beri Kurumsal Taşımacılık",
  description:
    "1983'ten beri İstanbul Pendik merkezli personel taşımacılığı, öğrenci taşımacılığı ve özel taşımacılık hizmetleri. Modern Mercedes-Benz Sprinter, Travego ve Isuzu araç filosu.",
  icons: {
    icon: '/images/hocaogullari-logo.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${inter.variable} ${plusJakartaSans.variable} ${montserrat.variable}`}
    >
      <body className="bg-[#0B1120] text-slate-900 antialiased selection:bg-[#2563EB] selection:text-white">
        {children}
      </body>
    </html>
  );
}
