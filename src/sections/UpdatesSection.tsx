import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RefreshCw, Calendar, ToggleLeft } from 'lucide-react';
import UpdatesIllustration from '../components/illustrations/UpdatesIllustration';

gsap.registerPlugin(ScrollTrigger);

export default function UpdatesSection() {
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
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 65%',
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
    <section ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden bg-white">
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-12 items-center">

        <div ref={headlineRef} className="md:col-span-6">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="p-2 rounded-lg bg-[#FFC529]/10">
              <RefreshCw className="w-5 h-5 text-[#FFC529]" />
            </div>
            <span className="text-[#1a1a1a] font-bold tracking-widest uppercase text-xs">Real-time Sync</span>
          </div>
          <h2 className="text-[clamp(44px,6vw,84px)] font-black text-[#1a1a1a] mb-6 leading-none">
            INSTANT<br /><span className="text-[#FFC529]">UPDATES</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-500 leading-relaxed mb-8 max-w-[480px]">
            Change prices, add specials, fix typos—in real time. No reprints. No delays. Just hit save.
          </p>

          <div className="flex flex-col gap-6">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-[#FFC529]">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-[#1a1a1a]">Seasonal Menus</h4>
                <p className="text-sm text-gray-500">Auto-publish menus for breakfast, lunch, or holidays.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-[#FFC529]">
                <ToggleLeft className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-[#1a1a1a]">86 Items Instantly</h4>
                <p className="text-sm text-gray-500">Sold out? Mark it unavailable with one tap.</p>
              </div>
            </div>
          </div>
        </div>

        <div ref={cardRef} className="md:col-span-6 flex justify-center">
          <div className="w-full max-w-[500px]">
            <UpdatesIllustration />
          </div>
        </div>

      </div>
    </section>
  );
}
