import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MenuIllustration from '../components/illustrations/MenuIllustration';

gsap.registerPlugin(ScrollTrigger);

export default function MenuSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      // Background Parallax
      // Removed as new design uses solid background

      // Animations
      gsap.from(titleRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
        }
      });

      gsap.from(cardsRef.current?.children || [], {
        opacity: 0,
        y: 60,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 60%',
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden bg-[#F9FAFB]">
      <div className="w-full max-w-[1280px] mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 ref={titleRef} className="text-[clamp(40px,5vw,64px)] font-black text-[#1a1a1a] mb-6 leading-tight">
              A Menu That<br />
              <span className="text-[#FFC529]">Pops.</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-[480px]">
              Replace boring PDF lists with interactive cards. Highlight bestsellers, show allergens, and make ordering irresistible.
            </p>

            <div ref={cardsRef} className="space-y-4">
              {[
                { title: 'Interactive Filters', desc: 'Let guests find Vegan or Spicy items instantly.' },
                { title: 'Smart Upsells', desc: 'Suggest drinks or sides automatically.' },
                { title: 'Live Inventory', desc: 'Out of stock items vanish automatically.' }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all">
                  <div className="mt-1 w-6 h-6 rounded-full bg-[#FFC529]/20 flex items-center justify-center text-[#FFC529] font-bold text-xs">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1a1a1a]">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="w-full max-w-[450px]">
              <MenuIllustration />
            </div>

            {/* Simple Background Blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#FFC529]/10 rounded-full blur-[60px] -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
