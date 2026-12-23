import { useState } from 'react';
import { Link } from 'react-router-dom';
import ExperienceCard from './ExperienceCard';
import Arrow from './Arrow';
import useContentData from '../hooks/useContentData';

export default function Experiences() {
  const { data, isLoading, error } = useContentData('/data/experiences.json');
  const [filter, setFilter] = useState('All');
  const entries = data.filter(e => filter === 'All' || e.tag === filter);

  return (
    <section id="destinations" className="excursions">
      <header className="experience-cover">
        <img src="/asset/guide/skyline.webp" alt="Snow peaks above the temple roof in Kalpa" fetchPriority="high"/>
        <div className="container">
          <h1>Experiences</h1>
          <Link to="/map" className="underlink">Explore the map <Arrow angle={-45}/></Link>
        </div>
      </header>
      <div className="container excursion-content">
        <div className="excursion-filters">
          <div className="switches" role="group" aria-label="Experience type">
            {['All', 'Walks', 'Culture', 'Views'].map(label => (
              <button key={label} aria-pressed={label === filter} onClick={() => setFilter(label)}>{label}</button>
            ))}
          </div>
          {!isLoading && !error && <span role="status">{entries.length} guides</span>}
        </div>
        {isLoading && <p role="status">Loading the guides…</p>}
        {error && <p role="alert">{error}</p>}
        <div className="excursion-grid">
          {entries.map(entry => <ExperienceCard key={entry.id} {...entry}/>)}
        </div>
      </div>
    </section>
  );
}
