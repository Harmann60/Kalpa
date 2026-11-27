import { useState } from 'react';
import { Link } from 'react-router-dom';

const LANDMARKS = [
  {
    id: 'chakka-meadows',
    name: 'Chakka Meadows',
    tag: 'High-Altitude Trek',
    elevation: '3,800 m',
    distance: '3 km climb from Kalpa',
    bestTime: '7:30 AM – 2:00 PM',
    summary: 'Spruce & cedar forest trail beside a glacial stream opening onto wildflower meadows below Kinner Kailash.',
    guideTo: '/experiences/chakka-meadows',
    mapUrl: 'https://maps.google.com/?q=Chakka+Meadows+Kalpa+Himachal+Pradesh',
    x: 24,
    y: 22,
  },
  {
    id: 'roghi-cliff',
    name: 'Roghi Cliff Viewpoint',
    tag: 'Sunset Vantage',
    elevation: '3,200 m',
    distance: '4 km drive on Roghi road',
    bestTime: '4:30 PM – Sunset',
    summary: 'Dramatic cliff edge overlooking the Sutlej river gorge with unobstructed views of Mt. Raldang.',
    guideTo: '/experiences/roghi-cliff',
    mapUrl: 'https://maps.google.com/?q=Suicide+Point+Roghi+Kalpa',
    x: 16,
    y: 52,
  },
  {
    id: 'roghi-village',
    name: 'Roghi Village',
    tag: 'Heritage & Orchards',
    elevation: '3,000 m',
    distance: '1.5 km walk from Kalpa',
    bestTime: 'Morning or Afternoon',
    summary: 'Living Kinnauri village with stone-and-deodar homes, apple orchards, handloom shawls, and Raulane traditions.',
    guideTo: '/experiences/roghi-village',
    mapUrl: 'https://maps.google.com/?q=Roghi+Village+Kinnaur+Himachal+Pradesh',
    x: 36,
    y: 56,
  },
  {
    id: 'narayan-nagini',
    name: 'Narayan-Nagini & Gompa',
    tag: 'Sacred Architecture',
    elevation: '2,960 m',
    distance: 'Kalpa Village Centre',
    bestTime: '9:00 AM – 5:00 PM',
    summary: 'Multi-tiered Kinnauri pagoda temple carved in dark deodar alongside the 10th-century Hu-Bu-Lan-Car Gompa.',
    guideTo: '/experiences/narayan-nagini-temple',
    mapUrl: 'https://maps.google.com/?q=Narayan+Nagini+Temple+Kalpa',
    x: 54,
    y: 48,
  },
  {
    id: 'kinner-kailash',
    name: 'Kinner Kailash Skyline',
    tag: 'Sacred Range',
    elevation: '6,050 m',
    distance: 'Across Sutlej Valley',
    bestTime: 'Sunrise (5:30–7:00 AM)',
    summary: 'The sacred 6,050m massif and twin-pyramid Mt. Raldang (5,499m) towering directly across from Kalpa.',
    guideTo: '/experiences',
    mapUrl: 'https://maps.google.com/?q=Kinner+Kailash+Kinnaur',
    x: 82,
    y: 18,
  },
  {
    id: 'reckong-peo',
    name: 'Reckong Peo',
    tag: 'Transit & Permits Hub',
    elevation: '2,290 m',
    distance: '10 km down link road',
    bestTime: 'Daytime (ATMs & SDM)',
    summary: 'District headquarters with HRTC bus stand, ATMs, fuel, Kalachakra Monastery, and the SDM office for Inner Line Permits.',
    guideTo: '/planning',
    mapUrl: 'https://maps.google.com/?q=Reckong+Peo+Himachal+Pradesh',
    x: 72,
    y: 78,
  },
];

