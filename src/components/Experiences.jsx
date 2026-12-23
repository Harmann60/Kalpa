import PageHeading from './PageHeading';
import { Link } from 'react-router-dom';
import ExperienceCard from './ExperienceCard';
import useContentData from '../hooks/useContentData';

export default function Experiences() {
    const { data: experiencesData, isLoading, error } = useContentData('/data/experiences.json', []);

    return (
        <section id="destinations" className="section">
            <div className="container reveal">
                <PageHeading image="guide/roghi">Walks & viewpoints</PageHeading>
                <p className="subtitle">Choose a trail, a temple or a village walk.</p>

                {isLoading ? <p className="form-feedback">Loading experiences...</p> : null}
                {error ? <p className="form-feedback form-feedback-error">{error}</p> : null}

                <div className="guides">
                    {experiencesData.map(dest => (
                        <Link key={dest.id} to={'/experiences/' + dest.id}>
                            <ExperienceCard {...dest} />
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
