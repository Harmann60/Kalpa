import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { trackEvent } from '../utils/analytics';

const SEASON_META = {
  springSummer: {
    label: 'Spring & Summer (Apr–Jun)',
    advisory: 'Clear Kinner Kailash mornings, 8°C–24°C. Carry light layers for sunset breeze and sun protection for Chakka.',
    packing: [
      'Broken-in trekking shoes',
      'Fleece + light windproof jacket',
      'SPF 50 sunscreen & sunglasses',
      'Reusable 1.5L water bottle',
      'Cash from Shimla / Reckong Peo ATM',
    ],
  },
  autumn: {
    label: 'Autumn (Sep–Nov)',
    advisory: 'Peak mountain clarity & apple harvest. Crisp 4°C–18°C days; pack a warm down layer for early sunrise views.',
    packing: [
      'Warm packable down jacket',
      'Sturdy walking / trail shoes',
      'Thermals for chilly mornings',
      'Camera + extra battery (cold drains cells)',
      'Cash & ID for Reckong Peo / Spiti road',
    ],
  },
  winter: {
    label: 'Winter Snow (Dec–Mar)',
    advisory: 'Sub-zero nights (-5°C to 8°C). Verify NH5 snow clearance; Chakka upper meadow requires local guide & snow gear.',
    packing: [
      'Heavy insulated jacket & woolens',
      'Thermal base layers (top & bottom)',
      'Waterproof snow boots & wool socks',
      'Gloves, beanie & lip balm',
      'Power bank + basic altitude/cold kit',
    ],
  },
};

