import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';

export default function MenuIllustration() {
    const containerRef = useRef<SVGSVGElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Staggered entrance for food cards
            gsap.from('.food-card', {
                scale: 0.8,
                opacity: 0,
                y: 20,
                duration: 0.6,
                stagger: 0.15,
                ease: 'back.out(1.5)',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 80%',
                }
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <svg
            ref={containerRef}
            viewBox="0 0 400 500"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full max-w-[400px]"
        >
            {/* Device Frame Background */}
            <rect x="10" y="10" width="380" height="480" rx="32" fill="white" stroke="#E5E7EB" strokeWidth="4" />

            {/* App Header */}
            <path d="M12 42 L388 42 L388 100 L12 100 Z" fill="#FFC529" fillOpacity="0.1" />
            <circle cx="40" cy="30" r="4" fill="#E5E7EB" /> {/* Camera */}

            {/* Category Pills */}
            <rect x="30" y="60" width="80" height="24" rx="12" fill="#1a1a1a" />
            <rect x="120" y="60" width="80" height="24" rx="12" fill="white" stroke="#E5E7EB" strokeWidth="2" />
            <rect x="210" y="60" width="80" height="24" rx="12" fill="white" stroke="#E5E7EB" strokeWidth="2" />

            {/* Grid Container */}
            <g transform="translate(30, 110)">

                {/* Card 1: Pizza */}
                <g className="food-card">
                    <rect x="0" y="0" width="160" height="170" rx="16" fill="white" stroke="#F3F4F6" strokeWidth="2" filter="drop-shadow(0px 4px 6px rgba(0,0,0,0.05))" />
                    <rect x="10" y="10" width="140" height="80" rx="8" fill="#DBEAFE" />
                    <circle cx="80" cy="50" r="30" fill="#3B82F6" stroke="white" strokeWidth="2" /> {/* Abstract Pizza */}
                    <rect x="10" y="100" width="100" height="12" rx="4" fill="#1a1a1a" />
                    <rect x="10" y="120" width="60" height="10" rx="4" fill="#9CA3AF" />
                    <rect x="10" y="140" width="50" height="16" rx="4" fill="#10B981" fillOpacity="0.1" />
                    <text x="15" y="152" fontSize="10" fill="#10B981" fontWeight="bold">₹320</text>
                </g>

                {/* Card 2: Mandi */}
                <g className="food-card" transform="translate(175, 0)">
                    <rect x="0" y="0" width="160" height="170" rx="16" fill="white" stroke="#F3F4F6" strokeWidth="2" filter="drop-shadow(0px 4px 6px rgba(0,0,0,0.05))" />
                    <rect x="10" y="10" width="140" height="80" rx="8" fill="#FFEDD5" />
                    <circle cx="80" cy="50" r="30" fill="#F97316" stroke="white" strokeWidth="2" /> {/* Abstract Rice/Chicken */}
                    <rect x="10" y="100" width="100" height="12" rx="4" fill="#1a1a1a" />
                    <rect x="10" y="120" width="60" height="10" rx="4" fill="#9CA3AF" />
                    <rect x="10" y="140" width="50" height="16" rx="4" fill="#10B981" fillOpacity="0.1" />
                    <text x="15" y="152" fontSize="10" fill="#10B981" fontWeight="bold">₹180</text>
                </g>

                {/* Card 3: Fried Rice */}
                <g className="food-card" transform="translate(0, 185)">
                    <rect x="0" y="0" width="160" height="170" rx="16" fill="white" stroke="#F3F4F6" strokeWidth="2" filter="drop-shadow(0px 4px 6px rgba(0,0,0,0.05))" />
                    <rect x="10" y="10" width="140" height="80" rx="8" fill="#FEF3C7" />
                    <circle cx="80" cy="50" r="30" fill="#D97706" stroke="white" strokeWidth="2" />
                    <rect x="10" y="100" width="100" height="12" rx="4" fill="#1a1a1a" />
                    <rect x="10" y="120" width="60" height="10" rx="4" fill="#9CA3AF" />
                    <rect x="10" y="140" width="50" height="16" rx="4" fill="#10B981" fillOpacity="0.1" />
                    <text x="15" y="152" fontSize="10" fill="#10B981" fontWeight="bold">₹180</text>
                </g>

                {/* Card 4: Burger */}
                <g className="food-card" transform="translate(175, 185)">
                    <rect x="0" y="0" width="160" height="170" rx="16" fill="white" stroke="#F3F4F6" strokeWidth="2" filter="drop-shadow(0px 4px 6px rgba(0,0,0,0.05))" />
                    <rect x="10" y="10" width="140" height="80" rx="8" fill="#FEE2E2" />
                    <circle cx="80" cy="50" r="30" fill="#EF4444" stroke="white" strokeWidth="2" />
                    <rect x="10" y="100" width="80" height="12" rx="4" fill="#1a1a1a" />
                    <rect x="10" y="120" width="40" height="10" rx="4" fill="#9CA3AF" />
                    <rect x="10" y="140" width="50" height="16" rx="4" fill="#10B981" fillOpacity="0.1" />
                    <text x="15" y="152" fontSize="10" fill="#10B981" fontWeight="bold">₹200</text>
                </g>

            </g>

            {/* Floating Plus Button */}
            <circle cx="340" cy="450" r="24" fill="#F59E0B" filter="drop-shadow(0px 4px 6px rgba(245, 158, 11, 0.4))" />
            <path d="M340 440 L340 460 M330 450 L350 450" stroke="white" strokeWidth="4" strokeLinecap="round" />

        </svg>
    );
}
