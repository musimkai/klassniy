'use client';
import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function Drawer({ open, onClose, title, children, footer }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return onClose();
      if (e.key !== 'Tab' || !ref.current) return;
      const f = ref.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input, select');
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prev?.focus?.();
    };
  }, [open, onClose]);

  return (
    <>
      <div data-open={open} onClick={onClose} className="backdrop fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
      <aside
        ref={ref}
        data-open={open}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        aria-hidden={!open}
        className="drawer fixed bottom-0 right-0 top-0 z-50 flex w-full flex-col border-l border-line bg-surface outline-none sm:w-[420px]"
      >
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-line px-6">
          <h2 className="text-xl font-semibold">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-muted hover:bg-surface-2 hover:text-ink"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-4">{children}</div>
        {footer && <div className="shrink-0 border-t border-line p-6">{footer}</div>}
      </aside>
    </>
  );
}

export function EmptyState({ text, onClose }: { text: string; onClose: () => void }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 py-20 text-center">
      <p className="text-muted">{text}</p>
      <a
        href="#catalog"
        onClick={onClose}
        className="text-sm font-medium text-ink underline underline-offset-4 hover:text-accent"
      >
        В каталог
      </a>
    </div>
  );
}
