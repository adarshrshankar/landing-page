import { useRef, useLayoutEffect, type MouseEvent } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MagneticButton from '../components/MagneticButton';
import HeroIllustration from '../components/illustrations/HeroIllustration';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const heroImageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    // Simple fade in as we are shifting design
    const ctx = gsap.context(() => {
      gsap.from(headlineRef.current, { y: 30, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.5 });
      gsap.from(cardRef.current, { x: 30, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.7 });
    }, section!); // Assert non-null since we check !section above

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!heroImageRef.current) return;
    const { left, top, width, height } = heroImageRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / 30;
    const y = (e.clientY - top - height / 2) / 30;

    gsap.to(heroImageRef.current, {
      rotateY: x,
      rotateX: -y,
      duration: 0.5,
      ease: 'power2.out'
    });
  };

  const handleMouseLeave = () => {
    if (!heroImageRef.current) return;
    gsap.to(heroImageRef.current, { rotateY: 0, rotateX: 0, duration: 0.5, ease: 'power2.out' });
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-hidden bg-[#FFC529]"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Wave Separator at Bottom */}
      <div className="absolute bottom-0 left-0 w-full leading-[0]">
        <svg viewBox="0 0 1440 320" className="w-full h-auto block" preserveAspectRatio="none">
          <path fill="#ffffff" fillOpacity="1" d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-[1280px] px-6 md:px-12 grid md:grid-cols-12 gap-12 items-center">

        {/* Headline Block */}
        <div ref={headlineRef} className="md:col-span-7 pt-20 md:pt-0 text-center md:text-left">
          <div className="inline-block px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm mb-6 border border-black/5">
            <span className="text-xs font-bold text-[#1a1a1a] uppercase tracking-wide">QRAVE APP</span>
          </div>

          <h1 className="text-[clamp(48px,6vw,84px)] font-black text-[#1a1a1a] leading-[1.1] mb-8 tracking-tight">
            Bringing<br />
            Happiness with<br />
            <span className="text-white drop-shadow-md">delicious food</span><br />
            is our goal.
          </h1>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <MagneticButton className="h-14 px-8 rounded-full bg-[#1a1a1a] text-white font-bold text-lg hover:bg-black/80 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
              Get Started
            </MagneticButton>
            <MagneticButton className="h-14 px-8 rounded-full bg-white text-[#1a1a1a] font-bold text-lg hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
              Watch Video
            </MagneticButton>
          </div>
        </div>

        {/* Right Visual (Cartoon Illustration) */}
        <div ref={cardRef} className="md:col-span-5 relative mt-10 md:mt-0 flex justify-center">
          <div className="relative w-full max-w-[500px]">
            <HeroIllustration />
          </div>
        </div>

      </div>
    </section>
  );
}
