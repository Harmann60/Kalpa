import EventCard from './EventCard';
import ScrollReveal from './ScrollReveal';
import useContentData from '../hooks/useContentData';

export default function Events() {
  const { data, isLoading, error } = useContentData('/data/events.json');
  return (
    <section id="events" className="section">
      <div className="container">
        <h1>Festivals of Kinnaur</h1>
        <p className="subtitle">Dates follow the local calendar. Confirm them in the village before you travel.</p>
        {isLoading && <p role="status">Loading events…</p>}
        {error && <p role="alert">{error}</p>}
        {data.map((event, i) => <ScrollReveal key={event.id}><EventCard {...event} first={i === 0}/></ScrollReveal>)}
      </div>
    </section>
  );
}
