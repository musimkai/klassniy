/** Декоративные дуги: большая серая и тонкая оранжевая со свечением */
export function HeroArc() {
  return (
    <svg
      viewBox="0 0 700 560"
      preserveAspectRatio="xMaxYMid slice"
      className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-full max-w-[860px] md:block"
      aria-hidden
    >
      <defs>
        <linearGradient id="arcGrey" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#1a1a1d" stopOpacity="0" />
          <stop offset="1" stopColor="#2a2a2e" stopOpacity=".9" />
        </linearGradient>
        <linearGradient id="arcOrange" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#ff6a13" stopOpacity="0" />
          <stop offset="1" stopColor="#ff6a13" />
        </linearGradient>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      <path d="M120 560 C160 200 420 20 700 0 L700 560 Z" fill="url(#arcGrey)" />
      <path d="M400 300 C470 160 580 80 700 50" stroke="#ff6a13" strokeOpacity=".5" strokeWidth="5" fill="none" filter="url(#glow)" />
      <path d="M400 300 C470 160 580 80 700 50" stroke="url(#arcOrange)" strokeWidth="2" fill="none" />
    </svg>
  );
}
