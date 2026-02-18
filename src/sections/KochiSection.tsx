import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { Coffee, Users, Zap, ArrowRight } from 'lucide-react'; // Removed unused imports
import KochiIllustration from '../components/illustrations/KochiIllustration';

gsap.registerPlugin(ScrollTrigger);

export default function KochiSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const headline = headlineRef.current;
    const card = cardRef.current;

    if (!section || !bg || !headline || !card) return;

    const ctx = gsap.context(() => {
      // Reveal animations
      gsap.fromTo(headline.children,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo(card,
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Background parallax
      gsap.to(bg, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden bg-[#FFC529]">
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-12 items-center">

        <div ref={cardRef} className="md:col-span-5 flex justify-center order-2 md:order-1">
          <div className="relative w-full max-w-[450px] bg-white rounded-[40px] p-8 shadow-2xl skew-y-2">
            <KochiIllustration />

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-gray-50 text-center">
                <div className="font-black text-2xl text-[#FFC529]">50+</div>
                <div className="text-xs font-bold text-gray-400 uppercase">Cafés</div>
              </div>
              <div className="p-4 rounded-xl bg-gray-50 text-center">
                <div className="font-black text-2xl text-[#FFC529]">10k</div>
                <div className="text-xs font-bold text-gray-400 uppercase">Orders</div>
              </div>
            </div>
          </div>
        </div>

        <div ref={headlineRef} className="md:col-span-7 order-1 md:order-2 md:pl-12">
          <h2 className="text-[clamp(44px,6vw,96px)] font-black text-[#1a1a1a] mb-6 leading-none">
            BUILT FOR<br /><span className="text-white drop-shadow-md">KOCHI</span>
          </h2>
          <p className="text-lg md:text-xl text-[#1a1a1a]/80 leading-relaxed mb-8 max-w-[480px] font-medium">
            From Fort Kochi to Edappally, we're built for the city's café culture—fast, visual, and easy to try.
          </p>
          <button className="px-8 py-4 rounded-full bg-[#1a1a1a] text-white font-bold text-lg hover:scale-105 transition-transform shadow-lg hover:shadow-xl">
            Book a visit
          </button>
        </div>

      </div>
    </section>
  );
}