function buildItinerary(days, season, style) {
  const isWinter = season === 'winter';
  const chakkaNote = isWinter
    ? 'Guided snow walk up the lower forest trail toward Chakka (turn back if snow gets deep).'
    : 'Early 7:30 AM start through cedar forests to 3,800m meadows facing Kinner Kailash.';

  const day1 = {
    day: 'Day 1',
    title: 'Arrive, Acclimatize & Village Heritage',
    slots: [
      {
        time: 'Afternoon',
        activity: 'Check into your Kalpa stay, rest at 2,960m, and enjoy hot Kinnauri tea overlooking the peaks.',
        link: { to: '/stays', label: 'Browse Stays' },
      },
      {
        time: 'Late Afternoon',
        activity: 'Visit Narayan-Nagini Temple & neighbouring Hu-Bu-Lan-Car Gompa for ancient deodar woodcraft.',
        link: { to: '/experiences/narayan-nagini-temple', label: 'Temple Guide' },
      },
      {
        time: 'Sunset',
        activity: 'Short drive to Roghi Cliff Viewpoint for golden alpenglow over the Sutlej gorge.',
        link: { to: '/experiences/roghi-cliff', label: 'Roghi Cliff Guide' },
      },
    ],
  };

  const day2 =
    style === 'culture'
      ? {
          day: 'Day 2',
          title: 'Roghi Village, Handlooms & Orchards',
          slots: [
            {
              time: 'Morning',
              activity: 'Slow walk along the orchard lane to Roghi Village; explore heritage slate-roof homes & devta courtyard.',
              link: { to: '/experiences/roghi-village', label: 'Roghi Village Guide' },
            },
            {
              time: 'Afternoon',
              activity: 'Meet local Kinnauri shawl weavers and explore seasonal bazaar stalls in Reckong Peo.',
              link: { to: '/events', label: 'Cultural Calendar' },
            },
            {
              time: 'Evening',
              activity: 'Home-cooked Kinnauri dinner (rajma, siddu, buckwheat) at your homestay.',
            },
          ],
        }
      : {
          day: 'Day 2',
          title: 'Chakka Meadows Ridge Hike',
          slots: [
            {
              time: 'Morning',
              activity: chakkaNote,
              link: { to: '/experiences/chakka-meadows', label: 'Chakka Trek Guide' },
            },
            {
              time: 'Afternoon',
              activity: 'Picnic facing Mt. Raldang (5,499m) and descend along the mountain stream before 3 PM.',
            },
            {
              time: 'Evening',
              activity: 'Stroll through Kalpa market or unwind with a quiet village sunset.',
            },
          ],
        };

  const day3 = {
    day: 'Day 3',
    title: style === 'trekker' ? 'Roghi Trail & Scenic Departure' : 'Sunrise Peaks, Roghi Walk & Departure',
    slots: [
      {
        time: 'Sunrise',
        activity: 'Watch first light hit Kinner Kailash (6,050m) from Kalpa ridge before breakfast.',
      },
      {
        time: 'Morning',
        activity:
          style === 'culture'
            ? 'Gentle morning forest walk on the lower Chakka stream trail.'
            : 'Walk the 1.5 km apple-orchard trail to Roghi Village for handloom shawls & local stories.',
        link: {
          to: style === 'culture' ? '/experiences/chakka-meadows' : '/experiences/roghi-village',
          label: style === 'culture' ? 'Chakka Guide' : 'Roghi Village Guide',
        },
      },
      {
        time: 'Afternoon',
        activity: 'Head down to Reckong Peo (10 km) for return transit along NH5 toward Shimla or onward to Spiti.',
        link: { to: '/planning', label: 'Route Details' },
      },
    ],
  };

  const day4 = {
    day: 'Day 4',
    title: 'Sangla & Chitkul Day Excursion',
    slots: [
      {
        time: 'Morning',
        activity: 'Drive down to Karcham and climb the Baspa River gorge to Sangla and Rakcham.',
      },
      {
        time: 'Afternoon',
        activity: 'Explore Chitkul — the last inhabited village near the Indo-Tibetan border — and Baspa riverbanks.',
      },
      {
        time: 'Evening',
        activity: 'Return to Kalpa (approx. 2.5–3 hrs) for a relaxed night under clear Himalayan stars.',
      },
    ],
  };

  const day5 = {
    day: 'Day 5',
    title: 'Reckong Peo Market, Monastery & Return',
    slots: [
      {
        time: 'Morning',
        activity: 'Visit Kalachakra Monastery in Reckong Peo and pick up Kinnauri chilgoza pine nuts, apples, or woolens.',
      },
      {
        time: 'Midday',
        activity: 'Foreign nationals heading north can collect an Inner Line Permit at the SDM Office in Reckong Peo.',
        link: { to: '/faq', label: 'Permit FAQs' },
      },
      {
        time: 'Afternoon',
        activity: 'Begin your scenic return journey via NH5 toward Narkanda & Shimla.',
      },
    ],
  };

  if (days === 2) return [day1, day2];
  if (days === 5) return [day1, day2, day3, day4, day5];
  return [day1, day2, day3];
}

