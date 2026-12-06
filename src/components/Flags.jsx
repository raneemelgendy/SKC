// Inline SVG flags (emoji flags do not render on Windows, so we draw them).

export function SaudiFlag({ className = 'h-5 w-7' }) {
  return (
    <svg viewBox="0 0 30 20" className={className} role="img" aria-label="Saudi Arabia">
      <rect width="30" height="20" fill="#006C35" />
      {/* shahada (stylised) */}
      <g fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 6.6h2.200m1.400 0h1.800m1.400 0h2.600m1.400 0h2.200" strokeWidth="1.500" />
        <path d="M8 8.400c1.500-1 3-1 4.200 0m2 0c1.200-1 2.800-1 4.200 0" strokeWidth="1" />
      </g>
      {/* sword */}
      <g fill="#fff">
        <rect x="6.500" y="13.300" width="16" height="1.100" rx=".55" />
        <rect x="21" y="12.300" width="1.200" height="3.100" rx=".5" />
        <rect x="22.100" y="13.100" width="2.200" height="1.500" rx=".7" />
      </g>
    </svg>
  );
}

export function USFlag({ className = 'h-5 w-7' }) {
  const stripe = 20 / 13;
  return (
    <svg viewBox="0 0 30 20" className={className} role="img" aria-label="United States">
      <rect width="30" height="20" fill="#fff" />
      {Array.from({ length: 7 }).map((_, i) => (
        <rect key={i} y={i * 2 * stripe} width="30" height={stripe} fill="#B22234" />
      ))}
      <rect width="12.500" height={7 * stripe} fill="#3C3B6E" />
      <g fill="#fff">
        {Array.from({ length: 4 }).map((_, r) =>
          Array.from({ length: 5 }).map((__, c) => (
            <circle key={`${r}-${c}`} cx={1.400 + c * 2.400 + (r % 2) * 1.200} cy={1.300 + r * 2.100} r=".5" />
          ))
        )}
      </g>
    </svg>
  );
}
