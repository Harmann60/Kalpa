import EventCard from './EventCard';
import useContentData from '../hooks/useContentData';

export default function Events() {
    const { data: eventsData, isLoading, error } = useContentData('/data/events.json', []);

    return (
        <section id="events" className="section" style={{ backgroundColor: "var(--bg-base)" }}>
            <div className="container reveal">
                <h2 className="text-gradient">Festivals of Kinnaur</h2>
                <p className="subtitle">Festival dates follow the local calendar. Confirm them in the village before you travel.</p>
                {isLoading ? <p className="form-feedback">Loading events...</p> : null}
                {error ? <p className="form-feedback form-feedback-error">{error}</p> : null}
                {!isLoading && !error && eventsData.length === 0 ? <p className="form-feedback">No events listed.</p> : null}

                <div className="events-grid">
                    {eventsData.map((event, index) => (
                        <EventCard
                            key={event.id}
                            index={index}
                            image={event.image}
                            date={event.date}
                            month={event.month}
                            location={event.location}
                            highlight={event.highlight}
                            title={event.title}
                            desc={event.desc}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
