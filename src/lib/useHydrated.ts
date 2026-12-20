'use client';
import { useEffect, useState } from 'react';

/** true только после монтирования на клиенте — чтобы счётчики из localStorage не ломали гидрацию */
export function useHydrated() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready;
}
