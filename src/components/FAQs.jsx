import { useMemo, useState } from 'react';
import Accordion from './Accordion';
import useContentData from '../hooks/useContentData';

export default function FAQs() {
  const { data, isLoading, error } = useContentData('/data/site.json', {});
  const faqs = useMemo(() => data?.faqs ?? [], [data]);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(faqs.map((item) => item.category).filter(Boolean)));
    return ['All', ...unique];
  }, [faqs]);

  const filteredFaqs = useMemo(() => {
    if (selectedCategory === 'All') return faqs;
    return faqs.filter((item) => item.category === selectedCategory);
  }, [faqs, selectedCategory]);

  return (
    <section id="faq" className="section" style={{ backgroundColor: 'var(--bg-surface)' }}>
      <div className="container reveal">
        <h2 className="text-gradient">FAQs & Policies.</h2>
        <p className="subtitle">Essential booking, permit, altitude, and travel answers before your trip.</p>

        {categories.length > 1 ? (
          <div className="filter-pills" style={{ marginTop: '1.5rem' }} role="group" aria-label="Filter FAQs by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        ) : null}

        {isLoading ? <p className="form-feedback">Loading FAQs...</p> : null}
        {error ? <p className="form-feedback form-feedback-error">{error}</p> : null}

        <div className="accordion-wrapper" style={{ marginTop: '2rem' }}>
          {filteredFaqs.map((item, idx) => (
            <Accordion key={item.id} title={item.question} defaultOpen={idx === 0}>
              <p>{item.answer}</p>
            </Accordion>
          ))}
        </div>
      </div>
    </section>
  );
}
