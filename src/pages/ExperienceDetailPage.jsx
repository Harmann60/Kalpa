import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import useContentData from '../hooks/useContentData';
import ScrollReveal from '../components/ScrollReveal';

const MONTH_STATUS = {
  recommended: { label: 'Recommended', className: 'month-card--recommended', dot: 'month-card__dot month-card__dot--green' },
  possible: { label: 'Possible', className: 'month-card--possible', dot: 'month-card__dot month-card__dot--amber' },
  notRecommended: { label: 'Not recommended', className: 'month-card--not', dot: 'month-card__dot month-card__dot--red' },
};

export default function ExperienceDetailPage() {
  const { id } = useParams();
  const { data: experiences, isLoading, error } = useContentData('/data/experiences.json', []);
  const [experience, setExperience] = useState(null);

  useEffect(() => {
    if (experiences.length > 0) {
      const found = experiences.find((e) => e.id === id);
      if (found) {
        setExperience(found);
      } else {
        setExperience(null);
      }
    }
  }, [experiences, id]);

  if (isLoading) {
    return (
      <div className="page-spacer">
        <div className="container" style={{ textAlign: 'center', paddingTop: '4rem' }}>
          <p className="form-feedback">Loading...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-spacer">
        <div className="container" style={{ textAlign: 'center', paddingTop: '4rem' }}>
          <p className="form-feedback form-feedback-error">{error}</p>
          <Link to="/experiences" className="btn-outline" style={{ marginTop: '1.5rem', display: 'inline-block' }}>
            &larr; Back to Experiences
          </Link>
        </div>
      </div>
    );
  }

  if (!experience) {
    return (
      <div className="page-spacer">
        <div className="container" style={{ textAlign: 'center', paddingTop: '4rem' }}>
          <h2>Experience not found</h2>
          <p className="subtitle" style={{ marginBottom: '1.5rem' }}>The experience you're looking for doesn't exist.</p>
          <Link to="/experiences" className="btn-primary">&larr; Back to Experiences</Link>
        </div>
      </div>
    );
  }

  const nearby = (experience.nearby || [])
    .map((nid) => experiences.find((e) => e.id === nid))
    .filter(Boolean);

  return (
    <div className="page-spacer experience-detail-page">
      {/* ── 1 · Hero ─────────────────────────────────────────── */}
      <section className="experience-detail__hero">
        <img src={experience.heroImage} alt={experience.title} className="experience-detail__image" />
        <div className="experience-detail__hero-overlay" />
        <div className="container experience-detail__hero-content">
          <Link to="/experiences" className="experience-detail__back">&larr; All Experiences</Link>
          <span className="card-tag" style={{ background: 'rgba(184,128,31,0.2)', color: 'var(--accent-primary)' }}>
            {experience.tag}
          </span>
          <h1 className="experience-detail__title">{experience.title}</h1>
          <p className="experience-detail__subtitle">{experience.tagline}</p>
        </div>
      </section>

      {/* ── 2 · Overview + 3 · Quick Facts ──────────────────── */}
      <section className="detail-section detail-overview">
        <div className="container">
          <ScrollReveal>
            <div className="detail-overview__grid">
              <div className="detail-overview__intro">
                <span className="section-eyebrow">Overview</span>
                <h2 className="section-title">Welcome to {experience.title}</h2>
                <p className="detail-overview__text">{experience.overview}</p>
              </div>

              <div className="detail-facts">
                {experience.facts.map((fact) => (
                  <div className="fact-card" key={fact.label}>
                    <span className="fact-card__icon" aria-hidden="true">{fact.icon}</span>
                    <div className="fact-card__body">
                      <span className="fact-card__label">{fact.label}</span>
                      <span className="fact-card__value">{fact.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── 4 · Detailed Experience ─────────────────────────── */}
      {experience.sections && experience.sections.length > 0 && (
        <section className="detail-section detail-journey">
          <div className="container">
            <ScrollReveal>
              <div className="detail-section__head">
                <span className="section-eyebrow">The Journey</span>
                <h2 className="section-title">Step by step, moment by moment</h2>
              </div>
            </ScrollReveal>

            {experience.sections.map((section, i) => (
              <ScrollReveal key={section.heading}>
                <article className={`journey-row ${i % 2 === 1 ? 'journey-row--flip' : ''}`}>
                  <div className="journey-row__media">
                    <img src={section.image} alt={section.heading} loading="lazy" />
                  </div>
                  <div className="journey-row__body">
                    <span className="journey-row__step">Step {String(i + 1).padStart(2, '0')}</span>
                    <h3>{section.heading}</h3>
                    <p>{section.text}</p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </section>
      )}

      {/* ── 5 · Month-by-month ───────────────────────────────── */}
      {experience.months && experience.months.length > 0 && (
        <section className="detail-section detail-months">
          <div className="container">
            <ScrollReveal>
              <div className="detail-section__head">
                <span className="section-eyebrow">Best Time to Visit</span>
                <h2 className="section-title">Kalpa through the year</h2>
                <div className="month-legend">
                  <span className="month-legend__item">
                    <span className="month-card__dot month-card__dot--green" /> Recommended
                  </span>
                  <span className="month-legend__item">
                    <span className="month-card__dot month-card__dot--amber" /> Possible
                  </span>
                  <span className="month-legend__item">
                    <span className="month-card__dot month-card__dot--red" /> Not recommended
                  </span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="month-grid">
                {experience.months.map((m) => {
                  const status = MONTH_STATUS[m.status] || MONTH_STATUS.possible;
                  return (
                    <div className={`month-card ${status.className}`} key={m.month}>
                      <span className={status.dot} aria-hidden="true" />
                      <h3 className="month-card__name">{m.month}</h3>
                      <p className="month-card__note">{m.note}</p>
                      <span className="month-card__status">{status.label}</span>
                    </div>
                  );
                })}
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* ── 6 · What to See ──────────────────────────────────── */}
      {experience.see && experience.see.length > 0 && (
        <section className="detail-section detail-see">
          <div className="container">
            <ScrollReveal>
              <div className="detail-section__head">
                <span className="section-eyebrow">What to See</span>
                <h2 className="section-title">The sights that make it unforgettable</h2>
              </div>
              <div className="see-grid">
                {experience.see.map((item) => (
                  <div className="see-card" key={item.title}>
                    <span className="see-card__icon" aria-hidden="true">{item.icon}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* ── 7 · What to Carry ────────────────────────────────── */}
      {experience.carry && experience.carry.length > 0 && (
        <section className="detail-section detail-carry">
          <div className="container">
            <ScrollReveal>
              <div className="carry-panel">
                <div className="carry-panel__intro">
                  <span className="section-eyebrow">What to Carry</span>
                  <h2 className="section-title">Pack light, be ready</h2>
                  <p>Everything on this list fits in a daypack. Layer up, hydrate, and you'll be comfortable from trailhead to summit.</p>
                </div>
                <ul className="carry-list">
                  {experience.carry.map((item) => (
                    <li key={item}>
                      <span className="carry-list__check" aria-hidden="true">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* ── 8 · Safety & Travel Tips ─────────────────────────── */}
      {experience.safety && experience.safety.length > 0 && (
        <section className="detail-section detail-safety">
          <div className="container">
            <ScrollReveal>
              <div className="detail-section__head">
                <span className="section-eyebrow">Safety & Tips</span>
                <h2 className="section-title">Travel wise, stay safe</h2>
              </div>
              <div className="safety-grid">
                {experience.safety.map((tip) => (
                  <div className="safety-card" key={tip.title}>
                    <h3>{tip.title}</h3>
                    <p>{tip.desc}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* ── 9 · Nearby Attractions ───────────────────────────── */}
      {nearby.length > 0 && (
        <section className="detail-section detail-nearby">
          <div className="container">
            <ScrollReveal>
              <div className="detail-section__head">
                <span className="section-eyebrow">Keep Exploring</span>
                <h2 className="section-title">Explore More Around Kalpa</h2>
              </div>
              <div className="nearby-grid">
                {nearby.map((e) => (
                  <Link to={`/experiences/${e.id}`} className="nearby-card" key={e.id}>
                    <div className="nearby-card__media">
                      <img src={e.image} alt={e.title} loading="lazy" />
                    </div>
                    <div className="nearby-card__body">
                      <span className="card-tag">{e.tag}</span>
                      <h3>{e.title}</h3>
                      <p>{e.desc}</p>
                      <span className="nearby-card__cta">Explore &rarr;</span>
                    </div>
                  </Link>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* ── 10 · CTA ─────────────────────────────────────────── */}
      <section className="detail-section detail-cta">
        <div className="container">
          <ScrollReveal>
            <div className="detail-cta__panel">
              <span className="section-eyebrow" style={{ color: 'rgba(255,255,255,0.75)' }}>Your Journey Awaits</span>
              <h2 className="section-title">Ready to explore {experience.title}?</h2>
              <p>{experience.ctaText || 'Plan your visit, pack your bag, and let the mountains do the rest.'}</p>
              <div className="detail-cta__actions">
                <Link to="/planning" className="btn-primary">Plan Your Visit</Link>
                <Link to="/experiences" className="btn-outline btn-outline--light">Explore More Experiences</Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
