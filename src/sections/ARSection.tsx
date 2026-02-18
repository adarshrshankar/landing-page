import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Smartphone, Link2 } from 'lucide-react';
import ARIllustration from '../components/illustrations/ARIllustration';

gsap.registerPlugin(ScrollTrigger);

export default function ARSection() {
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
        { x: -50, opacity: 0, rotateY: 10 },
        {
          x: 0,
          opacity: 1,
          rotateY: 0,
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
      {/* Content */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-12 items-center">

        {/* Text Side (Left) -- Swapped order for variety */}
        <div ref={headlineRef} className="md:col-span-6 order-2 md:order-1">
          <div className="inline-block px-3 py-1 rounded-full bg-[#FFC529]/10 text-[#FFC529] font-bold text-xs uppercase tracking-wider mb-6">
            AR Preview
          </div>
          <h2 className="text-[clamp(40px,5vw,64px)] font-black text-[#1a1a1a] mb-6 leading-none">
            SEE IT BEFORE<br />YOU <span className="text-[#FFC529]">ORDER IT</span>
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed mb-8 max-w-[480px]">
            Give guests a true sense of portion, plating, and presentation. Reduce anxiety and increase appetite with immersive 3D previews.
          </p>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100">
              <div className="w-10 h-10 rounded-full bg-[#FFC529] flex items-center justify-center text-white">
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-[#1a1a1a]">App-less Experience</h4>
                <p className="text-xs text-gray-500">No downloads required. Works in browser.</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100">
              <div className="w-10 h-10 rounded-full bg-[#1a1a1a] flex items-center justify-center text-white">
                <Link2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-[#1a1a1a]">Universal Compatibility</h4>
                <p className="text-xs text-gray-500">Works on all modern iOS & Android devices.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Side (Right) */}
        <div ref={cardRef} className="md:col-span-6 order-1 md:order-2 flex justify-center">
          <div className="w-full max-w-[500px]">
            <ARIllustration />
          </div>
        </div>

      </div>
    </section>
  );
}
