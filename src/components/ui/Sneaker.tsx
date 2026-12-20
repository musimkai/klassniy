import type { Palette } from '@/types/product';

interface Props {
  palette: Palette;
  high?: boolean;
  className?: string;
  title?: string;
}

/** Векторная иллюстрация кроссовка. Цвета берутся из палитры товара. */
export function Sneaker({ palette, high, className, title }: Props) {
  const { upper, accent, sole, toe } = palette;
  const upperPath = high
    ? 'M36 168 L32 40 Q34 28 50 27 L118 25 Q146 27 152 48 L170 70 L176 62 Q190 56 204 64 L300 120 Q350 134 382 146 Q398 154 394 168 Z'
    : 'M36 168 L34 104 Q36 90 52 88 L96 84 Q118 86 130 98 Q148 112 168 104 L176 74 Q188 64 202 70 L300 120 Q350 134 382 146 Q398 154 394 168 Z';
  const heelTop = high ? 27 : 88;
  const laces = [0, 1, 2, 3, 4].map((i) => {
    const x = 204 + i * 20;
    const y = 70 + i * 10.4;
    return { x, y };
  });
  return (
    <svg
      viewBox="0 0 420 240"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id="sn-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".18" />
          <stop offset=".6" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".2" />
        </linearGradient>
      </defs>
      <ellipse cx="214" cy="222" rx="176" ry="8" fill="#000" opacity=".35" />
      {/* подошва */}
      <path d="M26 164 L398 164 Q404 188 380 204 Q368 212 346 212 L72 212 Q34 212 26 186 Z" fill={sole} />
      <path d="M32 190 Q200 196 396 188" stroke="#000" strokeOpacity=".14" strokeWidth="3" fill="none" />
      {/* верх */}
      <path d={upperPath} fill={upper} />
      {/* носок */}
      <path d="M314 124 Q352 136 384 148 Q398 156 394 168 L304 168 Q322 148 314 124 Z" fill={toe} />
      {/* задник */}
      <path d={`M36 168 L${high ? 32 : 34} ${high ? 40 : 104} Q36 ${heelTop} 52 ${heelTop} L76 ${heelTop} L80 168 Z`} fill={accent} opacity=".92" />
      {/* боковая линия */}
      <path d="M96 156 Q150 156 206 116 Q232 100 262 114" stroke={accent} strokeWidth="11" strokeLinecap="round" fill="none" />
      {/* язычок */}
      <path d={high ? 'M170 70 L176 62 Q190 56 204 64 L196 80 Z' : 'M168 104 L176 74 Q188 64 202 70 L192 92 Z'} fill={accent} opacity=".8" />
      {/* шнуровка */}
      {laces.map(({ x, y }) => (
        <path key={x} d={`M${x} ${y} l12 12`} stroke="#fff" strokeOpacity=".85" strokeWidth="5" strokeLinecap="round" />
      ))}
      <path d={upperPath} fill="url(#sn-shade)" />
    </svg>
  );
}
