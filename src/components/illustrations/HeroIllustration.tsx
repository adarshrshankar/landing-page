import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';

export default function HeroIllustration() {
    const containerRef = useRef<SVGSVGElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Rotation animation for the plate
            gsap.to('.plate-group', {
                rotation: 360,
                duration: 60,
                repeat: -1,
                ease: 'none',
                transformOrigin: 'center'
            });

            // Pulse effect for the food items
            gsap.to('.food-item', {
                scale: 1.05,
                duration: 2,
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
            {/* Background Glow */}
            <circle cx="250" cy="250" r="220" fill="white" fillOpacity="0.2" filter="blur(20px)" />

            <g className="plate-group">
                {/* Plate Base */}
                <circle cx="250" cy="250" r="200" fill="white" stroke="#E5E7EB" strokeWidth="4" />
                <circle cx="250" cy="250" r="180" fill="#F9FAFB" />

                {/* Roasted Chicken Main */}
                <g className="food-item" transform="translate(200, 180)">
                    <path d="M50 20 C80 0 120 20 130 60 C140 100 100 130 70 120 C40 110 30 80 50 20 Z" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
                    <path d="M10 80 C0 70 10 50 30 40 L 50 60" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
                    {/* Detailed texture */}
                    <path d="M60 40 Q80 30 90 50" stroke="#B45309" strokeWidth="2" fill="none" />
                    <path d="M70 70 Q90 80 100 70" stroke="#B45309" strokeWidth="2" fill="none" />
                </g>

                {/* Broccoli / Greens */}
                <g className="food-item" transform="translate(280, 250)">
                    <circle cx="30" cy="30" r="25" fill="#4ADE80" stroke="#166534" strokeWidth="3" />
                    <circle cx="15" cy="20" r="15" fill="#22C55E" />
                    <circle cx="45" cy="25" r="15" fill="#22C55E" />
                    <circle cx="30" cy="45" r="15" fill="#22C55E" />
                </g>

                {/* Carrots / Veggies */}
                <g className="food-item" transform="translate(150, 260)">
                    <rect x="0" y="0" width="40" height="40" rx="4" fill="#FB923C" stroke="#C2410C" strokeWidth="3" transform="rotate(15)" />
                    <rect x="40" y="10" width="30" height="30" rx="4" fill="#FB923C" stroke="#C2410C" strokeWidth="3" transform="rotate(-10)" />
                    <rect x="10" y="50" width="35" height="35" rx="4" fill="#FB923C" stroke="#C2410C" strokeWidth="3" transform="rotate(5)" />
                </g>

                {/* Sauce/Dip Cup */}
                <g transform="translate(230, 230)">
                    <circle cx="20" cy="20" r="25" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
                    <circle cx="20" cy="20" r="20" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
                    <path d="M15 15 Q25 10 30 20" stroke="white" strokeWidth="2" strokeOpacity="0.5" fill="none" />
                </g>
            </g>

            {/* Decorative Floating Elements */}
            <circle cx="450" cy="100" r="10" fill="#FFC529" className="animate-pulse" />
            <circle cx="50" cy="400" r="15" fill="#FFC529" fillOpacity="0.5" className="animate-bounce" />
        </svg>
    );
}
