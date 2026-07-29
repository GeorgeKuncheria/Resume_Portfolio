export function NodeMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <line x1="8" y1="10" x2="24" y2="8" stroke="currentColor" strokeWidth="1.4" />
      <line x1="8" y1="10" x2="14" y2="24" stroke="currentColor" strokeWidth="1.4" />
      <line x1="14" y1="24" x2="24" y2="8" stroke="currentColor" strokeWidth="1.4" opacity="0.4" />
      <circle cx="8" cy="10" r="3" fill="currentColor" />
      <circle cx="24" cy="8" r="2.25" fill="currentColor" />
      <circle cx="14" cy="24" r="2.25" fill="currentColor" />
    </svg>
  );
}
