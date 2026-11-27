import { useId, useState } from 'react';

export default function Accordion({ title, children, defaultOpen = false }) {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    const panelId = useId();

    return (
        <div className={`accordion-item ${isOpen ? 'open' : ''}`}>
            <button
                type="button"
                className="accordion-header"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-expanded={isOpen}
                aria-controls={panelId}
            >
                <span>{title}</span>
                <span className="accordion-icon" aria-hidden="true">+</span>
            </button>
            <div
                id={panelId}
                className="accordion-content"
            >
                <div className="accordion-content-inner">
                    <div className="accordion-inner">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
