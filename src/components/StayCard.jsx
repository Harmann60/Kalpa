import { Link } from 'react-router-dom';
import Arrow from './Arrow';
import { trackEvent } from '../utils/analytics';

export default function StayCard({ stay }) {
  const { id, image, alt, type, area, title, desc, provider, bookingUrl, coords } = stay;
  const booking = {
    href: bookingUrl, target: '_blank', rel: 'noopener noreferrer',
    onClick: () => trackEvent('stay_booking_started', { stayId: id }),
  };

  return (
    <article className="lodging-item">
      <a {...booking} className="lodging-photo" aria-label={'View ' + title + ' on ' + provider}>
        <img src={image} alt={alt} loading="lazy"/>
      </a>
      <div className="lodging-area">
        <span>{type}</span>
        {coords
          ? <Link to={'/map?place=' + id}>{area} <Arrow size={15} angle={-45}/></Link>
          : <a href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(title + ', ' + area)}
            target="_blank" rel="noopener noreferrer">{area} <Arrow size={15} angle={-45}/></a>}
      </div>
      <h2>{title}</h2>
      <p>{desc}</p>
      <div className="lodging-links">
        <a {...booking} className="underlink" aria-label={'Book ' + title + ' on ' + provider}>Book on {provider} <Arrow size={19} angle={-45}/></a>
        <Link to={'/contact?stay=' + id}>Inquire</Link>
      </div>
    </article>
  );
}
