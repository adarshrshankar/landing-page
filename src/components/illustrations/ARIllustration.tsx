import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';

export default function ARIllustration() {
    const containerRef = useRef<SVGSVGElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Scan beam animation
            gsap.to('.scan-beam', {
                y: 120,
                opacity: 0.2,
                duration: 2,
                repeat: -1,
                ease: 'power1.inOut',
                yoyo: true
            });

            // Floating elements
            gsap.to('.float-ar', {
                y: -10,
                rotation: 5,
                duration: 3,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
                stagger: 0.5
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <svg
            ref={containerRef}
            viewBox="0 0 500 500"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full max-w-[500px]"
        >
            {/* Background blobs */}
            <circle cx="250" cy="250" r="200" fill="#F3F4F6" />
            <circle cx="100" cy="100" r="50" fill="#FFC529" fillOpacity="0.2" className="float-ar" />
            <circle cx="400" cy="400" r="30" fill="#FFC529" fillOpacity="0.2" className="float-ar" />

            {/* Hand holding Phone */}
            <g transform="translate(100, 150)">
                {/* Arm */}
                <path d="M50 350 L100 250" stroke="#FFC529" strokeWidth="40" strokeLinecap="round" />

                {/* Phone Body */}
                <rect x="80" y="50" width="140" height="260" rx="20" fill="white" stroke="#1a1a1a" strokeWidth="4" />
                <rect x="90" y="60" width="120" height="240" rx="10" fill="#F9FAFB" />

                {/* Screen Content - Burger */}
                <g transform="translate(110, 120) scale(0.6)">
                    <path d="M10 40 Q50 0 90 40" fill="#F59E0B" stroke="#1a1a1a" strokeWidth="3" />
                    <rect x="10" y="45" width="80" height="10" rx="4" fill="#84CC16" />
                    <rect x="10" y="55" width="80" height="15" rx="4" fill="#78350F" />
                    <path d="M10 70 Q50 85 90 70" fill="#F59E0B" stroke="#1a1a1a" strokeWidth="3" />
                </g>

                {/* Scan UI on Phone */}
                <rect x="100" y="80" width="100" height="120" rx="4" stroke="#FFC529" strokeWidth="2" strokeDasharray="4 4" />
                <path className="scan-beam" d="M100 80 L200 80 L200 100 L100 100 Z" fill="#FFC529" fillOpacity="0.5" />
            </g>

            {/* Floating 3D Burger Reality */}
            <g transform="translate(300, 180)" className="float-ar">
                <path d="M10 40 Q50 0 90 40" fill="#F59E0B" stroke="#1a1a1a" strokeWidth="3" />
                <rect x="10" y="45" width="80" height="10" rx="4" fill="#84CC16" stroke="#1a1a1a" strokeWidth="2" />
                <rect x="10" y="55" width="80" height="15" rx="4" fill="#78350F" stroke="#1a1a1a" strokeWidth="2" />
                <path d="M10 70 Q50 85 90 70" fill="#F59E0B" stroke="#1a1a1a" strokeWidth="3" />

                {/* 3D Tag */}
                <rect x="70" y="0" width="40" height="20" rx="4" fill="#1a1a1a" />
                <text x="78" y="14" fontSize="12" fill="white" fontWeight="bold">3D</text>
            </g>

            {/* Connection Lines */}
            <path d="M250 200 L300 180" stroke="#FFC529" strokeWidth="2" strokeDasharray="5 5" />
        </svg>
    );
}
