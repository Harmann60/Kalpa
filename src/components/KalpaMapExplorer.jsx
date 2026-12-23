import { lazy, Suspense, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Arrow from './Arrow';
import useContentData from '../hooks/useContentData';

const ReliefMap = lazy(() => import('./ReliefMap'));

// OSM nodes 299636580, 4780407005, 5934723105 and 299636581.
// Chaka Kanda is an area reference, not a summit or a marked trailhead.
const places = [
  { id: 'kalpa', title: 'Kalpa', coords: [31.533164, 78.249833], image: '/asset/kalpa.webp',
    desc: 'The village centre, a short walk from the bus stand and the wooden temples of Chini.', to: '/experiences' },
  { id: 'temple', title: 'Narayan Nagini Temple', coords: [31.531118, 78.251871], image: '/asset/guide/narayan.webp',
    desc: 'Look for the stacked roofs and the carved wooden entrance in the old village.', to: '/experiences/narayan-nagini-temple' },
  { id: 'roghi', title: 'Roghi', coords: [31.513064, 78.229979], image: '/asset/guide/temples.webp',
    desc: 'The road southwest from Kalpa leads to hillside orchards and the temple courtyards of Roghi.', to: '/experiences/roghi-village' },
  { id: 'chaka', title: 'Chaka Kanda', coords: [31.54211, 78.23297], image: '/asset/chakka-trek.webp',
    desc: 'Meadow country above Kalpa. This pin identifies the area. Check the trail with a local guide.', to: '/experiences/chakka-meadows' },
  { id: 'peo', title: 'Reckong Peo', coords: [31.542142, 78.270822],
    desc: 'The main transport hub below Kalpa, with local buses, taxis and the district offices.', to: '/planning' },
];

export default function KalpaMapExplorer({ standalone = false }) {
  const frame = useRef(null);
  const [params] = useSearchParams();
  const [view, setView] = useState({ id: params.get('place'), layer: params.get('layer') });
  const { data, error } = useContentData('/data/stays.json');
  const stays = useMemo(() => data.filter(stay => stay.coords), [data]);
  const showingStays = (stays.length > 0 && view.layer === 'stays') || stays.some(item => item.id === view.id);
  const items = showingStays ? stays : places;
  const active = items.find(item => item.id === view.id) || items[0];
  const Heading = standalone ? 'h1' : 'h2';
  const mapLabel = showingStays ? 'Stays' : 'Places';

  function selectFromList(id) {
    setView({ id });
    if (window.matchMedia('(max-width: 1000px)').matches) {
      frame.current.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }

  return (
    <section className="atlas section" id="ridge-map">
      <div className="container">
        <div className="atlas-heading">
          <Heading>Explore the valley</Heading>
          <div className="switches" role="group" aria-label="Map layers">
            <button aria-pressed={!showingStays} onClick={() => setView({ layer: 'places' })}>Places</button>
            <button aria-pressed={showingStays} disabled={!stays.length} onClick={() => setView({ layer: 'stays' })}>Stays</button>
          </div>
        </div>
        {error && <p role="alert">Stay locations could not load. Try refreshing the page.</p>}
        <div className="atlas-grid">
          <div className="atlas-frame" ref={frame}>
            <Suspense fallback={<p role="status">Drawing map…</p>}>
              <ReliefMap items={items} active={active} onChange={setView} view={view} />
            </Suspense>
          </div>
          <div className="atlas-info">
            <div className="atlas-index" role="group" aria-label={mapLabel}>
              {items.map(({ id, title }, i) => (
                <button key={id} aria-pressed={active.id === id} onClick={() => selectFromList(id)}>
                  <span>0{i + 1}</span>{title}<Arrow angle={-45} size={16}/>
                </button>
              ))}
            </div>
            <div className="atlas-focus" aria-live="polite">
              {active.image && <img src={active.image} alt="" loading="lazy"/>}
              <h3>{active.title}</h3>
              <p>{active.desc}</p>
              <div>
                {active.to
                  ? <Link to={active.to}>{active.id === 'peo' ? 'Travel options' : 'Read guide'} <Arrow size={16}/></Link>
                  : <a href={active.bookingUrl} target="_blank" rel="noopener noreferrer">Check dates <Arrow angle={-45} size={16}/></a>}
                <a href={'https://www.google.com/maps/search/?api=1&query=' + active.coords.join(',')}
                  target="_blank" rel="noopener noreferrer">Google Maps <Arrow angle={-45} size={16}/></a>
              </div>
            </div>
          </div>
        </div>
        <p className="map-note">For orientation only. {showingStays && 'Only stays with known coordinates are pinned. '}
          <Link to="/credits#cartography">Map sources</Link></p>
      </div>
    </section>
  );
}
