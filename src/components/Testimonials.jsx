import useContentData from '../hooks/useContentData';

export default function Testimonials() {
  const { data, isLoading, error } = useContentData('/data/site.json', {});
  const testimonials = data?.testimonials ?? [];

  return (
    <section id="testimonials" className="section">
      <div className="container reveal">
        <h2>Traveler Stories.</h2>
        <p className="subtitle">What real visitors say about their Kalpa experience.</p>
        {isLoading ? <p className="form-feedback">Loading testimonials...</p> : null}
        {error ? <p className="form-feedback form-feedback-error">{error}</p> : null}
        <div className="events-grid">
          {testimonials.map((item) => (
            <article key={item.id} className="event-card testimonial-card">
              <div className="event-content testimonial-content">
                <div className="testimonial-head">
                  <span className="card-tag">{item.tripType}</span>
                  {item.rating ? (
                    <span className="testimonial-stars" aria-label={`${item.rating} out of 5 stars`}>
                      {'★'.repeat(item.rating)}
                    </span>
                  ) : null}
                </div>
                <p className="testimonial-quote">“{item.quote}”</p>
                <div className="testimonial-author">
                  <strong>{item.name}</strong>
                  {(item.origin || item.season) ? (
                    <span>
                      {[item.origin, item.season].filter(Boolean).join(' · ')}
                    </span>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
