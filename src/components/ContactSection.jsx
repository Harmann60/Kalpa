import PageHeading from './PageHeading';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import useContentData from '../hooks/useContentData';
import { trackEvent } from '../utils/analytics';

const RATE_LIMIT_MS = 30_000;

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function ContactSection() {
  const [searchParams] = useSearchParams();
  const stayParam = searchParams.get('stay') || '';

  const { data, isLoading, error } = useContentData('/data/site.json', {});
  const { data: staysData } = useContentData('/data/stays.json', []);
  const contacts = data?.contacts ?? {};
  const deskEmail = contacts.email || 'travel@kalpa-tourism.in';

  const [stayOverride, setStayOverride] = useState(null);
  const activeStayId = stayOverride !== null ? stayOverride : stayParam;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    website: '',
  });
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [mailtoHref, setMailtoHref] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setFormError('');
    setSuccessMessage('');
    setMailtoHref('');

    if (formData.website.trim()) {
      setFormError('Submission blocked.');
      return;
    }

    const lastInquiryAt = Number(localStorage.getItem('lastInquiryAt') || 0);
    if (Date.now() - lastInquiryAt < RATE_LIMIT_MS) {
      setFormError('Please wait 30 seconds before submitting another inquiry.');
      return;
    }

    if (formData.name.trim().length < 2) {
      setFormError('Please enter your name.');
      return;
    }

    if (!isValidEmail(formData.email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }

    if (formData.message.trim().length < 10) {
      setFormError('Please enter at least 10 characters in your inquiry.');
      return;
    }

    const subject = activeStayId
      ? `Kalpa Stay Inquiry (${activeStayId})`
      : 'Kalpa Trip Inquiry';
    const body = [
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      activeStayId ? `Stay: ${activeStayId}` : null,
      '',
      formData.message.trim(),
    ]
      .filter(Boolean)
      .join('\n');

    setMailtoHref(`mailto:${deskEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);

    try {
      localStorage.setItem('lastInquiryAt', String(Date.now()));
    } catch {
      // Ignore storage errors
    }

    setSuccessMessage('Inquiry validated and prepared. You can also send it directly via your email app below.');
    trackEvent('inquiry_submitted', { stayId: activeStayId || 'general' });
    setFormData({ name: '', email: '', message: '', website: '' });
  };

  return (
    <section id="contact" className="section">
      <div className="container reveal">
        <PageHeading image="kalpa">Contact the travel desk</PageHeading>
        <p className="subtitle">Prepare an inquiry here, then send it from your email app.</p>
        {isLoading ? <p className="form-feedback">Loading contact details...</p> : null}
        {error ? <p className="form-feedback form-feedback-error">{error}</p> : null}

        <div className="transport-grid" style={{ marginTop: '2rem' }}>
          <div className="logistics-panel">
            <div className="logistics-item">
              <h3 className="logistics-title">Travel desk</h3>
              <p className="logistics-desc"><strong>Phone:</strong> {contacts.phone}</p>
              <p className="logistics-desc"><strong>Email:</strong> {contacts.email}</p>
              <p className="logistics-desc"><strong>Address:</strong> {contacts.address}</p>
              <p className="logistics-desc"><strong>Office Hours:</strong> {contacts.officeHours}</p>
              <a
                className="btn-primary stay-cta"
                href={contacts.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('contact_map_opened')}
              >
                Find Kalpa on Google Maps
              </a>
            </div>
          </div>

          <form className="glass-panel" onSubmit={handleSubmit} noValidate>
            <label className="input-label" htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              className="input-field contact-field"
              value={formData.name}
              onChange={(event) => setFormData((prev) => ({ ...prev, name: event.target.value }))}
              placeholder="Your full name"
            />

            <label className="input-label" htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              type="email"
              className="input-field contact-field"
              value={formData.email}
              onChange={(event) => setFormData((prev) => ({ ...prev, email: event.target.value }))}
              placeholder="you@example.com"
            />

            <label className="input-label" htmlFor="contact-stay">Stay (optional)</label>
            <select
              id="contact-stay"
              className="input-field contact-field"
              value={activeStayId}
              onChange={(event) => setStayOverride(event.target.value)}
            >
              <option value="">General Kalpa Trip Inquiry</option>
              {staysData.map((stay) => (
                <option key={stay.id} value={stay.id}>
                  {stay.title} ({stay.type} · ₹{stay.priceFrom}/night)
                </option>
              ))}
            </select>

            <label className="input-label" htmlFor="contact-message">Inquiry</label>
            <textarea
              id="contact-message"
              className="input-field contact-field contact-textarea"
              value={formData.message}
              onChange={(event) => setFormData((prev) => ({ ...prev, message: event.target.value }))}
              placeholder="Dates, group size, route questions, or stay requests..."
              rows={4}
            />

            <input
              type="text"
              aria-hidden="true"
              tabIndex={-1}
              autoComplete="off"
              className="honeypot"
              value={formData.website}
              onChange={(event) => setFormData((prev) => ({ ...prev, website: event.target.value }))}
            />

            {formError ? <p className="form-feedback form-feedback-error" role="alert">{formError}</p> : null}
            {successMessage ? (
              <div className="form-feedback form-feedback-success" role="status">
                <p>{successMessage}</p>
                {mailtoHref ? (
                  <a href={mailtoHref} className="btn-outline" style={{ display: 'inline-block', marginTop: '0.6rem' }}>
                    Send via Email App &rarr;
                  </a>
                ) : null}
              </div>
            ) : null}
            <button className="btn-primary btn-full" type="submit">Send Inquiry</button>
          </form>
        </div>
      </div>
    </section>
  );
}
