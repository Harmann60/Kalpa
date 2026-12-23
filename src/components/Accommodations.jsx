import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import StayCard from './StayCard';
import useContentData from '../hooks/useContentData';
import { trackEvent } from '../utils/analytics';

export default function Accommodations() {
    const { data: staysData, isLoading, error } = useContentData('/data/stays.json', []);
    const [typeFilter, setTypeFilter] = useState('All');
    const [sortOrder, setSortOrder] = useState('price-asc');
    const [selectedStayId, setSelectedStayId] = useState(null);
    const sliderRef = useRef(null);

    const filteredStays = useMemo(() => {
        const byType = staysData.filter((stay) => typeFilter === 'All' || stay.type === typeFilter);
        return byType.sort((a, b) => {
            if (sortOrder === 'price-desc') return b.priceFrom - a.priceFrom;
            if (sortOrder === 'rating-desc') return b.rating - a.rating;
            return a.priceFrom - b.priceFrom;
        });
    }, [staysData, typeFilter, sortOrder]);

    const selectedStay = useMemo(
        () => filteredStays.find((stay) => stay.id === selectedStayId) || null,
        [filteredStays, selectedStayId]
    );

    const scrollSlider = (direction) => {
        if (!sliderRef.current) return;
        sliderRef.current.scrollBy({ left: direction * 360, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    };

    return (
        <section id="accommodations" className="section" style={{ backgroundColor: "var(--bg-surface)" }}>
            <div className="container reveal">
                <div className="stays-header-row">
                    <div>
                        <h2 className="text-gradient">Where to stay</h2>
                        <p className="subtitle">Photos are illustrative. Check current prices and availability with the property.</p>
                    </div>
                    {filteredStays.length > 1 ? (
                        <div className="slider-controls" aria-label="Scroll stays">
                            <button
                                type="button"
                                className="slider-arrow-btn"
                                onClick={() => scrollSlider(-1)}
                                aria-label="Previous stays"
                            >
                                &larr;
                            </button>
                            <button
                                type="button"
                                className="slider-arrow-btn"
                                onClick={() => scrollSlider(1)}
                                aria-label="Next stays"
                            >
                                &rarr;
                            </button>
                        </div>
                    ) : null}
                </div>

                <div className="filter-row">
                    <div className="filter-pills" role="group" aria-label="Filter by stay type">
                        {['All', 'Hotel', 'Retreat', 'Homestay', 'Hostel'].map((type) => (
                            <button
                                key={type}
                                type="button"
                                className={`filter-pill ${typeFilter === type ? 'active' : ''}`}
                                aria-pressed={typeFilter === type}
                                onClick={() => setTypeFilter(type)}
                            >
                                {type}
                            </button>
                        ))}
                    </div>

                    <div className="filter-sort">
                        <label htmlFor="stay-sort">Sort</label>
                        <select id="stay-sort" value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
                            <option value="price-asc">Price: Low to High</option>
                            <option value="price-desc">Price: High to Low</option>
                            <option value="rating-desc">Rating: High to Low</option>
                        </select>
                    </div>
                </div>

                {isLoading ? <p className="form-feedback">Loading stays...</p> : null}
                {error ? <p className="form-feedback form-feedback-error">{error}</p> : null}
                {!isLoading && !error && filteredStays.length === 0 ? <p className="form-feedback">No stays found.</p> : null}

                <div className="horizontal-slider" ref={sliderRef}>
                    {filteredStays.map((stay, index) => (
                        <StayCard
                            key={stay.id}
                            index={index}
                            image={stay.image}
                            type={stay.type}
                            badgeClass={stay.badgeClass}
                            title={stay.title}
                            desc={stay.desc}
                            priceFrom={stay.priceFrom}
                            rating={stay.rating}
                            isSelected={selectedStay?.id === stay.id}
                            onViewDetails={() => {
                                trackEvent('stay_view_details', { stayId: stay.id });
                                setSelectedStayId(stay.id);
                            }}
                        />
                    ))}
                </div>

                {selectedStay ? (
                    <div className="glass-panel stay-details" role="region" aria-live="polite">
                        <div className="stay-details__head">
                            <h3>{selectedStay.title}</h3>
                            <button
                                type="button"
                                className="stay-details__close"
                                onClick={() => setSelectedStayId(null)}
                                aria-label="Close stay details"
                            >
                                &times;
                            </button>
                        </div>
                        <p className="stay-desc">{selectedStay.desc}</p>
                        <p><strong>Starting Price:</strong> ₹{selectedStay.priceFrom.toLocaleString('en-IN')} / night</p>
                        <p><strong>Guest Rating:</strong> {selectedStay.rating} / 5</p>
                        <div className="stay-actions">
                            <a
                                className="btn-primary"
                                href={selectedStay.bookingUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackEvent('stay_booking_started', { stayId: selectedStay.id })}
                            >
                                Check prices
                            </a>
                            <a
                                className="btn-outline"
                                href={selectedStay.locationMap}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackEvent('stay_map_opened', { stayId: selectedStay.id })}
                            >
                                View on Map
                            </a>
                            <Link
                                className="btn-outline"
                                to={`/contact?stay=${encodeURIComponent(selectedStay.id)}`}
                                onClick={() => trackEvent('stay_inquiry_started', { stayId: selectedStay.id })}
                            >
                                Inquire
                            </Link>
                        </div>
                    </div>
                ) : null}
            </div>
        </section>
    );
}
