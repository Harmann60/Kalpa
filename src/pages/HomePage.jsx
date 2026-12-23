import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import Arrow from '../components/Arrow';
import Hero from '../components/Hero';
import QuickInfoBar from '../components/QuickInfoBar';
import ScrollReveal from '../components/ScrollReveal';
import useContentData from '../hooks/useContentData';

const chapters = [
  ['/stays', 'Where to stay', '/asset/guide/villa.webp'],
  ['/planning#itinerary-builder', 'Build an itinerary', '/asset/guide/panorama.webp'],
  ['/map', 'Explore the map', '/asset/guide/town.webp'],
];

export default function HomePage() {
  const { data, error } = useContentData('/data/experiences.json');
  const story = useRef(null);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.photo-window').forEach(frame => {
        gsap.fromTo(frame.querySelector('img'), { yPercent: -9 }, {
          yPercent: 0, ease: 'none',
          scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    }, story);
    return () => media.revert();
  }, []);

  return (
    <div ref={story}>
      <Hero />
      <section id="village" className="section">
        <div className="container village">
          <ScrollReveal>
            <h2>Life beneath<br/><em>Kinner Kailash</em></h2>
            <p>At 2,960 metres, the first light in Kalpa falls on the peaks across the valley. Down in the village, narrow lanes wind past carved wooden temples and into the apple orchards.</p>
            <p>Start at the temple courtyard. Then follow the road towards Roghi for a look down into the Sutlej gorge.</p>
            <Link className="underlink" to="/map">Explore the valley map <Arrow angle={-45}/></Link>
          </ScrollReveal>
          <div className="village-pair">
            <div className="photo-window"><img src="/asset/guide/cloud.webp" loading="lazy" alt="Clouds lifting over Kalpa’s rooftops" /></div>
            <img src="/asset/guide/lane.webp" loading="lazy" alt="Prayer flags strung across a narrow lane in Kalpa"/>
          </div>
        </div>
      </section>
      <section className="section walks">
        <div className="container">
          <div className="walks-head">
            <h2>Out in Kalpa</h2>
            <Link className="underlink" to="/experiences">All experiences <Arrow angle={-45}/></Link>
          </div>
          {error && <p role="alert">{error}</p>}
          <div className="walks-list">
            {data.filter(item => item.homeImage).map(({ id, title, homeImage, tag, facts }, i) => (
              <ScrollReveal key={id} delay={i % 2 * 90}>
                <Link to={'/experiences/' + id}>
                  <div><img loading="lazy" src={homeImage} alt="" /></div>
                  <p>{tag} · {facts.find(f => f.label === 'Duration')?.value}</p>
                  <h3>{title} <Arrow angle={-45} size={26}/></h3>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
      <Link to="/events" className="culture photo-window">
        <img src="/asset/guide/raulane.webp" loading="lazy" alt="Traditional dress at the Raulane festival"/>
        <div className="container">
          <h2>Festivals of<br/><em>Kinnaur</em></h2>
          <span className="underlink">See the calendar <Arrow angle={-45}/></span>
        </div>
      </Link>
      <section className="section journey">
        <ScrollReveal className="container">
          <h2>Plan your visit</h2>
          {chapters.map(([url, title, image]) => (
            <Link to={url} key={url}>
              <img src={image} alt="" loading="lazy"/><h3>{title}</h3><Arrow angle={-45} size={28}/>
            </Link>
          ))}
        </ScrollReveal>
      </section>
      <QuickInfoBar />
    </div>
  );
}
