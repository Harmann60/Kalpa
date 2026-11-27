import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollReveal({ children, className = '', delay = 0, stagger = false }) {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return undefined;

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reducedMotion) return undefined;

        const ctx = gsap.context(() => {
            const staggerItems = el.querySelectorAll('.stagger-item');

            if (staggerItems.length > 0 && stagger) {
                gsap.fromTo(staggerItems,
                    { opacity: 0, y: 36, scale: 0.97 },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.7,
                        stagger: 0.12,
                        delay: delay / 1000,
                        ease: 'power3.out',
                        clearProps: 'opacity,transform',
                        scrollTrigger: {
                            trigger: el,
                            start: 'top 90%',
                            once: true,
                        },
                    }
                );
            } else {
                gsap.fromTo(el,
                    { opacity: 0, y: 36 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.85,
                        delay: delay / 1000,
                        ease: 'power3.out',
                        clearProps: 'opacity,transform',
                        scrollTrigger: {
                            trigger: el,
                            start: 'top 88%',
                            once: true,
                        },
                    }
                );
            }
        });

        return () => ctx.revert();
    }, [delay, stagger]);

    return (
        <div ref={ref} className={className}>
            {children}
        </div>
    );
}
