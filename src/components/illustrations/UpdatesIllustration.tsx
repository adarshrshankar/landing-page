import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';

export default function UpdatesIllustration() {
    const containerRef = useRef<SVGSVGElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Rotate refresh icon
            gsap.to('.refresh-icon', {
                rotation: 360,
                duration: 3,
                repeat: -1,
                ease: 'none',
                transformOrigin: 'center'
            });

            // Price update pulse
            gsap.to('.price-tag', {
                scale: 1.1,
                fill: '#EF4444', // Red for emphasis
                duration: 0.5,
                repeat: -1,
                yoyo: true,
                ease: 'power1.inOut',
                stagger: 1
            });

            // Cloud float
            gsap.to('.cloud', {
                x: 10,
                duration: 4,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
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
            {/* Cloud Background */}
            <g className="cloud" transform="translate(0, 20)">
                <path d="M100 200 C60 200 40 160 60 130 C50 90 90 60 130 70 C150 40 200 30 240 60 C270 30 330 40 340 80 C380 70 420 100 400 140 C440 160 420 200 380 200 L100 200 Z" fill="#F3F4F6" />
            </g>

            {/* Menu Item Card - Old Price */}
            <g transform="translate(80, 150)">
                <rect x="0" y="0" width="220" height="140" rx="12" fill="white" stroke="#E5E7EB" strokeWidth="4" />
                <rect x="20" y="20" width="100" height="10" rx="4" fill="#1a1a1a" />
                <rect x="20" y="40" width="140" height="6" rx="3" fill="#9CA3AF" />

                {/* Crossed out price */}
                <text x="160" y="110" fontSize="16" fill="#9CA3AF" textDecoration="line-through" fontWeight="bold">₹250</text>

                {/* New Price Tag */}
                <g className="price-tag" transform="translate(140, 60)">
                    <rect x="0" y="0" width="60" height="30" rx="8" fill="#10B981" />
                    <text x="10" y="20" fontSize="14" fill="white" fontWeight="bold">₹299</text>
                </g>
            </g>

            {/* Sync Icon connecting to Cloud */}
            <g className="refresh-icon" transform="translate(350, 120)">
                <path d="M0 -20 A 20 20 0 0 1 20 0 L 15 0 A 15 15 0 0 0 0 -15 Z" fill="#FFC529" />
                <path d="M0 20 A 20 20 0 0 1 -20 0 L -15 0 A 15 15 0 0 0 0 15 Z" fill="#FFC529" />
                <polygon points="20,0 25,-5 25,5" fill="#FFC529" />
                <polygon points="-20,0 -25,-5 -25,5" fill="#FFC529" transform="rotate(180)" />
            </g>

            {/* Speed lines */}
            <path d="M400 180 L450 180" stroke="#FFC529" strokeWidth="4" strokeLinecap="round" strokeDasharray="10 10" />
            <path d="M380 220 L430 220" stroke="#FFC529" strokeWidth="4" strokeLinecap="round" strokeDasharray="10 10" />

        </svg>
    );
}
