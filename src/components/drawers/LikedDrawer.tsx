'use client';
import { Drawer, EmptyState } from './Drawer';
import { SavedList } from './SavedList';
import { useLiked } from '@/store/liked';
import { useFavorites } from '@/store/favorites';
import { useUI } from '@/store/ui';
import { useHydrated } from '@/lib/useHydrated';

export function LikedDrawer() {
  const hydrated = useHydrated();
  const { drawer, closeDrawer } = useUI();
  const { ids, remove } = useLiked();
  const favs = useFavorites();
  const list = hydrated ? ids : [];
  return (
    <Drawer open={drawer === 'liked'} onClose={closeDrawer} title="Понравившееся">
      {list.length === 0 ? (
        <EmptyState text="Вы пока ничего не отметили" onClose={closeDrawer} />
      ) : (
        <SavedList
          ids={list}
          onRemove={remove}
          extra={(id) => (
            <button
              type="button"
              disabled={favs.ids.includes(id)}
              onClick={() => favs.toggle(id)}
              className="mt-2 w-full text-center text-xs text-muted underline-offset-4 hover:text-ink hover:underline disabled:no-underline disabled:opacity-60"
            >
              {favs.ids.includes(id) ? 'Уже в избранном' : 'Перенести в избранное'}
            </button>
          )}
        />
      )}
    </Drawer>
  );
}