export default function ItineraryBuilder() {
  const [days, setDays] = useState(3);
  const [season, setSeason] = useState('autumn');
  const [style, setStyle] = useState('balanced');
  const [checkedItems, setCheckedItems] = useState({});
  const [copied, setCopied] = useState(false);

  const seasonInfo = SEASON_META[season];
  const itinerary = useMemo(() => buildItinerary(days, season, style), [days, season, style]);

  const packedCount = seasonInfo.packing.filter((item) => checkedItems[`${season}-${item}`]).length;

  const toggleItem = (item) => {
    const key = `${season}-${item}`;
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCopy = async () => {
    const lines = [
      `Kalpa ${days}-Day Itinerary (${seasonInfo.label})`,
      seasonInfo.advisory,
      '',
      ...itinerary.flatMap((d) => [
        `${d.day}: ${d.title}`,
        ...d.slots.map((s) => `  - [${s.time}] ${s.activity}`),
        '',
      ]),
      'Packing Checklist:',
      ...seasonInfo.packing.map((item) => `  [ ] ${item}`),
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      trackEvent('itinerary_copied', { days, season, style });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="itinerary-builder" className="section" style={{ backgroundColor: 'var(--bg-surface)' }}>
      <div className="container">
        <div className="itinerary-header">
          <div>
            <span className="section-eyebrow">Interactive Planner</span>
            <h2 className="text-gradient">Build Your Kalpa Itinerary.</h2>
            <p className="subtitle">Customize your trip length, season, and pace to get a ready-to-use Himalayan plan.</p>
          </div>
          <button type="button" className="btn-outline" onClick={handleCopy}>
            {copied ? '✓ Itinerary Copied' : 'Copy Plan'}
          </button>
        </div>

        <div className="itinerary-controls">
          <div className="itinerary-control-group">
            <span className="itinerary-control-label">Duration</span>
            <div className="itinerary-pills" role="group" aria-label="Trip duration">
              {[2, 3, 5].map((d) => (
                <button
                  key={d}
                  type="button"
                  className={`itinerary-pill ${days === d ? 'active' : ''}`}
                  onClick={() => setDays(d)}
                >
                  {d} Days
                </button>
              ))}
            </div>
          </div>

          <div className="itinerary-control-group">
            <span className="itinerary-control-label">Season</span>
            <div className="itinerary-pills" role="group" aria-label="Travel season">
              {[
                { id: 'springSummer', label: 'Apr–Jun' },
                { id: 'autumn', label: 'Sep–Nov' },
                { id: 'winter', label: 'Dec–Mar' },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`itinerary-pill ${season === s.id ? 'active' : ''}`}
                  onClick={() => setSeason(s.id)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="itinerary-control-group">
            <span className="itinerary-control-label">Travel Style</span>
            <div className="itinerary-pills" role="group" aria-label="Travel style">
              {[
                { id: 'balanced', label: 'Balanced' },
                { id: 'trekker', label: 'Trekker' },
                { id: 'culture', label: 'Culture & Slow' },
              ].map((st) => (
                <button
                  key={st.id}
                  type="button"
                  className={`itinerary-pill ${style === st.id ? 'active' : ''}`}
                  onClick={() => setStyle(st.id)}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="itinerary-advisory">
          <strong>{seasonInfo.label}:</strong> {seasonInfo.advisory}
        </div>

        <div className="itinerary-layout">
          <div className="itinerary-days">
            {itinerary.map((dayPlan) => (
              <article key={dayPlan.day} className="itinerary-day-card">
                <div className="itinerary-day-head">
                  <span className="itinerary-day-badge">{dayPlan.day}</span>
                  <h3>{dayPlan.title}</h3>
                </div>
                <ul className="itinerary-slots">
                  {dayPlan.slots.map((slot) => (
                    <li key={slot.time} className="itinerary-slot">
                      <span className="itinerary-slot-time">{slot.time}</span>
                      <div className="itinerary-slot-body">
                        <p>{slot.activity}</p>
                        {slot.link ? (
                          <Link to={slot.link.to} className="itinerary-slot-link">
                            {slot.link.label} &rarr;
                          </Link>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <aside className="itinerary-checklist-card">
            <div className="itinerary-checklist-head">
              <h3>Smart Packing Checklist</h3>
              <span className="itinerary-progress">
                {packedCount}/{seasonInfo.packing.length} packed
              </span>
            </div>
            <p className="itinerary-checklist-sub">Tailored for {seasonInfo.label}</p>
            <ul className="itinerary-checklist">
              {seasonInfo.packing.map((item) => {
                const isChecked = !!checkedItems[`${season}-${item}`];
                return (
                  <li key={item}>
                    <label className={`itinerary-check-label ${isChecked ? 'checked' : ''}`}>
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleItem(item)}
                      />
                      <span>{item}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
            <Link to="/contact" className="btn-primary btn-full" style={{ textAlign: 'center', display: 'block' }}>
              Ask Travel Desk About This Plan
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
