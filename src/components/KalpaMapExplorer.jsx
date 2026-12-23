import { Link, useSearchParams } from 'react-router-dom';
import Arrow from './Arrow';
import useContentData from '../hooks/useContentData';

const places = [
  { id: 'kalpa', title: 'Kalpa village', coords: [31.533164, 78.249833], zoom: 15,
    desc: 'Start in the old village of Chini, close to the temple courtyard and the lanes up to the orchards.', to: '/experiences' },
  { id: 'temple', title: 'Narayan Nagini Temple', coords: [31.531118, 78.251871],
    desc: 'Look for the stacked roofs and carved doorway in the old village.', to: '/experiences/narayan-nagini-temple' },
  { id: 'gompa', title: 'Hu-Bu-Lan-Kar Gompa', query: 'Kalpa Monastery, Kalpa, Kinnaur, Himachal Pradesh',
    desc: 'Follow the prayer flags to the white stupa in the village.', to: '/experiences/kalpa-monastery' },
  { id: 'roghi', title: 'Roghi village', coords: [31.513064, 78.229979],
    desc: 'Follow the road southwest from Kalpa towards the orchards and temple courtyards of Roghi.', to: '/experiences/roghi-village' },
  { id: 'cliff', title: 'Roghi Cliff', query: 'Suicide Point, Kalpa, Roghi Road, Kinnaur, Himachal Pradesh',
    desc: 'The roadside viewpoint between Kalpa and Roghi. Stay well back from the edge.', to: '/experiences/roghi-cliff' },
  { id: 'chaka', title: 'Chaka Kanda meadows', coords: [31.54211, 78.23297], zoom: 14,
    desc: 'This pin marks the meadow area. Confirm the starting point and walking route with a local guide.', to: '/experiences/chakka-meadows' },
  { id: 'peo', title: 'Reckong Peo', coords: [31.542142, 78.270822],
    desc: 'The district town below Kalpa, with the main market, bus connections and taxis.', to: '/experiences/reckong-peo-market' },
];

export default function KalpaMapExplorer() {
  const [params, setParams] = useSearchParams();
  const { data: stays, isLoading, error } = useContentData('/data/stays.json');
  const id = params.get('place');
  const showingStays = params.get('layer') === 'stays' || stays.some(stay => stay.id === id);
  const choices = showingStays ? stays : places;
  const active = choices.find(item => item.id === id) || choices[0];
  const select = place => setParams({ place }, { replace: true });
  const query = active && encodeURIComponent(active.query || active.coords?.join(',') ||
    [active.title, active.area, 'Kinnaur', 'Himachal Pradesh'].join(', '));

  return (
    <section className="map-page section" id="ridge-map">
      <div className="container">
        <h1>Kalpa on the map</h1>
        <div className="map-layout">
          <div className="map-choose">
            <div className="switches" role="group" aria-label="Location type">
              <button aria-pressed={!showingStays} onClick={() => select('kalpa')}>Places</button>
              <button aria-pressed={showingStays} disabled={!stays.length} onClick={() => setParams({ layer: 'stays' }, { replace: true })}>Stays</button>
            </div>
            {error && <p role="alert">The stay list couldn’t load. Try refreshing the page.</p>}
            {isLoading && <p role="status">Loading locations…</p>}
            {active && <select value={active.id} aria-label="Choose a location" onChange={e => select(e.target.value)}>
              {choices.map(item => <option key={item.id} value={item.id}>
                {item.title}{item.town ? ' · ' + item.town : ''}
              </option>)}
            </select>}
          </div>
          {active && !isLoading && (
            <>
              <div className="map-canvas" data-lenis-prevent="">
                <iframe key={active.id} title={'Google Maps — ' + active.title}
                  src={'https://www.google.com/maps?q=' + query + '&hl=en&z=' + (active.zoom || 16) + '&output=embed'}
                  referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
              </div>
              <div className="map-summary" aria-live="polite">
                <h2>{active.title}</h2>
                {active.area && <p className="map-address">{active.area}</p>}
                <p>{active.desc}</p>
                <div className="map-actions">
                  {active.id !== 'chaka' &&
                    <a className="btn-primary" target="_blank" rel="noopener noreferrer"
                      href={'https://www.google.com/maps/dir/?api=1&destination=' + query}>Get directions <Arrow angle={-45} size={17}/></a>}
                  <a className="underlink" target="_blank" rel="noopener noreferrer"
                    href={'https://www.google.com/maps/search/?api=1&query=' + query}>Open Google Maps <Arrow angle={-45} size={16}/></a>
                  {active.to
                    ? <Link className="underlink" to={active.to}>Explore the guide <Arrow size={16}/></Link>
                    : <a className="underlink" href={active.bookingUrl} target="_blank" rel="noopener noreferrer">
                      Book on {active.provider} <Arrow angle={-45} size={16}/></a>}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
