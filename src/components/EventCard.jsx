export default function EventCard({ image, alt, date, location, title, desc, first }) {
  return (
    <article className="festival">
      <figure><img src={image} alt={alt} loading={first ? 'eager' : 'lazy'} /><figcaption>{alt}</figcaption></figure>
      <div>
        <span className="chapter-label">{date} · {location}</span>
        <h2>{title}</h2>
        <p>{desc}</p>
      </div>
    </article>
  );
}
