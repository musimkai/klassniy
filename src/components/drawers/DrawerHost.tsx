'use client';
import { CartDrawer } from './CartDrawer';
import { FavoritesDrawer } from './FavoritesDrawer';
import { LikedDrawer } from './LikedDrawer';
import { QuickView } from '@/components/catalog/QuickView';

export function DrawerHost() {
  return (
    <>
      <CartDrawer />
      <FavoritesDrawer />
      <LikedDrawer />
      <QuickView />
    </>
  );
}
