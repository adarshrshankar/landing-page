import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Mail, ExternalLink, Twitter, Instagram } from 'lucide-react';
import MagneticButton from '../components/MagneticButton';
import ContactIllustration from '../components/illustrations/ContactIllustration';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      // Simple reveal
      gsap.from(headlineRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%'
        }
      });

      gsap.from(cardsRef.current?.children || [], {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 65%'
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-[#FFC529]"
    >
      <div className="w-full max-w-[1280px] mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          {/* Text Side */}
          <div ref={headlineRef}>
            <h2 className="text-[clamp(50px,6vw,96px)] font-black text-[#1a1a1a] mb-6 leading-none">
              GET <span className="text-white drop-shadow-md">QRAVE</span>
            </h2>
            <p className="text-lg md:text-xl text-[#1a1a1a]/80 max-w-[500px] font-medium mb-12">
              Ready in a day. Priced for independents. Let's roll it out in your café.
            </p>

            <div ref={cardsRef} className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-2xl shadow-xl hover:-translate-y-1 transition-transform">
                <Calendar className="w-8 h-8 text-[#FFC529] mb-4" />
                <h3 className="font-bold text-[#1a1a1a] mb-1">Book a Demo</h3>
                <button className="text-sm font-bold text-gray-400 hover:text-[#FFC529] flex items-center gap-1">
                  Schedule Now <ExternalLink className="w-3 h-3" />
                </button>
              </div>

              <div className="bg-[#1a1a1a] p-6 rounded-2xl shadow-xl hover:-translate-y-1 transition-transform">
                <Mail className="w-8 h-8 text-white mb-4" />
                <h3 className="font-bold text-white mb-1">Email Us</h3>
                <a href="mailto:hello@qrave.io" className="text-sm font-bold text-white/60 hover:text-white">
                  hello@qrave.io
                </a>
              </div>
            </div>
          </div>

          {/* Visual Side */}
          <div className="flex justify-center">
            <div className="w-full max-w-[500px]">
              <ContactIllustration />
            </div>
          </div>
        </div>

        {/* Improved Footer */}
        <footer className="pt-20 border-t border-black/10">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <h2 className="text-3xl font-black text-[#1a1a1a] mb-6">QRAVE</h2>
              <p className="text-[#1a1a1a]/70 max-w-sm mb-8 font-medium">
                The visual menu platform that helps great restaurants run better, sell more, and turn guests into regulars.
              </p>
              <div className="flex gap-4">
                <MagneticButton className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#1a1a1a] hover:bg-black hover:text-white transition-colors shadow-sm">
                  <Twitter className="w-4 h-4" />
                </MagneticButton>
                <MagneticButton className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#1a1a1a] hover:bg-black hover:text-white transition-colors shadow-sm">
                  <Instagram className="w-4 h-4" />
                </MagneticButton>
              </div>
            </div>

            <div>
              <h4 className="text-[#1a1a1a] font-bold mb-6">Product</h4>
              <ul className="space-y-4 text-[#1a1a1a]/70 font-medium">
                <li><a href="#" className="hover:text-black transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Integrations</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[#1a1a1a] font-bold mb-6">Company</h4>
              <ul className="space-y-4 text-[#1a1a1a]/70 font-medium">
                <li><a href="#" className="hover:text-black transition-colors">About</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-black/5 text-center text-[#1a1a1a]/50 text-sm font-bold">
            <p>&copy; {new Date().getFullYear()} QRAVE Inc. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </section>
  );
}
