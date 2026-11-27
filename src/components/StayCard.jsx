import { useState } from 'react';

const FALLBACK_BG = 'linear-gradient(135deg, hsl(220, 10%, 14%) 0%, hsl(220, 10%, 18%) 100%)';

export default function StayCard({
    image,
    type,
    badgeClass,
    title,
    desc,
    priceFrom,
    rating,
    availability,
    isSelected,
    onViewDetails,
}) {
    const [imgFailed, setImgFailed] = useState(false);

    return (
        <div className={`stay-card ${isSelected ? 'stay-card--selected' : ''}`}>
            <div className="stay-img-wrap" style={imgFailed ? { background: FALLBACK_BG } : undefined}>
                {!imgFailed && (
                    <img
                        src={image}
                        alt={title}
                        className="stay-img"
                        loading="lazy"
                        onError={() => setImgFailed(true)}
                    />
                )}
                <span className={`stay-badge ${badgeClass}`}>{type}</span>
                {rating ? <span className="stay-rating-pill">★ {rating}</span> : null}
            </div>
            <div className="stay-content">
                <div className="stay-meta-top">
                    {priceFrom ? (
                        <span className="stay-price">
                            ₹{priceFrom.toLocaleString('en-IN')} <small>/ night</small>
                        </span>
                    ) : null}
                    {availability ? <span className="stay-availability">{availability}</span> : null}
                </div>
                <h3 className="stay-title">{title}</h3>
                <p className="stay-desc">{desc}</p>
                <button type="button" className="btn-primary stay-cta" onClick={onViewDetails}>
                    {isSelected ? 'Viewing Details' : 'View Details'}
                </button>
            </div>
        </div>
    );
}
