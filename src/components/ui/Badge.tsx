export function Badge({ children, tone = 'muted' }: { children: React.ReactNode; tone?: 'muted' | 'accent' }) {
  return (
    <span
      className={`tabular inline-flex min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-bold leading-4 ${
        tone === 'accent' ? 'bg-accent text-white' : 'bg-surface-2 text-muted'
      }`}
    >
      {children}
    </span>
  );
}
