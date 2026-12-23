export default function Arrow({ angle = 0, size = 21 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
      style={{ transform: 'rotate(' + angle + 'deg)' }} aria-hidden="true">
      <path d="M3 12h18m-7-7 7 7-7 7" />
    </svg>
  );
}
