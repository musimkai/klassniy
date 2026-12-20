import { formatPrice } from '@/lib/format';

export function Price({ value, old, className = '' }: { value: number; old?: number; className?: string }) {
  return (
    <span className={`tabular inline-flex items-baseline gap-2 font-semibold text-ink ${className}`}>
      {formatPrice(value)}
      {old ? <s className="text-sm font-normal text-dim">{formatPrice(old)}</s> : null}
    </span>
  );
}
