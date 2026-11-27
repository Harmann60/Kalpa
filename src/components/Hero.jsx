import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';

export default function Hero() {
    const heroRef = useRef(null);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return undefined;
        }

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

            tl.fromTo('.hero-video',
                { scale: 1.12, filter: 'brightness(1.4)' },
                { scale: 1, filter: 'brightness(1)', duration: 1.8, ease: 'power2.out' }
            )
            .fromTo('.hero-overlay',
                { opacity: 0 },
                { opacity: 1, duration: 1.2 },
                '-=1.2'
            )
            .fromTo('.hero-title',
                { opacity: 0, y: 80, scale: 0.92, clipPath: 'inset(0 0 100% 0)' },
                { opacity: 1, y: 0, scale: 1, clipPath: 'inset(0 0 0% 0)', duration: 1.3 },
                '-=0.4'
            )
            .fromTo('.hero-tagline',
                { opacity: 0, y: 30, rotateX: -15 },
                { opacity: 1, y: 0, rotateX: 0, duration: 0.8 },
                '-=0.4'
            )
            .fromTo('.hero-subtitle',
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.8 },
                '-=0.3'
            )
            .fromTo('.hero-scroll-cue',
                { opacity: 0, y: 10 },
                { opacity: 1, y: 0, duration: 0.8 },
                '-=0.2'
            );

            gsap.to('.hero-scroll-cue__line', {
                scaleY: 0.4,
                opacity: 0.3,
                duration: 1.2,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            });
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <header className="hero" ref={heroRef}>
            <video
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                poster="/asset/kalpabg.jpg"
                className="hero-video"
            >
                <source src="/asset/bg.mp4" type="video/mp4" />
            </video>
            <div className="hero-overlay" />
            <div className="hero-content hero-content--visible">
                <h1 className="hero-title">KALPA</h1>
                <p className="hero-tagline">2,960m above sea level</p>
                <p className="hero-subtitle">Where the sacred Kinner Kailash touches the sky.</p>
                <div className="hero-cta-row">
                    <Link to="/experiences" className="btn-primary">Explore Guides</Link>
                    <Link to="/planning#itinerary-builder" className="btn-outline hero-btn-light">Build Itinerary</Link>
                </div>
            </div>
            <div className="hero-scroll-cue">
                <div className="hero-scroll-cue__line" />
                <span className="hero-scroll-cue__text">Scroll to discover</span>
            </div>
        </header>
    );
}
