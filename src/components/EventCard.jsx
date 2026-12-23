import { useState } from 'react';

const landscapes = ['flags.webp', 'naryanitmeple.webp', 'aboutkalpa.png', 'kalpa.webp'];

export default function EventCard({ image, index, date, month, location, highlight, title, desc }) {
    const [imgFailed, setImgFailed] = useState(false);

    return (
        <article className="event-card">
            <div className="event-date-badge">
                {date} {month ? <span>{month}</span> : null}
            </div>
            <div className="card-img-wrap">
                <img
                    src={imgFailed ? '/asset/' + landscapes[index % landscapes.length] : image}
                    alt=""
                    className="card-img"
                    loading="lazy"
                    onError={() => setImgFailed(true)}
                />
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
