import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Link } from 'react-router-dom';
import Arrow from './Arrow';

const views = [
  ['guide/dawn', 'First light over Kalpa', 'Snow-covered Kalpa at dawn beneath the Kinner Kailash range'],
  ['kalpa', 'Kalpa village', 'Temple rooftops beneath a break in the clouds'],
  ['guide/gold', 'Kinner Kailash', 'Golden light on the ridges of Kinner Kailash'],
  ['flags', 'Kinnaur Valley', 'Prayer flags against a misty blue valley'],
];

export default function Hero() {
  const scene = useRef(null);
  const start = useRef(null);
  const [index, setIndex] = useState(0);
  const step = delta => setIndex(i => (i + delta + views.length) % views.length);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.vista h1 span', { yPercent: 38, opacity: 0, duration: 1.15, stagger: .065, ease: 'power3.out' });
      gsap.from('.province, .vista-foot', { y: 16, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out' });
      gsap.from('.vista-landscape', { scale: 1.09, duration: 2.6, ease: 'power2.out' });
      const scroll = { trigger: scene.current, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('.vista-landscape', { yPercent: 26, ease: 'none', scrollTrigger: scroll });
      gsap.to('.vista-copy', { yPercent: -25, opacity: 0, ease: 'none',
        scrollTrigger: { ...scroll, end: '68% top' } });
    }, scene);
    return () => media.revert();
  }, []);

  return (
    <header className="vista" ref={scene} aria-label="Views of Kalpa"
      onTouchStart={e => { start.current = e.touches.length === 1 ? e.touches[0] : null; }}
      onTouchEnd={e => {
        if (!start.current) return;
        const dx = e.changedTouches[0].clientX - start.current.clientX;
        const dy = e.changedTouches[0].clientY - start.current.clientY;
        if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 2)) step(dx < 0 ? 1 : -1);
        start.current = null;
      }}>
      <div className="vista-landscape">
        {views.map(([image, , alt], i) => (
          <img key={image} alt={alt} aria-hidden={i !== index}
            fetchPriority={i === 0 ? 'high' : 'low'} src={'/asset/' + image + '.webp'}
            srcSet={i === 0 ? '/asset/guide/dawn-mobile.webp 1440w, /asset/guide/dawn.webp 2360w' : undefined}
            className={(i === 1 ? 'kalpa ' : '') + (index === i ? 'current' : '')} />
        ))}
      </div>
      <div className="vista-copy">
        <p className="province">Kinnaur, Himachal Pradesh</p>
        <h1 aria-label="Kalpa">{[...'Kalpa'].map((letter, i) => <span key={i} aria-hidden="true">{letter}</span>)}</h1>
      </div>
      <div className="vista-foot">
        <div aria-live="polite" className="view-title">
          <span>0{index + 1} <i/> 0{views.length}</span>
          {views[index][1]}
        </div>
        <Link to="/#village" className="descend">Scroll to explore <Arrow angle={90} size={24}/></Link>
        <div className="view-controls">
          <button aria-label="Previous view" onClick={() => step(-1)}><Arrow angle={180}/></button>
          <div className="view-strip">
            {views.map(([image, label], i) => <button key={image} aria-label={label} aria-pressed={index === i}
              onClick={() => setIndex(i)}><img src={'/asset/' + (i === 0 ? 'guide/dawn-mobile' : image) + '.webp'} alt="" fetchPriority="low"/></button>)}
          </div>
          <button aria-label="Next view" onClick={() => step(1)}><Arrow/></button>
        </div>
      </div>
    </header>
  );
}
