import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrendingUp, Clock, Calculator, Settings } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ROISection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      // Simple reveal animation
      gsap.from(headlineRef.current, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          toggleActions: 'play none none reverse'
        }
      });

      gsap.from([leftCardRef.current, rightCardRef.current], {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 60%',
          toggleActions: 'play none none reverse'
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-white pb-24 md:pb-32">

      {/* 1. Yellow Header Section (Matches "Floor Manager" Top) */}
      <div className="relative bg-[#FFC529] pt-24 pb-32 md:pb-40 px-6 md:px-12 text-center">
        <div className="max-w-[1280px] mx-auto relative z-10">
          <div ref={headlineRef}>
            <h2 className="text-[clamp(32px,5vw,64px)] font-black text-[#1a1a1a] mb-6 leading-tight">
              Floor Manager <span className="text-white drop-shadow-sm">Efficiency</span>
            </h2>
            <p className="text-lg md:text-xl text-[#1a1a1a]/80 max-w-[600px] mx-auto font-medium">
              Optimize your dining hall with real-time stats and smart automation.
            </p>
          </div>
        </div>

        {/* Wave Separator (Transition to White) */}
        <div className="absolute bottom-0 left-0 w-full leading-[0]">
          <svg viewBox="0 0 1440 120" className="w-full h-[40px] md:h-[80px]" preserveAspectRatio="none">
            <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,42.7C672,32,768,32,864,42.7C960,53,1056,75,1152,80C1248,85,1344,75,1392,69.3L1440,64L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" fill="white"></path>
          </svg>
        </div>
      </div>

      {/* 2. Overlapping Cards Container */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-12 -mt-20">
        <div className="grid md:grid-cols-2 gap-8">

          {/* Card 1: ROI / Occupied */}
          <div
            ref={leftCardRef}
            className="rounded-[32px] p-8 md:p-12 relative overflow-hidden group bg-white shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-100"
          >
            {/* Hover Icon BG */}
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-700">
              <TrendingUp className="w-40 h-40 text-[#FFC529]" />
            </div>

            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-[#FFF7ED] flex items-center justify-center text-[#F59E0B]">
                  <TrendingUp className="w-7 h-7" />
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">REVENUE</span>
                  <span className="text-xl font-bold text-[#1a1a1a]">Average Impact</span>
                </div>
              </div>

              <div className="text-[clamp(56px,7vw,80px)] font-black text-[#1a1a1a] leading-none mb-4 tracking-tight">
                +18%
              </div>

              <p className="text-gray-500 text-lg mb-8 flex-grow">
                Increase in average order value when guests can see visual menus.
              </p>

              <button className="self-start inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gray-50 text-[#1a1a1a] font-bold hover:bg-[#FFC529] hover:text-white transition-all group/btn">
                <Calculator className="w-4 h-4" />
                Calculate <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          </div>

          {/* Card 2: Time Saved */}
          <div
            ref={rightCardRef}
            className="rounded-[32px] p-8 md:p-12 relative overflow-hidden group bg-white shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-100"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-700">
              <Clock className="w-40 h-40 text-[#FFC529]" />
            </div>

            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-[#EFF6FF] flex items-center justify-center text-[#3B82F6]">
                  <Clock className="w-7 h-7" />
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">EFFICIENCY</span>
                  <span className="text-xl font-bold text-[#1a1a1a]">Time Saved</span>
                </div>
              </div>

              <div className="text-[clamp(56px,7vw,80px)] font-black text-[#1a1a1a] leading-none mb-4 tracking-tight">
                8 hrs
              </div>

              <p className="text-gray-500 text-lg mb-8 flex-grow">
                Saved per month on menu updates, printing costs, and staff coordination.
              </p>

              <button className="self-start inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gray-50 text-[#1a1a1a] font-bold hover:bg-[#3B82F6] hover:text-white transition-all group/btn">
                <Settings className="w-4 h-4" />
                Explore <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
