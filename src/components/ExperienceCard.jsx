import { Link } from 'react-router-dom';
import Arrow from './Arrow';
import ScrollReveal from './ScrollReveal';

export default function ExperienceCard({ id, image, tag, title, desc, facts }) {
  return (
    <ScrollReveal>
      <Link className="excursion" to={'/experiences/' + id}>
        <div className="excursion-image"><img loading="lazy" src={image} alt="" /></div>
        <span className="chapter-label">{tag} · {facts.find(f => f.label === 'Duration')?.value}</span>
        <h2>{title} <Arrow size={26} angle={-45}/></h2>
        <p>{desc}</p>
      </Link>
    </ScrollReveal>
  );
}
