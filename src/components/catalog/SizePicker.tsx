'use client';

interface Props {
  sizes: number[];
  value?: number | null;
  onPick: (size: number) => void;
}

export function SizePicker({ sizes, value, onPick }: Props) {
  return (
    <div role="group" aria-label="Размер" className="grid grid-cols-4 gap-2">
      {sizes.map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => onPick(s)}
          aria-pressed={value === s}
          className={`tabular h-9 rounded-full border text-sm transition-colors duration-200 ${
            value === s
              ? 'border-accent bg-accent text-white'
              : 'border-line text-muted hover:border-muted hover:text-ink'
          }`}
        >
          {s}
        </button>
      ))}
    </div>
  );
}
