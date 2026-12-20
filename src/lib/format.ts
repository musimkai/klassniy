const nf = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 });

/** 14990 -> "14 990 ₽" (неразрывные пробелы) */
export function formatPrice(value: number): string {
  return `${nf.format(value).replace(/[\s\u202f]/g, '\u00a0')}\u00a0₽`;
}
