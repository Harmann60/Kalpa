import { useState } from 'react';

const FALLBACK_BG = 'linear-gradient(135deg, hsl(220, 10%, 14%) 0%, hsl(220, 10%, 20%) 100%)';

function extractMetaFromFacts(facts = []) {
    const getVal = (label) => facts.find((f) => f.label?.toLowerCase() === label)?.value;
    const duration = getVal('duration');
    const difficulty = getVal('difficulty');
    const altitude = getVal('altitude');
    if (!duration && !difficulty && !altitude) return null;
    return { duration, difficulty, altitude };
}

export default function ExperienceCard({ image, tag, title, desc, meta, facts }) {
    const [imgFailed, setImgFailed] = useState(false);
    const resolvedMeta = meta || extractMetaFromFacts(facts);

    return (
        <div className="gallery-item" style={imgFailed ? { background: FALLBACK_BG } : undefined}>
            {!imgFailed && (
                <img
                    src={image}
                    alt={title}
                    className="gallery-img"
                    loading="lazy"
                    onError={() => setImgFailed(true)}
                />
            )}
            <div className="gallery-overlay">
                <div className="gallery-content">
                    <span className="card-tag">{tag}</span>
                    <h3 className="gallery-title">{title}</h3>
                    <p className="gallery-desc">{desc}</p>

                    {resolvedMeta && (
                        <div className="meta-badges">
                            {resolvedMeta.duration && <span className="meta-badge">⏱ {resolvedMeta.duration}</span>}
                            {resolvedMeta.difficulty && <span className="meta-badge">⛰ {resolvedMeta.difficulty}</span>}
                            {resolvedMeta.altitude && <span className="meta-badge">⬆ {resolvedMeta.altitude}</span>}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
