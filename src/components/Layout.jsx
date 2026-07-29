import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './Navbar';
import Footer from './Footer';
import ChatWidget from './ChatWidget';

gsap.registerPlugin(ScrollTrigger);

export default function Layout() {
    const { pathname } = useLocation();
    const lenisRef = useRef(null);
    const transitionRef = useRef(null);

    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        });

        lenisRef.current = lenis;

        lenis.on('scroll', ScrollTrigger.update);

        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);

        return () => {
            lenis.destroy();
            gsap.ticker.remove(lenis.raf);
        };
    }, []);

    useEffect(() => {
        if (lenisRef.current) {
            lenisRef.current.scrollTo(0, { immediate: true });
        }
        ScrollTrigger.refresh();
    }, [pathname]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.utils.toArray('.reveal').forEach((el) => {
                gsap.fromTo(el,
                    { opacity: 0, y: 40 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.9,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: el,
                            start: 'top 85%',
                            once: true,
                        },
                    }
                );
            });
        });

        return () => ctx.revert();
    }, [pathname]);

    useEffect(() => {
        const el = transitionRef.current;
        if (!el) return;

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.inOut' } });
            tl.fromTo(el,
                { opacity: 1, scaleY: 1 },
                { opacity: 0, scaleY: 0, duration: 0.6, transformOrigin: 'top center' }
            );
        });

        return () => ctx.revert();
    }, [pathname]);

    return (
        <>
            <div ref={transitionRef} className="page-transition" />
            <Navbar />
            <Outlet />
            <Footer />
            <ChatWidget />
        </>
    );
}
