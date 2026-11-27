import { useState } from 'react';

const FALLBACK_BG = 'linear-gradient(135deg, hsl(220, 10%, 14%) 0%, hsl(220, 10%, 18%) 100%)';

export default function EventCard({ image, date, month, location, highlight, title, desc }) {
    const [imgFailed, setImgFailed] = useState(false);

    return (
        <article className="event-card">
            <div className="event-date-badge">
                {date} {month ? <span>{month}</span> : null}
            </div>
            <div className="card-img-wrap" style={imgFailed ? { background: FALLBACK_BG } : undefined}>
                {!imgFailed && (
                    <img
                        src={image}
                        alt={title}
                        className="card-img"
                        loading="lazy"
                        onError={() => setImgFailed(true)}
                    />
                )}
            </div>
            <div className="event-content">
                {(highlight || location) ? (
                    <div className="event-meta-row">
                        {highlight ? <span className="card-tag">{highlight}</span> : null}
                        {location ? <span className="event-location">{location}</span> : null}
                    </div>
                ) : null}
                <h3 className="event-title">{title}</h3>
                <p className="card-desc">{desc}</p>
            </div>
        </article>
    );
}
