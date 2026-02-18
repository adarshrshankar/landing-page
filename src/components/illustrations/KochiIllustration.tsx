import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';

export default function KochiIllustration() {
    const containerRef = useRef<SVGSVGElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Net swing
            gsap.to('.fishing-net', {
                rotation: 5,
                duration: 4,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
                transformOrigin: 'top center'
            });

            // Auto movement
            gsap.to('.auto-rickshaw', {
                x: 5,
                y: -2,
                duration: 0.2,
                repeat: -1,
                yoyo: true,
                ease: 'rough'
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <svg
            ref={containerRef}
            viewBox="0 0 500 400"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full max-w-[500px]"
        >
            {/* Background Sun/City */}
            <circle cx="250" cy="350" r="200" fill="#FFC529" fillOpacity="0.2" />

            {/* Chinese Fishing Nets (Silhouette style) */}
            <g className="fishing-net" transform="translate(100, 100)">
                <path d="M100 0 L0 200 L200 200 Z" fill="none" stroke="#1a1a1a" strokeWidth="3" />
                <line x1="100" y1="0" x2="100" y2="200" stroke="#1a1a1a" strokeWidth="2" />
                <line x1="100" y1="50" x2="50" y2="200" stroke="#1a1a1a" strokeWidth="1" />
                <line x1="100" y1="50" x2="150" y2="200" stroke="#1a1a1a" strokeWidth="1" />
            </g>

            {/* Coconut Trees */}
            <g transform="translate(350, 150)">
                <path d="M20 150 Q40 100 20 0" stroke="#78350F" strokeWidth="8" strokeLinecap="round" />
                <path d="M20 0 Q-10 -20 -30 10 M20 0 Q50 -20 70 10 M20 0 Q20 -40 0 -20" stroke="#10B981" strokeWidth="6" fill="none" />
            </g>

            {/* Auto Rickshaw */}
            <g className="auto-rickshaw" transform="translate(200, 250)">
                <path d="M50 0 L120 0 L110 50 L10 50 Z" fill="#F59E0B" stroke="#1a1a1a" strokeWidth="3" />
                <rect x="10" y="20" width="80" height="30" fill="#1a1a1a" fillOpacity="0.8" />
                <circle cx="30" cy="50" r="15" fill="#1a1a1a" stroke="white" strokeWidth="2" />
                <circle cx="100" cy="50" r="15" fill="#1a1a1a" />
                <rect x="20" y="-10" width="100" height="10" fill="black" />
            </g>

            {/* Coffee Cup Foreground */}
            <g transform="translate(50, 280)">
                <path d="M10 0 L20 60 Q50 70 80 60 L90 0 Z" fill="white" stroke="#1a1a1a" strokeWidth="3" />
                <path d="M90 10 Q110 10 110 30 Q110 50 85 50" stroke="#1a1a1a" strokeWidth="3" fill="none" />
                <path d="M20 10 Q50 20 80 10" stroke="#1a1a1a" strokeWidth="1" fill="none" opacity="0.2" />

                {/* Steam */}
                <path d="M30 -20 Q40 -30 30 -40" stroke="#1a1a1a" strokeWidth="2" opacity="0.5" />
                <path d="M50 -20 Q60 -30 50 -40" stroke="#1a1a1a" strokeWidth="2" opacity="0.5" />
                <path d="M70 -20 Q80 -30 70 -40" stroke="#1a1a1a" strokeWidth="2" opacity="0.5" />
            </g>

        </svg>
    );
}
