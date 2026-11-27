import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="page-spacer section">
      <div className="container" style={{ textAlign: 'center', padding: '5rem 1rem' }}>
        <span className="section-eyebrow">404 — Trail Not Found</span>
        <h1 className="section-title" style={{ marginTop: '0.5rem' }}>
          Looks like you wandered off the ridge.
        </h1>
        <p className="subtitle" style={{ margin: '1rem auto 2rem', maxWidth: '520px' }}>
          The page you are looking for doesn&apos;t exist or may have moved. Head back to Kalpa village or pick a trail below.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn-primary">Back to Home</Link>
          <Link to="/experiences" className="btn-outline">Explore Experiences</Link>
          <Link to="/stays" className="btn-outline">Browse Stays</Link>
        </div>
      </div>
    </section>
  );
}
