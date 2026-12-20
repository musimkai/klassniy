'use client';
import { Drawer, EmptyState } from './Drawer';
import { SavedList } from './SavedList';
import { useFavorites } from '@/store/favorites';
import { useUI } from '@/store/ui';
import { useHydrated } from '@/lib/useHydrated';

export function FavoritesDrawer() {
  const hydrated = useHydrated();
  const { drawer, closeDrawer } = useUI();
  const { ids, remove } = useFavorites();
  const list = hydrated ? ids : [];
  return (
    <Drawer open={drawer === 'favorites'} onClose={closeDrawer} title="Избранное">
      {list.length === 0 ? (
        <EmptyState text="В избранном пока ничего нет" onClose={closeDrawer} />
      ) : (
        <SavedList ids={list} onRemove={remove} />
      )}
    </Drawer>
  );
}
