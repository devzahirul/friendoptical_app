import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, View, useWindowDimensions } from 'react-native';

import { Header } from '@/components/Header';
import { ProductCard } from '@/components/ProductCard';
import { EmptyState } from '@/components/ui';
import { PRODUCTS } from '@/data/products';
import { useUser } from '@/store';
import { colors } from '@/theme';

export default function WishlistScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const wishlist = useUser((s) => s.wishlist);
  const items = PRODUCTS.filter((p) => wishlist.includes(p.id));
  const cardW = (width - 44) / 2;

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header title="Wishlist" subtitle={`${items.length} item${items.length === 1 ? '' : 's'}`} />
      {items.length === 0 ? (
        <EmptyState
          icon="heart-outline"
          title="Nothing saved yet"
          sub="Tap the heart on any frame to keep it here."
          ctaTitle="Browse frames"
          onCta={() => router.push('/shop')}
        />
      ) : (
        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 30 }}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
            {items.map((p) => (
              <ProductCard key={p.id} product={p} width={cardW} />
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
}
