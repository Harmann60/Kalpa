import useContentData from '../hooks/useContentData';

const photos = [
  ["Kinner Kailash Mountain Range (edited).jpg", "Anubhav Agarwal, edited by UnpetitproleX"],
  ["View of Kalpa Village, Kinnaur, Himachal Pradesh.jpg", "Sidhant12sharma"],
  ["Kinnaur Kailash, Himachal, India.jpg", "Prateek Singh"],
  ["Kinnar Kailash range at Kalpa.jpg", "Rahulraees"],
  ["Kinnaur Kailash from Kalpa on june 2015.jpg", "Goutam1962"],
  ["Buddhist Temple and Jorkaden Peak from Kalpa at Himachal Pradesh India.jpg", "Sumita Roy Dutta"],
  ["Kalpa Village Lane.jpg", "Tanvi.sharmaaa"],
  ["Aerial view of Kalpa, Kinnaur, Himachal Pradesh, India (2020).jpg", "Mukul.chauhan45"],
  ["Kalpa Himachal.jpg", "Gili Chupak", "BY-SA 2.0"],
  ["Roghi village kalpa.jpg", "Rahulraees"],
  ["Wooden Carving at Narayan Nagini Temple, Kinnaur.jpg", "Tanvi.sharmaaa", "BY 4.0"],
  ["Narayan Nagini Temple, Kinnaur.jpg", "Tanvi.sharmaaa", "BY 4.0"],
  ["Narayana Temple in Roghi village, Himachal Pradesh.jpg", "Amitabha Gupta"],
  ["Kalpa suicide point.jpg", "Rahulraees"],
  ["KINNAURI FOLK DRESS.jpg", "Negiatul27"],
  ["Kayang At Mt. piri.jpg", "Lokesh negi"],
  ["Raulane-festival-kinnaur-valley-landscape-1536x807.webp", "Hnn24x7", "CC0 1.0"],
];

const licenses = {
  'BY-SA 4.0': 'licenses/by-sa/4.0/',
  'BY-SA 2.0': 'licenses/by-sa/2.0/',
  'BY 4.0': 'licenses/by/4.0/',
  'CC0 1.0': 'publicdomain/zero/1.0/',
};

export default function CreditsPage() {
  const { data, error } = useContentData('/data/stays.json');

  return (
    <div className="page-spacer">
      <section className="credits section container">
        <h1>Photography &amp; maps</h1>
        <h2 id="cartography">Map sources</h2>
        <p>Roads, trails, water, woodland, buildings and village locations © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>. The <a href="/map/kalpa.json" download>local map extract</a> is available under the <a href="https://opendatacommons.org/licenses/odbl/1-0/">Open Database Licence</a>.</p>
        <p>Terrain shading uses <a href="https://registry.opendata.aws/terrain-tiles/">Mapzen Terrain Tiles</a> built from United States 3DEP (formerly NED) and global GMTED2010 and SRTM terrain data, courtesy of the U.S. Geological Survey.</p>
        <p>Stay locations come from OpenStreetMap and property listings. The Chaka Kanda area reference comes from <a href="https://aloki.hu/pdf/2104_33493362.pdf#page=4">Singh et al.</a> Maps are displayed with <a href="https://leafletjs.com/">Leaflet</a>.</p>
        <h2>Kalpa and Kinnaur</h2>
        <p>These photographs come from Wikimedia Commons. Images have been resized, converted to WebP and cropped for display. Adaptations retain the licences shown below.</p>
        <ul>
          {photos.map(([name, author, licence = 'BY-SA 4.0']) => (
            <li key={name}>
              <a href={'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(name.replaceAll(' ', '_'))}>
                {name.replace(/\.(jpg|webp)$/, '').replace(/-1536x807$/, '').replaceAll('-', ' ')}
              </a>
              <span>{author} · <a href={'https://creativecommons.org/' + licenses[licence]}>{licence.startsWith('CC0') ? licence : 'CC ' + licence}</a></span>
            </li>
          ))}
        </ul>
        <p>Additional photographs of Chakka Meadows and the road to Roghi come from the original Kalpa Tourism site.</p>
        <h2>Places to stay</h2>
        <p>Property photographs come from the listings below. Rights remain with the respective photographers and property owners.</p>
        {error && <p role="alert">Unable to load property credits. Please refresh the page.</p>}
        <ul>
          {data.map(({ id, title, provider, bookingUrl }) => (
            <li key={id}>{title}
              {id === 'rakpa-regency'
                ? <a href="https://www.mountainmysteries.com/single-hotel/rakpa-regency">Mountain Mysteries</a>
                : <a href={bookingUrl}>{provider}</a>}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
