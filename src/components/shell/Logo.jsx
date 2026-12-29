// Same artwork as src/app/icon.svg
export default function Logo({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="shrink-0">
      <rect width="64" height="64" rx="15" fill="#ff6a1a" />
      <path d="M18.500 13v38M22 37l12-11M28 32l17 19" fill="none" stroke="#17181a" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="46" cy="18" r="8" fill="#fff" />
    </svg>
  );
}