export default function KalpaMapExplorer() {
  const [activeId, setActiveId] = useState('chakka-meadows');
  const active = LANDMARKS.find((l) => l.id === activeId) || LANDMARKS[0];

  return (
    <section id="ridge-map" className="section">
      <div className="container">
        <span className="section-eyebrow">Orientation & Elevation</span>
        <h2 className="text-gradient">Explore the Kalpa Ridge.</h2>
        <p className="subtitle">Tap any landmark to inspect elevation, distance from Kalpa village, and trail guides.</p>

        <div className="ridge-map-grid">
          <div className="ridge-map-canvas" role="region" aria-label="Interactive Kalpa Ridge elevation map">
            <svg viewBox="0 0 800 460" className="ridge-map-svg" aria-hidden="true">
              <defs>
                <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#EFF6FF" />
                  <stop offset="100%" stopColor="#F8FAFC" />
                </linearGradient>
                <linearGradient id="mountainBack" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#CBD5E1" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#E2E8F0" stopOpacity="0.3" />
                </linearGradient>
                <linearGradient id="ridgeFront" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#F7F8FA" stopOpacity="0.9" />
                </linearGradient>
              </defs>

              <rect width="800" height="460" rx="18" fill="url(#skyGrad)" />

              {/* Subtle elevation contour lines */}
              <path d="M0 110 Q220 70 460 120 T800 85" fill="none" stroke="#DBEAFE" strokeWidth="1.5" strokeDasharray="6 6" />
              <path d="M0 230 Q260 190 500 250 T800 220" fill="none" stroke="#E5E7EB" strokeWidth="1.5" strokeDasharray="5 5" />
              <path d="M0 340 Q300 310 540 365 T800 350" fill="none" stroke="#E5E7EB" strokeWidth="1.5" strokeDasharray="5 5" />

              {/* Kinner Kailash distant massif */}
              <path
                d="M420 260 L535 120 L605 165 L660 72 L735 155 L800 105 L800 320 L420 320 Z"
                fill="url(#mountainBack)"
              />
              {/* Snow caps */}
              <path d="M660 72 L630 125 L655 118 L675 130 L692 108 Z" fill="#FFFFFF" opacity="0.9" />
              <path d="M535 120 L505 168 L530 158 L552 168 Z" fill="#FFFFFF" opacity="0.85" />

              {/* Kalpa / Roghi foreground ridge */}
              <path
                d="M0 180 Q120 95 210 110 Q320 140 430 225 Q530 295 660 355 L800 390 L800 460 L0 460 Z"
                fill="url(#ridgeFront)"
              />

              {/* Sutlej river winding in gorge */}
              <path
                d="M180 460 C270 395 410 385 520 345 C610 312 690 325 800 285"
                fill="none"
                stroke="#60A5FA"
                strokeWidth="4"
                strokeOpacity="0.65"
              />
              <text x="455" y="388" fill="#2563EB" fontSize="11" fontWeight="600" opacity="0.75">
                Sutlej River Gorge
              </text>

              {/* Connecting trail / road dashed path */}
              <path
                d="M128 239 Q210 250 288 258 Q360 245 432 221 Q510 285 576 359"
                fill="none"
                stroke="#B8801F"
                strokeWidth="2.5"
                strokeDasharray="6 5"
                opacity="0.7"
              />
              <path
                d="M192 101 Q240 185 288 258"
                fill="none"
                stroke="#15803D"
                strokeWidth="2.5"
                strokeDasharray="4 4"
                opacity="0.75"
              />
            </svg>

            {LANDMARKS.map((landmark) => {
              const isActive = landmark.id === activeId;
              return (
                <button
                  key={landmark.id}
                  type="button"
                  className={`ridge-pin ${isActive ? 'active' : ''}`}
                  style={{ left: `${landmark.x}%`, top: `${landmark.y}%` }}
                  onClick={() => setActiveId(landmark.id)}
                  aria-pressed={isActive}
                >
                  <span className="ridge-pin-dot" />
                  <span className="ridge-pin-label">
                    {landmark.name}
                    <small>{landmark.elevation}</small>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="ridge-map-detail glass-panel" role="region" aria-live="polite">
            <div className="ridge-detail-top">
              <span className="card-tag">{active.tag}</span>
              <span className="ridge-elevation-pill">{active.elevation}</span>
            </div>
            <h3>{active.name}</h3>
            <p className="ridge-detail-summary">{active.summary}</p>

            <dl className="ridge-meta-list">
              <div>
                <dt>Distance</dt>
                <dd>{active.distance}</dd>
              </div>
              <div>
                <dt>Best Time</dt>
                <dd>{active.bestTime}</dd>
              </div>
            </dl>

            <div className="stay-actions">
              <Link to={active.guideTo} className="btn-primary">
                Open Guide &rarr;
              </Link>
              <a
                href={active.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                Google Maps
              </a>
            </div>

            <div className="ridge-quick-list">
              {LANDMARKS.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  className={`ridge-quick-chip ${l.id === activeId ? 'active' : ''}`}
                  onClick={() => setActiveId(l.id)}
                >
                  {l.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
