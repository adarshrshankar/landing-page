import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from './components/Navigation';
import HeroSection from './sections/HeroSection';
import MenuSection from './sections/MenuSection';
import ARSection from './sections/ARSection';
import UpdatesSection from './sections/UpdatesSection';
import KochiSection from './sections/KochiSection';
import ROISection from './sections/ROISection';
import ContactSection from './sections/ContactSection';
import Preloader from './components/Preloader';
import BrandTicker from './components/BrandTicker';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [loading, setLoading] = useState(true);
  const [assetsLoaded, setAssetsLoaded] = useState(false);

  useEffect(() => {
    // Wait for window load
    const handleLoad = () => {
      setAssetsLoaded(true);
    };

    if (document.readyState === 'complete') {
      setAssetsLoaded(true);
    } else {
      window.addEventListener('load', handleLoad);
    }

    return () => {
      window.removeEventListener('load', handleLoad);
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <div className="relative bg-white text-[#1a1a1a]">
      <Preloader
        loaded={assetsLoaded}
        onComplete={() => setLoading(false)}
      />

      {/* Navigation */}
      <Navigation />



      {/* Sections */}
      <main className={`relative transition-opacity duration-700 ${loading ? 'opacity-0 invisible' : 'opacity-100 visible'}`}>
        <HeroSection key={loading ? 'pre-load' : 'loaded'} />
        <BrandTicker />
        <MenuSection />
        <ARSection />
        <UpdatesSection />
        <KochiSection />
        <ROISection />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
