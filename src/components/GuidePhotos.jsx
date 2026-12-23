import { useRef, useState } from 'react';
import Arrow from './Arrow';

export default function GuidePhotos({ experience }) {
  const dialog = useRef(null);
  const start = useRef(null);
  const [index, setIndex] = useState(0);
  const photos = [
    [experience.heroImage, experience.heroAlt],
    ...experience.sections.filter(s => s.image).map(s => [s.image, s.photoAlt]),
  ];
  const step = delta => setIndex(i => (i + delta + photos.length) % photos.length);

  return (
    <>
      <button className="see-photos" onClick={() => { setIndex(0); dialog.current.showModal(); }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" width="19" height="19" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/>
          <path d="m3 18 4-4 4 4 6-7 4 5"/>
        </svg>
        View {photos.length} photos
      </button>
      <dialog ref={dialog} aria-label={experience.title + ' photographs'} className="guide-viewer"
        data-lenis-prevent="" onKeyDown={e => {
          if (e.key === 'ArrowLeft') step(-1);
          if (e.key === 'ArrowRight') step(1);
        }}>
        <button className="viewer-close" aria-label="Close photos" onClick={() => dialog.current.close()}>×</button>
        <div className="viewer-frame"
          onTouchStart={e => { start.current = e.touches.length === 1 ? e.touches[0] : null; }}
          onTouchEnd={e => {
            if (!start.current) return;
            const dx = e.changedTouches[0].clientX - start.current.clientX;
            const dy = e.changedTouches[0].clientY - start.current.clientY;
            if (Math.abs(dx) > Math.max(48, 2 * Math.abs(dy))) step(dx < 0 ? 1 : -1);
            start.current = null;
          }}>
          <img key={photos[index][0]} src={photos[index][0]} alt={photos[index][1]}/>
        </div>
        <div className="viewer-controls">
          <button aria-label="Previous photo" onClick={() => step(-1)}><Arrow angle={180}/></button>
          <p aria-live="polite"><span>{index + 1} / {photos.length}</span>{photos[index][1]}</p>
          <button aria-label="Next photo" onClick={() => step(1)}><Arrow/></button>
        </div>
      </dialog>
    </>
  );
}
