/** Ben's head: ear tufts, face disc, spectacles and a yellow beak. Also used as the favicon. */
export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect x="1.5" y="1.5" width="37" height="37" rx="11" fill="#14213d" />
      <path d="M10 15 8 6.5l6.5 5.5Z M30 15l2-8.5-6.5 5.5Z" fill="#d9c2a0" />
      <ellipse cx="20" cy="22" rx="12" ry="10.5" fill="#d9c2a0" />
      <circle cx="15.2" cy="21" r="5" fill="#fffaf0" />
      <circle cx="24.8" cy="21" r="5" fill="#fffaf0" />
      <circle cx="15.6" cy="21" r="1.9" fill="#14213d" />
      <circle cx="24.4" cy="21" r="1.9" fill="#14213d" />
      <path d="M18.4 26.2h3.2l-1.6 2.8z" fill="#f2c94c" />
    </svg>
  );
}
