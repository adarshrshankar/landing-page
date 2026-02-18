import { useRef, type MouseEvent } from 'react';

interface GlowCardProps {
    children: React.ReactNode;
    className?: string;
    glowColor?: string;
}

export default function GlowCard({
    children,
    className = '',
    glowColor = 'rgba(200, 255, 46, 0.15)'
}: GlowCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const glowRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current || !glowRef.current) return;

        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Direct DOM manipulation for performance (no re-renders)
        glowRef.current.style.opacity = '1';
        glowRef.current.style.background = `radial-gradient(600px circle at ${x}px ${y}px, ${glowColor}, transparent 40%)`;
    };

    const handleMouseLeave = () => {
        if (glowRef.current) {
            glowRef.current.style.opacity = '0';
        }
    };

    return (
        <div
            ref={cardRef}
            className={`relative overflow-hidden ${className}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div
                ref={glowRef}
                className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300"
                style={{
                    willChange: 'opacity'
                }}
            />
            <div className="relative h-full">{children}</div>
        </div>
    );
}
