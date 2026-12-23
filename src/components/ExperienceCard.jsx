import Arrow from './Arrow';

export default function ExperienceCard({ image, tag, title, desc, facts = [] }) {
  const details = ['Duration', 'Difficulty', 'Altitude']
    .map(label => facts.find(fact => fact.label === label)?.value)
    .filter(Boolean);

  return (
    <article className="guide">
      <div><img loading="lazy" src={image} alt="" /></div>
      <div>
        <span className="card-tag">{tag}</span>
        <h3>{title}</h3>
        <p>{desc}</p>
        <p>{details.join(' · ')}</p>
      </div>
      <Arrow angle={-45} size={30} />
    </article>
  );
}
