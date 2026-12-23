import useContentData from '../hooks/useContentData';

const photos = [
  ["Bell Holder at a Temple, Kalpa, Kinnaur, North India.jpg", "SpeakingArch", "BY-SA 4.0"],
  ["Buddhist colours.jpg", "Visharad Thakur", "BY-SA 4.0"],
  ["Chini village and Kila (Kalpa), Kinnaur, Himachal Pradesh 01.jpg", "Amanpanta1990", "BY-SA 4.0"],
  ["Eternal hills.jpg", "Tiyasha Purohit", "BY-SA 4.0"],
  ["Fish carving at Narayan Nagini Temple, Kinnaur.jpg", "Tanvi.sharmaaa", "BY 4.0"],
  ["Kalpa (6082342708).jpg", "Ashok Neelakanta from Bangalore, India", "BY 2.0"],
  ["Kalpa Village.jpg", "Sapna Sony", "BY-SA 4.0"],
  ["Kalpa-42-Lochawa Lakhang-gje.jpg", "Gerd Eichmann", "BY-SA 4.0"],
  ["Kalpa-49a-Licht-2016-gje.jpg", "Gerd Eichmann", "BY 4.0"],
  ["Kalpa-49b-Morgenerwachen-2016-gje.jpg", "Gerd Eichmann", "BY 4.0"],
  ["Kalpa-51-Morgenerwachen-2016-gje.jpg", "Gerd Eichmann", "BY 4.0"],
  ["Kalpa-54-Apfelbaum-2016-gje.jpg", "Gerd Eichmann", "BY-SA 4.0"],
  ["Kalpa-56-Zeder-2016-gje.jpg", "Gerd Eichmann", "BY 4.0"],
  ["Kila at chini village in kinnaur, Himachal Pradesh.jpg", "Amanpanta1990", "BY-SA 4.0"],
  ["Kinnaur Kailash Shivling and Kinnaur kailash with Top of Kalpa Temple Photographed by Sumita Roy.jpg", "Sumita Roy Dutta", "BY-SA 4.0"],
  ["Kinnaur Kailash range from Kalpa (48314650226).jpg", "Rajarshi MITRA from Mumbai, India", "BY 2.0"],
  ["Laxmi, Saraswati, and Ganesh carving at Narayan Nagini Temple, Kinnaur.jpg", "Tanvi.sharmaaa", "BY 4.0"],
  ["Old temple gate at kalpa, kinnaur.jpg", "Sapna Sony", "BY 4.0"],
  ["Raldang (kinnar kailash).jpg", "Amanpanta1990", "BY-SA 4.0"],
  ["Stupa in Kalpa, Himachal Pradesh.jpg", "Sanyam Bahga", "BY-SA 3.0"],
  ["Sunset over Kalpa.jpg", "Michael Scalet", "BY-SA 2.0"],
  ["View from Kalpa.JPG", "Amareshwara Sainadh", "BY-SA 3.0"],
  ["Viewfromkalpa.jpg", "Anurupa Chowdhury", "BY 2.0"],
  ["Reckong Peo Market, Kinnaur.jpg", "Sapna Sony", "BY-SA 4.0"],
  ["Reckong Peo, Kinnaur, Himachal Pradesh 01.jpg", "Amanpanta1990", "BY-SA 4.0"],
  ["Reckong Peo Bus terminus, Kinnaur.jpg", "Laluttam", "BY-SA 4.0"],
  ["Kalpa-46-Lochawa Lakhang-gje.jpg", "Gerd Eichmann", "BY-SA 4.0"],
  ["Kalpa-04-Dorf-gje.jpg", "Gerd Eichmann", "BY-SA 4.0"],
  ["Kalpa-18-altes Haus-Schnitzerei-gje.jpg", "Gerd Eichmann", "BY-SA 4.0"],
  ["Kinnauri dance being performed by the people of Chitkul.jpg", "BhotaRohit", "CC0 1.0"],
  ["Morning View of Mount Kinner Kailash.jpg", "Narender Sharma, Blue Particle Solutions", "BY-SA 4.0"],
  ["Chini village and Kila (Kalpa), Kinnaur, Himachal Pradesh 02.jpg", "Amanpanta1990", "BY-SA 4.0"],
  ["Reckong Peo, Kinnaur, Himachal Pradesh 02.jpg", "Amanpanta1990", "BY-SA 4.0"],
  ["Kalpa-48-Hotel Kinner Villa-gje.jpg", "Gerd Eichmann", "BY-SA 4.0"],
  ["Kalpa-52-blaues Haus-gje.jpg", "Gerd Eichmann", "BY-SA 4.0"],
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
  ["Kayang At Mt. piri.jpg", "Lokesh negi"],
  ["Raulane-festival-kinnaur-valley-landscape-1536x807.webp", "Hnn24x7", "CC0 1.0"],
];

const licenses = {
  'BY-SA 3.0': 'licenses/by-sa/3.0/',
  'BY 2.0': 'licenses/by/2.0/',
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
        <p>Maps and directions are provided by <a href="https://maps.google.com/">Google Maps</a>. Location references come from the linked accommodation listings and <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>. Chaka Kanda is shown as an area using <a href="https://aloki.hu/pdf/2104_33493362.pdf#page=4">Singh et al.</a></p>
        <h2>Kalpa and Kinnaur</h2>
        <p>These photographs come from Wikimedia Commons. Images have been resized, converted to WebP and cropped for display. Adaptations retain the licences shown below.</p>
        <ul>
          {photos.map(([name, author, licence = 'BY-SA 4.0']) => (
            <li key={name}>
              <a href={'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(name.replaceAll(' ', '_'))}>
                {name.replace(/\.(jpg|webp)$/i, '').replace(/-1536x807$/, '').replaceAll('-', ' ')}
              </a>
              <span>{author} · <a href={'https://creativecommons.org/' + licenses[licence]}>{licence.startsWith('CC0') ? licence : 'CC ' + licence}</a></span>
            </li>
          ))}
        </ul>
        <p>The Raulane Festival portrait was supplied to Kalpa Tourism.</p>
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
