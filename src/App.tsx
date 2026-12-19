import { useEffect, useRef, useState, useCallback } from 'react';
import Lenis from 'lenis';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSlider } from './components/HeroSlider';
import { FleetSection } from './components/FleetSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyUsSection } from './components/WhyUsSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import type { FleetVehicle } from './data/siteData';

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [preselectedService, setPreselectedService] = useState('Personel Taşımacılığı');

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToHref = useCallback((href: string) => {
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64, duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleRequestQuote = useCallback(
    (serviceType: FleetVehicle['serviceType'] | string) => {
      setPreselectedService(serviceType);
      scrollToHref('#iletisim');
    },
    [scrollToHref]
  );

  const handleScrollTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-900">
      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}

      <Navbar onNavigate={scrollToHref} />

      <main>
        <HeroSlider onNavigate={scrollToHref} />
        <FleetSection onRequestQuote={handleRequestQuote} />
        <ServicesSection onSelectService={handleRequestQuote} />
        <WhyUsSection />
        <GallerySection />
        <ContactSection preselectedService={preselectedService} />
      </main>

      <Footer onNavigate={scrollToHref} />
      <FloatingActions onScrollTop={handleScrollTop} />
    </div>
  );
}

export default App;
