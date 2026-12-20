import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface IdListState {
  ids: string[];
  toggle: (id: string) => void;
  remove: (id: string) => void;
  has: (id: string) => boolean;
}

export function createIdListStore(storageKey: string) {
  return create<IdListState>()(
    persist(
      (set, get) => ({
        ids: [],
        toggle: (id) =>
          set((s) => ({ ids: s.ids.includes(id) ? s.ids.filter((x) => x !== id) : [...s.ids, id] })),
        remove: (id) => set((s) => ({ ids: s.ids.filter((x) => x !== id) })),
        has: (id) => get().ids.includes(id),
      }),
      { name: storageKey },
    ),
  );
}
