// KK, set like two editor panes side by side. Same artwork as src/app/icon.svg
export default function Logo({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="shrink-0 rounded-[23%]">
      <path fill="#ff6b54" d="M0 0h32v64H0z" />
      <path fill="#ffc22e" d="M32 0h32v64H32z" />
      <path fill="#0d1b22" d="M5 13h8v14l6.500-14H28L19.500 32 28 51h-8.500L13 37v14H5zM37 13h8v14l6.500-14H60L51.500 32 60 51h-8.500L45 37v14h-8z" />
    </svg>
  );
}
