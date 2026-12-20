export function Logo() {
  return (
    <span className="flex items-center gap-3">
      <svg width="58" height="24" viewBox="0 0 58 24" aria-hidden>
        <path d="M14 0h14L14 24H0z" fill="var(--accent)" />
        <path d="M30 0h14L30 24H16z" fill="var(--accent)" />
        <path d="M44 0h14L44 24H30z" fill="var(--accent)" opacity=".55" />
      </svg>
      <span className="text-lg font-semibold tracking-[0.18em] text-ink">SNEAKS</span>
    </span>
  );
}
