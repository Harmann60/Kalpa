import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './Navbar';
import Footer from './Footer';
import ChatWidget from './ChatWidget';

gsap.registerPlugin(ScrollTrigger);

const ROUTE_META = {
    '/': {
        title: 'Kalpa Tourism | Plan Stays, Routes, and Local Experiences',
        description: 'Plan your Kalpa trip with curated stays, live weather, travel logistics, festivals, and local experience guides.',
    },
    '/experiences': {
        title: 'Experiences & Guides | Kalpa Tourism',
        description: 'Explore Chakka Meadows, Roghi Cliff, Roghi Village, and Narayan-Nagini Temple in Kalpa, Kinnaur.',
    },
    '/events': {
        title: 'Festivals & Cultural Calendar | Kalpa Tourism',
        description: 'Discover Sazo & Phagul, Raulane Festival, and the Kinnaur National Tribal Festival in Kalpa.',
    },
    '/stays': {
        title: 'Stays & Hospitality | Kalpa Tourism',
        description: 'Compare hotels, retreats, homestays, and hostels in Kalpa with mountain views of Kinner Kailash.',
    },
    '/reviews': {
        title: 'Traveler Stories | Kalpa Tourism',
        description: 'Read verified traveler stories and tips from visitors to Kalpa and Kinnaur Valley.',
    },
    '/planning': {
        title: 'Travel Planning & Routes | Kalpa Tourism',
        description: 'Plan your route to Kalpa via NH5 or Spiti, check permits, weather seasons, and packing essentials.',
    },
    '/faq': {
        title: 'Frequently Asked Questions | Kalpa Tourism',
        description: 'Answers on Kalpa bookings, permits, best seasons, and travel logistics.',
    },
    '/contact': {
        title: 'Contact & Inquiries | Kalpa Tourism',
        description: 'Reach the Kalpa travel desk for stay inquiries, route advice, and local support.',
    },
};

function prefersReducedMotion() {
    return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function Layout() {
    const { pathname, hash } = useLocation();
    const lenisRef = useRef(null);
    const transitionRef = useRef(null);

    useEffect(() => {
        const meta = ROUTE_META[pathname] || (
            pathname.startsWith('/experiences/')
                ? {
                    title: 'Experience Guide | Kalpa Tourism',
                    description: 'Detailed trail guide, monthly weather calendar, packing checklist, and safety tips for Kalpa.',
                }
                : {
                    title: 'Kalpa Tourism',
                    description: 'Explore Kalpa in Kinnaur, Himachal Pradesh.',
                }
        );

        document.title = meta.title;
        const descTag = document.querySelector('meta[name="description"]');
        if (descTag) {
            descTag.setAttribute('content', meta.description);
        }
    }, [pathname]);

    useEffect(() => {
        if (prefersReducedMotion()) return undefined;

        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        });

        lenisRef.current = lenis;
        lenis.on('scroll', ScrollTrigger.update);

        const tick = (time) => {
            lenis.raf(time * 1000);
        };
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        return () => {
            gsap.ticker.remove(tick);
            lenis.destroy();
            lenisRef.current = null;
        };
    }, []);

    useEffect(() => {
        if (hash) {
            const target = document.getElementById(hash.slice(1));
            if (target) {
                requestAnimationFrame(() => {
                    if (lenisRef.current) {
                        lenisRef.current.scrollTo(target, { offset: -70 });
                    } else {
                        target.scrollIntoView({ behavior: 'smooth' });
                    }
                });
                ScrollTrigger.refresh();
                return;
            }
        }

        if (lenisRef.current) {
            lenisRef.current.scrollTo(0, { immediate: true });
        } else {
            window.scrollTo(0, 0);
        }
        ScrollTrigger.refresh();
    }, [pathname, hash]);

    useEffect(() => {
        const onContentLoaded = () => ScrollTrigger.refresh();
        window.addEventListener('kalpa:content-loaded', onContentLoaded);
        return () => window.removeEventListener('kalpa:content-loaded', onContentLoaded);
    }, []);

    useEffect(() => {
        if (prefersReducedMotion()) return undefined;

        const ctx = gsap.context(() => {
            gsap.utils.toArray('.reveal').forEach((el) => {
                gsap.fromTo(el,
                    { opacity: 0, y: 40 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.9,
                        ease: 'power3.out',
                        clearProps: 'opacity,transform',
                        scrollTrigger: {
                            trigger: el,
                            start: 'top 88%',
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
        if (!el) return undefined;

        if (prefersReducedMotion()) {
            el.style.opacity = '0';
            el.style.transform = 'scaleY(0)';
            return undefined;
        }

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
            <div ref={transitionRef} className="page-transition" aria-hidden="true" />
            <Navbar />
            <main id="main-content">
                <Outlet />
            </main>
            <Footer />
            <ChatWidget />
        </>
    );
}
