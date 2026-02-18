import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionIndex: number) => {
    const sections = document.querySelectorAll('section');
    if (sections[sectionIndex]) {
      sections[sectionIndex].scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <div className={`fixed top-0 left-0 right-0 z-[100] flex justify-center transition-all duration-300 ${isScrolled ? 'pt-4' : 'pt-6'}`}>
        <nav
          className={`
            relative z-[100] flex items-center justify-between transition-all duration-500 ease-out
            ${isScrolled
              ? 'w-[90%] md:w-[600px] h-14 rounded-full bg-white/90 backdrop-blur-xl border border-gray-200 shadow-lg px-6'
              : 'w-full px-6 md:px-12 h-20 bg-transparent'
            }
          `}
        >
          <div className="w-full flex items-center justify-between">
            {/* Logo */}
            <a
              href="#"
              className="text-xl md:text-2xl font-black tracking-tighter text-[#1a1a1a]"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              QRAVE
            </a>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {['Product', 'Features', 'Pricing', 'Contact'].map((item, i) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={(e) => {
                    e.preventDefault();
                    // Map item to original section index for scrollToSection
                    const sectionMap: { [key: string]: number } = {
                      'product': 1,
                      'features': 3,
                      'pricing': 5,
                      'contact': 6
                    };
                    scrollToSection(sectionMap[item.toLowerCase()]);
                  }}
                  className="text-sm font-semibold text-[#1a1a1a]/70 hover:text-[#1a1a1a] transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* CTA Button (Desktop - Only appears when scrolled) */}
            <button
              className={`
                hidden md:block btn-accent px-5 py-2 h-9 text-xs rounded-full transition-all duration-300 transform
                ${isScrolled ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none absolute right-6'}
              `}
            >
              Get Started
            </button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-[#1a1a1a] p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-[90] bg-[#0B0D10] transition-all duration-500 ease-out ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none delay-100'
          }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {[
            { label: 'Product', index: 1 },
            { label: 'Features', index: 3 },
            { label: 'Pricing', index: 5 },
            { label: 'Contact', index: 6 }
          ].map((item, i) => (
            <button
              key={item.label}
              onClick={() => scrollToSection(item.index)}
              className={`text-3xl font-bold text-[#F5F7FF] transition-all duration-500 delay-[${i * 50}ms] ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
            >
              {item.label}
            </button>
          ))}
          <button className={`mt-8 btn-accent text-lg px-8 py-4 transition-all duration-500 delay-300 ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            Get Started
          </button>
        </div>
      </div>
    </>
  );
}
