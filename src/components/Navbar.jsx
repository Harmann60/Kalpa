import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Arrow from './Arrow';

const routes = [
  ['/', 'Discover'], ['/experiences', 'Experiences'], ['/stays', 'Stays'],
  ['/events', 'Festivals'], ['/map', 'Map'], ['/contact', 'Contact'], ['/reviews', 'Traveler stories'], ['/faq', 'FAQs'],
];

export default function Navbar({ openChat }) {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function close() {
    setOpen(false);
  }

  return (
    <nav className={'mast' + (pathname === '/' && !scrolled && !open ? ' clear' : '')}
      aria-label="Main" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) close(); }}
      onKeyDown={e => {
        if (open && e.key === 'Escape') { close(); toggle.current.focus(); }
      }}>
      <Link className="wordmark" to="/" onClick={close}>Kalpa</Link>
      <button className="menu-toggle" ref={toggle} aria-expanded={open} aria-controls="routes"
        aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
      <div className={'routes' + (open ? ' shown' : '')} id="routes" data-lenis-prevent="">
        {routes.map(([to, name]) => (
          <NavLink key={to} to={to} onClick={close}>{name}</NavLink>
        ))}
        <button className="menu-chat" aria-haspopup="dialog" onClick={() => { if (open) toggle.current.focus(); close(); openChat(); }}>Ask KalpaGuide</button>
      </div>
      <Link className="plan-link" to="/planning" onClick={close}>Plan your trip <Arrow angle={-45} size={18}/></Link>
    </nav>
  );
}
