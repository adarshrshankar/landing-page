import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

interface PreloaderProps {
    onComplete: () => void;
    loaded: boolean;
}

export default function Preloader({ onComplete, loaded }: PreloaderProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const progressRef = useRef<HTMLDivElement>(null);

    const [removed, setRemoved] = useState(false);
    const [animationComplete, setAnimationComplete] = useState(false);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                onComplete: () => {
                    setAnimationComplete(true);
                }
            });

            // Initial state
            gsap.set(containerRef.current, { opacity: 1 });
            gsap.set(textRef.current, { y: 20, opacity: 0 });
            gsap.set(progressRef.current, { scaleX: 0, transformOrigin: 'left' });

            // Intro Animation
            tl.to(textRef.current, {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'power3.out'
            })
                .to(progressRef.current, {
                    scaleX: 1,
                    duration: 1.5, // Min duration
                    ease: 'expo.inOut'
                });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    // Exit Animation trigger
    useEffect(() => {
        if (animationComplete && loaded && containerRef.current) {
            const ctx = gsap.context(() => {
                const tl = gsap.timeline({
                    onComplete: () => {
                        setRemoved(true);
                        onComplete();
                    }
                });

                tl.to(textRef.current, {
                    y: -50,
                    opacity: 0,
                    duration: 0.5,
                    ease: 'power2.in'
                })
                    .to(containerRef.current, {
                        yPercent: -100,
                        duration: 0.8,
                        ease: 'power3.inOut'
                    }, '-=0.2');
            }, containerRef);

            return () => ctx.revert();
        }
    }, [animationComplete, loaded, onComplete]);

    if (removed) return null;

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#FFC529]"
        >
            <div className="relative overflow-hidden">
                <h1
                    ref={textRef}
                    className="text-6xl md:text-8xl font-black text-[#1a1a1a] tracking-tighter"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                    QRAVE
                </h1>
            </div>

            <div className="w-[200px] h-[4px] bg-black/10 mt-8 rounded-full overflow-hidden">
                <div
                    ref={progressRef}
                    className="w-full h-full bg-black"
                />
            </div>
        </div>
    );
}
