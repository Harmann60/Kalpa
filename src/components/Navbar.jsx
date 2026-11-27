import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const closeMobile = () => setMobileOpen(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (!mobileOpen) return undefined;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setMobileOpen(false);
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [mobileOpen]);

    const navClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} aria-label="Primary navigation">
            <Link to="/" className="nav-logo text-gradient" onClick={closeMobile}>Kalpa.</Link>

            <button
                type="button"
                className={`mobile-menu-btn ${mobileOpen ? 'open' : ''}`}
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                aria-controls="primary-nav-links"
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

            {mobileOpen && (
                <div
                    className="nav-backdrop"
                    onClick={closeMobile}
                    aria-hidden="true"
                />
            )}

            <ul id="primary-nav-links" className={`nav-links ${mobileOpen ? 'mobile-open' : ''}`}>
                <li><NavLink to="/" end className={navClass} onClick={closeMobile}>Home</NavLink></li>
                <li><NavLink to="/experiences" className={navClass} onClick={closeMobile}>Experiences</NavLink></li>
                <li><NavLink to="/events" className={navClass} onClick={closeMobile}>Events</NavLink></li>
                <li><NavLink to="/stays" className={navClass} onClick={closeMobile}>Stays</NavLink></li>
                <li><NavLink to="/reviews" className={navClass} onClick={closeMobile}>Reviews</NavLink></li>
                <li><NavLink to="/planning" className={navClass} onClick={closeMobile}>Planning</NavLink></li>
                <li><NavLink to="/faq" className={navClass} onClick={closeMobile}>FAQ</NavLink></li>
                <li><NavLink to="/contact" className={navClass} onClick={closeMobile}>Contact</NavLink></li>
            </ul>

            <div className="nav-actions">
                <Link to="/planning" className="btn-primary" onClick={closeMobile}>Plan Visit</Link>
            </div>
        </nav>
    );
}
