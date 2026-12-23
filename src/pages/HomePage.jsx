import { Link } from 'react-router-dom';
import Arrow from '../components/Arrow';
import Hero from '../components/Hero';
import QuickInfoBar from '../components/QuickInfoBar';
import ScrollReveal from '../components/ScrollReveal';
import useContentData from '../hooks/useContentData';

const chapters = [
  ['/events', 'Festivals in Kinnaur', 'From winter rituals to the apple harvest'],
  ['/stays', 'Where to stay', 'Compare village homestays and mountain retreats'],
  ['/planning#itinerary-builder', 'Build an itinerary', 'Choose your trip length, season and pace'],
];

export default function HomePage() {
  const { data, error } = useContentData('/data/experiences.json');
  return (
    <>
      <Hero />
      <section id="village" className="section">
        <ScrollReveal className="container village">
          <div>
            <h2>Life beneath<br/><em>Kinner Kailash</em></h2>
            <p>At 2,960 metres, the first light in Kalpa falls on the peaks across the valley. Down in the village, narrow lanes wind past carved wooden temples and into the apple orchards.</p>
            <p>Start at the temple courtyard. Then follow the road towards Roghi for a look down into the Sutlej gorge.</p>
            <Link className="underlink" to="/experiences#ridge-map">Explore the ridge map <Arrow angle={-45}/></Link>
          </div>
          <img src="/asset/aboutkalpa.png" width="640" height="800" loading="lazy" alt="Kalpa’s rooftops below the peaks of Kinner Kailash" />
        </ScrollReveal>
      </section>
      <section className="section walks">
        <div className="container">
          <div className="walks-head">
            <h2>Out in Kalpa</h2>
            <Link className="underlink" to="/experiences">All experiences <Arrow angle={-45}/></Link>
          </div>
          {error && <p role="alert">{error}</p>}
          <div className="walks-list">
            {data.map(({ id, title, image, tag }, i) => (
              <ScrollReveal key={id} delay={i % 2 * 90}>
                <Link to={'/experiences/' + id}>
                  <div><img loading="lazy" src={image} alt="" /></div>
                  <p>{tag}</p>
                  <h3>{title} <Arrow angle={-45} size={26}/></h3>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section journey">
        <ScrollReveal className="container">
          <h2>Plan your visit</h2>
          {chapters.map(([url, title, description]) => (
            <Link to={url} key={url}>
              <h3>{title}</h3><span>{description}</span><Arrow angle={-45} size={28}/>
            </Link>
          ))}
        </ScrollReveal>
      </section>
      <QuickInfoBar />
    </>
  );
}
