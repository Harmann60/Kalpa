import { useState } from 'react';

const landscapes = ['kalpa.webp', 'aboutkalpa.png', 'flags.webp', 'dusk.webp', 'naryanitmeple.webp', 'kalpabg.jpg'];

export default function StayCard({
    image,
    index,
    type,
    badgeClass,
    title,
    desc,
    priceFrom,
    rating,
    isSelected,
    onViewDetails,
}) {
    const [imgFailed, setImgFailed] = useState(false);

    return (
        <div className={`stay-card ${isSelected ? 'stay-card--selected' : ''}`}>
            <div className="stay-img-wrap">
                <img
                    src={imgFailed ? '/asset/' + landscapes[index % landscapes.length] : image}
                    alt=""
                    className="stay-img"
                    loading="lazy"
                    onError={() => setImgFailed(true)}
                />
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
