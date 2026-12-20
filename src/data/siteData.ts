export interface HeroSlide {
  id: string;
  number: string;
  tag: string;
  title: string;
  subtitle: string;
  image: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

export interface FleetVehicle {
  id: string;
  badge: string;
  name: string;
  capacity: string;
  description: string;
  image: string;
  features: string[];
  serviceType: 'Personel Taşımacılığı' | 'Öğrenci Taşımacılığı' | 'Özel Taşımacılık';
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  highlights: string[];
  iconName: 'briefcase' | 'graduation' | 'sparkles';
}

export interface ValueProp {
  id: string;
  title: string;
  description: string;
  iconName: 'shield' | 'clock' | 'award';
}

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: string;
  spanClass: string;
}

export const CONTACT_INFO = {
  company: 'HOCAOĞULLARI TURİZM',
  since: "1983'ten Beri",
  phoneDisplay: '0 216 396 97 81',
  phoneHref: 'tel:+902163969781',
  email: 'info@hocaogullariturizm.com.tr',
  emailHref: 'mailto:info@hocaogullariturizm.com.tr',
  address: 'Fevziçakmak mh. Cemal Gürsel cd. No:115/31, Kaynarca, Pendik / İstanbul',
  mapsDirectionsHref:
    'https://www.google.com/maps/dir/?api=1&destination=Fevzi+%C3%87akmak,+Cemal+G%C3%BCrsel+Cd.+No:115,+34899+Pendik/%C4%B0stanbul',
  mapsEmbedSrc:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3016.7262390252686!2d29.260072876813375!3d40.877881671368804!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cadc9d94d89659%3A0xbcc7cad14b235839!2sFevzi%20%C3%87akmak%2C%20Cemal%20G%C3%BCrsel%20Cd.%20No%3A115%2C%2034899%20Pendik%2F%C4%B0stanbul!5e0!3m2!1str!2str!4v1797724816167!5m2!1str!2str',
};

