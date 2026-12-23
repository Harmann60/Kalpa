import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Link } from 'react-router-dom';
import Arrow from './Arrow';

const views = [
  { image: 'kalpa', title: 'Kalpa Village', alt: 'Clouds lifting above the temple roofs and snow peaks of Kalpa' },
  { image: 'dusk', title: 'Kinner Kailash', alt: 'Sunset turning the Kinner Kailash range gold' },
  { image: 'flags', title: 'Kinnaur Valley', alt: 'Prayer flags above the valley in the mist' },
];

export default function Hero() {
  const scene = useRef(null);
  const film = useRef(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.vista-copy > *', {
        opacity: 0, y: 24, duration: 1.1, stagger: 0.1, ease: 'power3.out', clearProps: 'all',
      });
      gsap.from('.vista-landscape', { scale: 1.065, duration: 2.4, ease: 'power2.out' });
      const scroll = { trigger: scene.current, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('.vista-landscape', { yPercent: 22, ease: 'none', scrollTrigger: scroll });
      gsap.to('.vista-copy', { yPercent: -22, opacity: 0, ease: 'none',
        scrollTrigger: { ...scroll, end: '65% top' } });
    }, scene);
    return () => media.revert();
  }, []);

  function changeView(step) {
    const next = (index + step + views.length) % views.length;
    setIndex(next);
  }

  return (
    <header className="vista" ref={scene} aria-label="Views of Kalpa">
      <div className="vista-landscape">
        {views.map(({ image, alt }, i) => (
          <img key={image} alt={alt} aria-hidden={i !== index}
            fetchPriority={i === 0 ? 'high' : 'low'} src={'/asset/' + image + '.webp'}
            className={image + (index === i ? ' current' : '')} />
        ))}
      </div>
      <div className="vista-copy">
        <p className="province">Kinnaur, Himachal Pradesh</p>
        <h1>Kalpa</h1>
        <button className="film-launch" onClick={() => {
          setPlaying(true);
          film.current.showModal();
        }}>
          <span><svg viewBox="0 0 24 24" width="19" fill="currentColor" aria-hidden="true">
            <path d="M6 4q0-2 2-1l13 8q2 1 0 2L8 21q-2 1-2-1Z" />
          </svg></span>
          Watch the film
        </button>
      </div>
      <div className="vista-foot">
        <div aria-live="polite" className="view-title">
          <svg width="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>
          </svg>
          {views[index].title}
        </div>
        <Link to="/#village" className="descend">Scroll to explore <Arrow angle={90} size={24}/></Link>
        <div className="view-controls">
          <span aria-hidden="true">0{index + 1}</span>
          <div className="view-track"><i style={{ width: (index + 1) * 100 / views.length + '%' }}/></div>
          <span aria-hidden="true">0{views.length}</span>
          <button aria-label="Previous view" onClick={() => changeView(-1)}><Arrow angle={180}/></button>
          <button aria-label="Next view" onClick={() => changeView(1)}><Arrow/></button>
        </div>
      </div>
      <dialog ref={film} data-lenis-prevent="" aria-label="Kalpa film by Hippiefarer"
        onClose={() => setPlaying(false)} onClick={e => { if (e.target === film.current) film.current.close(); }}>
        <div><p>Kalpa · A film by Hippiefarer</p>
          <button onClick={() => film.current.close()} aria-label="Close film">×</button>
        </div>
        {playing && <video controls autoPlay playsInline src="/asset/bg.mp4" />}
      </dialog>
    </header>
  );
}
