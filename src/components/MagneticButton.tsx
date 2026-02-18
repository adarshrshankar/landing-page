import { useRef, type MouseEvent, type ReactNode } from 'react';
import { gsap } from 'gsap';

interface MagneticButtonProps {
    children: ReactNode;
    className?: string;
    strength?: number; // How strong the magnetic pull is (default: 0.5)
    onClick?: () => void;
}

export default function MagneticButton({
    children,
    className = '',
    strength = 0.5,
    onClick
}: MagneticButtonProps) {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const textRef = useRef<HTMLSpanElement>(null);

    const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
        if (!buttonRef.current) return;

        const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
        const x = e.clientX - (left + width / 2);
        const y = e.clientY - (top + height / 2);

        // Move button
        gsap.to(buttonRef.current, {
            x: x * strength,
            y: y * strength,
            duration: 0.3,
            ease: 'power2.out'
        });

        // Move text slightly more for depth effect
        if (textRef.current) {
            gsap.to(textRef.current, {
                x: x * (strength * 0.2),
                y: y * (strength * 0.2),
                duration: 0.3,
                ease: 'power2.out'
            });
        }
    };

    const handleMouseLeave = () => {
        if (!buttonRef.current) return;

        gsap.to(buttonRef.current, {
            x: 0,
            y: 0,
            duration: 0.8, // Slower return for elastic feel
            ease: 'elastic.out(1, 0.3)'
        });

        if (textRef.current) {
            gsap.to(textRef.current, {
                x: 0,
                y: 0,
                duration: 0.8,
                ease: 'elastic.out(1, 0.3)'
            });
        }
    };

    return (
        <button
            ref={buttonRef}
            className={`relative inline-flex items-center justify-center ${className}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
        >
            <span ref={textRef} className="relative z-10 pointer-events-none flex items-center justify-center gap-2">
                {children}
            </span>
        </button>
    );
}
