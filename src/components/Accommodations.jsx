import { useState } from 'react';
import { Link } from 'react-router-dom';
import StayCard from './StayCard';
import Arrow from './Arrow';
import useContentData from '../hooks/useContentData';

export default function Accommodations() {
  const { data, isLoading, error } = useContentData('/data/stays.json');
  const [type, setType] = useState('All');
  const [sort, setSort] = useState('featured');
  const stays = data.filter(s => type === 'All' || s.type === type);
  if (sort === 'name') stays.sort((a,b) => a.title.localeCompare(b.title));
  if (sort === 'area') stays.sort((a,b) => a.area.localeCompare(b.area));

  return (
    <section className="section lodging" id="accommodations">
      <div className="container">
        <div className="lodging-heading">
          <h1>Where to stay</h1>
          <Link className="underlink" to="/map?layer=stays">View on map <Arrow angle={-45}/></Link>
        </div>
        <div className="lodging-tools">
          <div className="switches" role="group" aria-label="Stay type">
            {['All', ...new Set(data.map(s => s.type))].map(filter => (
              <button key={filter} aria-pressed={type === filter} onClick={() => setType(filter)}>
                {filter === 'All' ? 'All stays' : filter + 's'}
              </button>
            ))}
          </div>
          <select value={sort} aria-label="Order properties" onChange={e => setSort(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="name">Name A–Z</option>
            <option value="area">By area</option>
          </select>
        </div>
        {error && <p role="alert">{error}</p>}
        {isLoading && <p role="status">Loading stays…</p>}
        <div className="lodging-grid">
          {stays.map(stay => <StayCard key={stay.id} stay={stay} />)}
        </div>
      </div>
    </section>
  );
}
