import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';

export default function ContactIllustration() {
    const containerRef = useRef<SVGSVGElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Waving hand
            gsap.to('.hand-wave', {
                rotation: 15,
                duration: 0.5,
                repeat: -1,
                yoyo: true,
                ease: 'power1.inOut',
                transformOrigin: 'bottom center'
            });

            // Floating envelopes
            gsap.to('.envelope', {
                y: -15,
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
                stagger: 0.3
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
            {/* Laptop Base */}
            <g transform="translate(100, 200)">
                <rect x="0" y="0" width="300" height="180" rx="10" fill="white" stroke="#1a1a1a" strokeWidth="4" />
                <path d="M-20 180 L320 180 L320 190 L-20 190 Z" fill="#1a1a1a" />

                {/* Screen Content - Video Call */}
                <rect x="10" y="10" width="280" height="160" rx="5" fill="#F3F4F6" />

                {/* Person */}
                <g transform="translate(90, 40)">
                    <circle cx="50" cy="40" r="30" fill="#FFC529" stroke="#1a1a1a" strokeWidth="3" />
                    <path d="M20 120 Q50 120 80 120 L80 80 Q50 70 20 80 Z" fill="#1a1a1a" />

                    {/* Face */}
                    <circle cx="40" cy="40" r="3" fill="#1a1a1a" />
                    <circle cx="60" cy="40" r="3" fill="#1a1a1a" />
                    <path d="M45 50 Q50 55 55 50" stroke="#1a1a1a" strokeWidth="2" fill="none" />

                    {/* Waving Hand */}
                    <g className="hand-wave" transform="translate(80, 50)">
                        <path d="M0 0 L10 -20 L20 0 L10 20 Z" fill="#FFC529" stroke="#1a1a1a" strokeWidth="2" />
                        <circle cx="10" cy="-20" r="5" fill="#FFC529" stroke="#1a1a1a" strokeWidth="2" />
                    </g>
                </g>

                {/* Chat Bubbles */}
                <rect x="200" y="30" width="60" height="40" rx="8" fill="white" stroke="#1a1a1a" strokeWidth="2" />
                <circle cx="215" cy="50" r="2" fill="#1a1a1a" />
                <circle cx="230" cy="50" r="2" fill="#1a1a1a" />
                <circle cx="245" cy="50" r="2" fill="#1a1a1a" />
            </g>

            {/* Floating Envelopes */}
            <g className="envelope" transform="translate(50, 150) rotate(-10)">
                <rect x="0" y="0" width="60" height="40" rx="4" fill="#FFC529" stroke="#1a1a1a" strokeWidth="2" />
                <path d="M0 0 L30 20 L60 0" stroke="#1a1a1a" strokeWidth="2" />
            </g>

            <g className="envelope" transform="translate(420, 100) rotate(10)">
                <rect x="0" y="0" width="60" height="40" rx="4" fill="#FFC529" stroke="#1a1a1a" strokeWidth="2" />
                <path d="M0 0 L30 20 L60 0" stroke="#1a1a1a" strokeWidth="2" />
            </g>

        </svg>
    );
}
