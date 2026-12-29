import { useId } from "react";

// A K with the sun over its shoulder. Same artwork as src/app/icon.svg
export default function Logo({ size = 28 }) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="shrink-0">
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3a2168" />
        <stop offset=".55" stopColor="#c94f82" />
        <stop offset="1" stopColor="#f0805f" />
      </linearGradient>
      <rect width="64" height="64" rx="15" fill={`url(#${id})`} />
      <path d="M18.500 13v38M22 37l12-11M28 32l17 19" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="46" cy="18" r="8" fill="#ffd98f" />
    </svg>
  );
}
