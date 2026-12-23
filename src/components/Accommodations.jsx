import { useState } from 'react';
import { Link } from 'react-router-dom';
import StayCard from './StayCard';
import Arrow from './Arrow';
import useContentData from '../hooks/useContentData';

export default function Accommodations() {
  const { data, isLoading, error } = useContentData('/data/stays.json');
  const [type, setType] = useState('All');
  const [town, setTown] = useState('');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');
  const query = search.trim().toLowerCase();
  const stays = data.filter(s => (!town || s.town === town)
    && (type === 'All' || s.type === type)
    && [s.title, s.area, s.town, s.type].join(' ').toLowerCase().includes(query));
  if (sort === 'name') stays.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === 'area') stays.sort((a, b) => a.town.localeCompare(b.town) || a.area.localeCompare(b.area));

  function reset() {
    setType('All');
    setTown('');
    setSearch('');
  }

  return (
    <section className="section lodging" id="accommodations">
      <div className="container">
        <div className="lodging-heading">
          <h1>Where to stay</h1>
          <Link className="underlink" to={'/map?layer=stays' + (stays.length ? '&place=' + stays[0].id : '')}>View on map <Arrow angle={-45}/></Link>
        </div>
        <div className="lodging-tools">
          <div className="switches" role="group" aria-label="Stay type">
            {['All', 'Hotel', 'Homestay', 'Hostel'].map(filter => (
              <button key={filter} aria-pressed={type === filter} onClick={() => setType(filter)}>
                {filter === 'All' ? 'All stays' : filter + 's'}
              </button>
            ))}
          </div>
          <div className="stay-filters">
            <label>
              <svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" fill="none" aria-hidden="true">
                <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>
              </svg>
              <input type="search" aria-label="Search stays" placeholder="Search stays" value={search} onChange={e => setSearch(e.target.value)} />
            </label>
            <select aria-label="Location" value={town} onChange={e => setTown(e.target.value)}>
              <option value="">All areas</option>
              {[...new Set(data.map(s => s.town))].map(place => <option key={place}>{place}</option>)}
            </select>
            <select value={sort} aria-label="Order properties" onChange={e => setSort(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="name">Name A–Z</option>
              <option value="area">By area</option>
            </select>
          </div>
        </div>
        {error && <p role="alert">{error}</p>}
        {isLoading && <p role="status">Loading stays…</p>}
        {!isLoading && !error && (
          <div className="stay-count">
            <span role="status">{stays.length ? stays.length + (stays.length === 1 ? ' stay' : ' stays') : 'No stays match these filters.'}</span>
            {(type !== 'All' || town || search) && <button onClick={reset}>Clear filters</button>}
          </div>
        )}
        <div className="lodging-grid">
          {stays.map(stay => <StayCard key={stay.id} stay={stay} />)}
        </div>
      </div>
    </section>
  );
}