export const NAV_LINKS = [
  { label: 'Anasayfa', href: '#anasayfa' },
  { label: 'Hakkımızda', href: '#hakkimizda' },
  { label: 'Hizmetlerimiz', href: '#hizmetlerimiz' },
  { label: 'Araç Filomuz', href: '#filomuz' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'İletişim', href: '#iletisim' },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'personel',
    number: '01',
    tag: 'Güvenli · Dakik · Konforlu',
    title: 'Personel Taşımacılığı',
    subtitle:
      "İşletmeniz için güvenilir ve profesyonel ulaşım çözümleri. 1983'ten beri kesintisiz hizmet.",
    image: '/images/sprinter.jpg',
    primaryCta: { label: 'Teklif Alın', href: '#iletisim' },
    secondaryCta: { label: 'Hizmetlerimiz', href: '#hizmetlerimiz' },
  },
  {
    id: 'ogrenci',
    number: '02',
    tag: 'Güvenlik Önce Gelir',
    title: 'Öğrenci Taşımacılığı',
    subtitle:
      'Geleceğimizi emanet ettiğimiz öğrencileri güvenle okullarına ulaştırıyoruz.',
    image: '/images/isuzu.jpg',
    primaryCta: { label: 'Detaylı Bilgi', href: '#hizmetlerimiz' },
    secondaryCta: { label: 'İletişim', href: '#iletisim' },
  },
  {
    id: 'ozel',
    number: '03',
    tag: 'Her Organizasyonda Yanınızda',
    title: 'Özel Taşımacılık',
    subtitle:
      'Düğün, gezi, toplantı ve özel etkinlikleriniz için esnek taşımacılık çözümleri.',
    image: '/images/travego.jpg',
    primaryCta: { label: 'Bize Ulaşın', href: '#iletisim' },
    secondaryCta: { label: 'Hizmetlerimiz', href: '#hizmetlerimiz' },
  },
];

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: 'sprinter',
    badge: 'En Popüler',
    name: 'Mercedes-Benz Sprinter',
    capacity: '16 + 1 Kişilik',
    description:
      'Konforlu personel servisi, klimalı, ergonomik koltuk düzeni.',
    image: '/images/sprinter.jpg',
    features: ['Çift Bölgeli Klima', 'Ergonomik Koltuklar', 'GPS & Araç Takip', 'Yüksek Güvenlik Donanımı'],
    serviceType: 'Personel Taşımacılığı',
  },
  {
    id: 'travego',
    badge: 'Büyük Gruplar',
    name: 'Mercedes-Benz Travego',
    capacity: '50 + 1 Kişilik',
    description: 'Şehirlerarası konforlu otobüs, tam donanımlı.',
    image: '/images/travego.jpg',
    features: ['Geniş Bagaj Hacmi', 'Multimedya & Wi-Fi', 'Uzun Yol Konforu', 'Tam Kapsamlı Sigorta'],
    serviceType: 'Özel Taşımacılık',
  },
  {
    id: 'isuzu',
    badge: 'Orta Gruplar',
    name: 'Isuzu',
    capacity: '27 Kişilik',
    description: 'Geniş iç hacimli, konforlu orta boy araç.',
    image: '/images/isuzu.jpg',
    features: ['Panoramik Camlar', 'Üstün Manevra Kabiliyeti', 'Emniyet Kemerli Koltuklar', 'Periyodik Bakımlı'],
    serviceType: 'Öğrenci Taşımacılığı',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'personel',
    number: '01',
    title: 'Personel Taşımacılığı',
    description:
      'Konforlu araçlarımız ve güler yüzlü profesyonel kadromuzla kurumunuzun personel taşımacılığını üstleniyoruz.',
    highlights: ['Konforlu Araçlar', 'Güler Yüzlü Hizmet', 'Dakik Ulaşım'],
    iconName: 'briefcase',
  },
  {
    id: 'ogrenci',
    number: '02',
    title: 'Öğrenci Taşımacılığı',
    description:
      'Geleceğimizi emanet ettiğimiz öğrencilerimizi güvenli ve konforlu biçimde okullarına ulaştırıyoruz.',
    highlights: ['Güvenli Sürüş', 'Güler Yüzlü Hizmet', 'Deneyimli Şoförler'],
    iconName: 'graduation',
  },
  {
    id: 'ozel',
    number: '03',
    title: 'Özel Taşımacılık',
    description:
      'Düğün, toplantı ve gezi gibi özel organizasyonlarınız için esnek ve güvenilir taşımacılık.',
    highlights: ['Özel Organizasyon', 'Esnek Çözümler', '7/24 Destek'],
    iconName: 'sparkles',
  },
];

export const VALUE_PROPS: ValueProp[] = [
  {
    id: 'safe',
    title: 'Güvenli Yolculuk',
    description:
      'Tüm araçlarımız periyodik bakımdan geçmekte, sigortalı ve denetimli şekilde hizmet vermektedir.',
    iconName: 'shield',
  },
  {
    id: 'punctual',
    title: 'Dakik Hizmet',
    description:
      'Zamanında varış garantisi ile kurumsal müşterilerimizin operasyonlarını aksamadan yürütüyoruz.',
    iconName: 'clock',
  },
  {
    id: 'experience',
    title: '40+ Yıl Deneyim',
    description:
      "1983'ten beri binlerce müşteriye güvenilir hizmet. Deneyim ve güven bizi farklı kılıyor.",
    iconName: 'award',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    src: '/images/sprinter.jpg',
    title: 'Mercedes-Benz Sprinter — Personel Servisi',
    category: 'Personel Filosu',
    spanClass: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'g-2',
    src: '/images/gallery-1.jpg',
    title: 'Ferah ve Düzenli Servis İç Kabini',
    category: 'İç Konfor',
    spanClass: 'md:col-span-2 md:row-span-1',
  },
  {
    id: 'g-3',
    src: '/images/travego.jpg',
    title: 'Mercedes-Benz Travego — Şehirlerarası Otobüs',
    category: 'Büyük Gruplar',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'g-4',
    src: '/images/gallery-2.jpg',
    title: 'Hocaoğulları Araç Filosu',
    category: 'Filomuz',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
];
