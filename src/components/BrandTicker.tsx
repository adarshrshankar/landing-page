import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';

const BRANDS = [
    "The Burger Co.", "Café Noir", "Bistro 55", "Urban Spice", "Gourmet Hub",
    "The Burger Co.", "Café Noir", "Bistro 55", "Urban Spice", "Gourmet Hub"
];

export default function BrandTicker() {
    const sliderRef = useRef<HTMLDivElement>(null);
    const firstTextRef = useRef<HTMLDivElement>(null);
    const secondTextRef = useRef<HTMLDivElement>(null);
    const xPercent = useRef(0);
    const direction = -1;

    useLayoutEffect(() => {
        const animate = () => {
            if (xPercent.current <= -100) {
                xPercent.current = 0;
            }
            if (xPercent.current > 0) {
                xPercent.current = -100;
            }

            gsap.set(firstTextRef.current, { xPercent: xPercent.current });
            gsap.set(secondTextRef.current, { xPercent: xPercent.current });

            xPercent.current += 0.05 * direction;
            requestAnimationFrame(animate);
        }

        const animationId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationId);
    }, []);

    return (
        <div className="py-16 bg-gray-50 border-y border-gray-100">
            <div className="text-center mb-10">
                <p className="text-sm font-bold tracking-widest text-gray-400 uppercase">Trusted by 2000+ Outlets</p>
                <h3 className="text-2xl font-black text-[#1a1a1a] mt-2">Powering Top Brands</h3>
            </div>

            <div className="relative flex overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-gray-50 via-transparent to-gray-50 z-10 pointer-events-none" />

                <div ref={sliderRef} className="relative whitespace-nowrap flex opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                    <div ref={firstTextRef} className="flex gap-24 pr-24 items-center">
                        {BRANDS.map((brand, i) => (
                            <span key={i} className="text-3xl md:text-4xl font-black text-gray-300 uppercase tracking-tighter hover:text-[#FFC529] transition-colors cursor-default">
                                {brand}
                            </span>
                        ))}
                    </div>
                    <div ref={secondTextRef} className="absolute top-0 left-full flex gap-24 pr-24 items-center">
                        {BRANDS.map((brand, i) => (
                            <span key={`dup-${i}`} className="text-3xl md:text-4xl font-black text-gray-300 uppercase tracking-tighter hover:text-[#FFC529] transition-colors cursor-default">
                                {brand}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
