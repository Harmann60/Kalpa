import { useState } from 'react';
import Accordion from './Accordion';
import { trackEvent } from '../utils/analytics';

const PROVIDERS = {
    flight: {
        label: 'Flights',
        hub: 'Shimla (SLV) or Chandigarh (IXC) Airport',
        routeNote: 'Nearest major airport is Chandigarh (IXC, ~9–10 hrs drive via NH5) or Shimla (SLV, ~7–8 hrs drive).',
        baseUrl: 'https://www.makemytrip.com/flights/',
        cta: 'Browse Flights on MakeMyTrip',
    },
    train: {
        label: 'Trains',
        hub: 'Kalka (KLK) or Shimla (SML) Railway Station',
        routeNote: 'Take a train to Kalka, then either the Kalka–Shimla heritage toy train or a taxi/HRTC bus along NH5 to Reckong Peo & Kalpa.',
        baseUrl: 'https://www.irctc.co.in/nget/train-search',
        cta: 'Search Trains on IRCTC',
    },
    bus: {
        label: 'Buses',
        hub: 'Reckong Peo (10 km below Kalpa)',
        routeNote: 'Overnight HRTC Volvo & ordinary buses run from Delhi ISBT Kashmere Gate, Chandigarh, and Shimla directly to Reckong Peo.',
        baseUrl: 'https://online.hrtchp.com/oprs-web/guest/home.do?h=1',
        cta: 'Book HRTC Buses Online',
    },
};

export default function Planning() {
    const [mode, setMode] = useState('flight');
    const [fromLocation, setFromLocation] = useState('');
    const [formError, setFormError] = useState('');
    const [feedback, setFeedback] = useState('');

    const provider = PROVIDERS[mode];

    const handleSearch = (event) => {
        event.preventDefault();
        const departure = fromLocation.trim();
        if (departure.length < 2) {
            setFormError('Please enter your departure city (at least 2 characters).');
            setFeedback('');
            return;
        }

        setFormError('');
        const openedWindow = window.open(provider.baseUrl, '_blank', 'noopener,noreferrer');
        if (!openedWindow) {
            setFormError('Popup was blocked by the browser. Please allow popups and try again.');
            setFeedback('');
            return;
        }

        setFeedback(`Opened ${provider.label} booking portal. Route from ${departure} to ${provider.hub}, then continue via NH5 to Kalpa.`);
        trackEvent('travel_search_opened', { mode, departure });
    };

    return (
        <section id="planning" className="section">
            <div className="container reveal">
                <h2 className="text-gradient">Travel Logistics.</h2>
                <p className="subtitle" style={{ marginBottom: "2rem" }}>Plan your ascent to the Kinnaur valley with essential details.</p>

                <div className="transport-grid">
                    <div className="logistics-panel accordion-wrapper">
                        <Accordion title="Weather & Best Time to Visit" defaultOpen={true}>
                            <p><strong>Summer (Apr - Jun):</strong> 8°C to 24°C. Perfect for sightseeing and clear views of the Kailash range.</p>
                            <p style={{ marginTop: '0.5rem' }}><strong>Monsoon (Jul - Sep):</strong> Heavy rainfall can cause landslides on NH5. Travel with caution.</p>
                            <p style={{ marginTop: '0.5rem' }}><strong>Winter (Oct - Mar):</strong> Temperatures drop below freezing (-5°C to 10°C). Ideal for snow lovers, though many roads may close temporarily.</p>
                        </Accordion>

                        <Accordion title="Road Conditions & Routes">
                            <p><strong>Route 1 (Primary):</strong> Shimla-Kinnaur route via NH5. This is the recommended route offering gradual acclimatization. It is mostly well-maintained by BRO.</p>
                            <p style={{ marginTop: '0.5rem' }}><strong>Route 2 (Spiti Circuit):</strong> Manali-Kaza route. Travel from Manali via Kunzum Pass to Kaza and then Kalpa. <em>(Note: Kunzum Pass is closed in winter).</em></p>
                        </Accordion>

                        <Accordion title="Permits & Regulations">
                            <p><strong>Indian Citizens:</strong> No special permits are required to visit Kalpa or Reckong Peo.</p>
                            <p style={{ marginTop: '0.5rem' }}><strong>Foreign Nationals:</strong> An Inner Line Permit (ILP) is required if you are traveling beyond Reckong Peo towards Spiti Valley (Sumdo border). Permits can be obtained at the SDM office in Reckong Peo.</p>
                        </Accordion>

                        <Accordion title="Essential Packing List">
                            <ul style={{ paddingLeft: '1.2rem', marginTop: '0.5rem' }}>
                                <li>Heavy woolens and thermals (especially for winter)</li>
                                <li>Sturdy trekking shoes and windproof jacket</li>
                                <li>Basic medical kit for altitude sickness (Diamox)</li>
                                <li>Cash (ATMs in Reckong Peo can occasionally run out)</li>
                            </ul>
                        </Accordion>
                    </div>

                    <form className="glass-panel" onSubmit={handleSearch} noValidate>
                        <div className="tabs">
                            <button
                                type="button"
                                className={`tab-btn ${mode === 'flight' ? 'active' : ''}`}
                                onClick={() => { setMode('flight'); setFeedback(''); }}
                            >Flights</button>
                            <button
                                type="button"
                                className={`tab-btn ${mode === 'train' ? 'active' : ''}`}
                                onClick={() => { setMode('train'); setFeedback(''); }}
                            >Railway</button>
                            <button
                                type="button"
                                className={`tab-btn ${mode === 'bus' ? 'active' : ''}`}
                                onClick={() => { setMode('bus'); setFeedback(''); }}
                            >HRTC</button>
                        </div>

                        <p className="planning-route-note">{provider.routeNote}</p>

                        <div className="input-group">
                            <label className="input-label" htmlFor="planning-from">From</label>
                            <input
                                id="planning-from"
                                type="text"
                                placeholder="Departure City (e.g. Delhi, Chandigarh)"
                                className="input-field"
                                value={fromLocation}
                                onChange={(event) => setFromLocation(event.target.value)}
                                aria-invalid={!!formError}
                                aria-describedby={formError ? 'planning-form-error' : undefined}
                                required
                            />
                        </div>
                        <div className="input-group">
                            <label className="input-label" htmlFor="planning-to">Recommended Hub</label>
                            <input
                                id="planning-to"
                                type="text"
                                value={provider.hub}
                                readOnly
                                className="input-field"
                                style={{ cursor: "not-allowed", color: "var(--text-secondary)" }}
                            />
                        </div>
                        {formError ? (
                            <p id="planning-form-error" className="form-feedback form-feedback-error" role="alert">{formError}</p>
                        ) : null}
                        {feedback ? (
                            <p className="form-feedback form-feedback-success" role="status">{feedback}</p>
                        ) : null}
                        <button id="search-btn" className="btn-primary btn-full" type="submit">
                            {provider.cta}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
