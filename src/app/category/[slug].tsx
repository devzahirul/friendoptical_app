import { useLocalSearchParams } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { FlatList, Text, View, useWindowDimensions } from 'react-native';

import { CartButton, Header } from '@/components/Header';
import { ProductCard } from '@/components/ProductCard';
import { Chip, EmptyState, Row } from '@/components/ui';
import { categoryMeta, productsByCategory } from '@/data/products';
import { colors } from '@/theme';
import { FaceShape, FrameShape, Product } from '@/types';

type SortMode = 'popular' | 'price-asc' | 'price-desc' | 'rating';

const SORT_LABEL: Record<SortMode, string> = {
  popular: 'Popular',
  'price-asc': 'Price ↑',
  'price-desc': 'Price ↓',
  rating: 'Top rated',
};
const SORT_ORDER: SortMode[] = ['popular', 'price-asc', 'price-desc', 'rating'];

const SHAPE_LABEL: Record<FrameShape, string> = {
  round: 'Round',
  square: 'Square',
  wayfarer: 'Wayfarer',
  cateye: 'Cat-Eye',
  aviator: 'Aviator',
  hexagon: 'Hexagon',
  clubmaster: 'Clubmaster',
  oval: 'Oval',
};

export default function CategoryScreen() {
  const params = useLocalSearchParams<{ slug: string; rec?: string; brand?: string }>();
  const slug = String(params.slug ?? 'all');
  const rec = params.rec ? (String(params.rec) as FaceShape) : undefined;
  const brand = params.brand ? String(params.brand) : undefined;
  const { width } = useWindowDimensions();
  const cardW = (width - 44) / 2;

  const [shape, setShape] = useState<FrameShape | 'all'>('all');
  const [sort, setSort] = useState<SortMode>('popular');

  const base = useMemo(() => {
    let list = productsByCategory(slug);
    if (rec) list = list.filter((p) => p.recommendedFor.includes(rec));
    if (brand) list = list.filter((p) => p.brand === brand);
    return list;
  }, [slug, rec, brand]);

  const shapes = useMemo(
    () => Array.from(new Set(base.filter((p) => p.category !== 'contacts').map((p) => p.shape))),
    [base]
  );

  const products = useMemo(() => {
    let list = shape === 'all' ? base : base.filter((p) => p.shape === shape);
    const sorted: Product[] = [...list];
    switch (sort) {
      case 'popular':
        sorted.sort((a, b) => b.ratingCount - a.ratingCount);
        break;
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
    }
    return sorted;
  }, [base, shape, sort]);

  const meta = categoryMeta(slug);
  const title = rec
    ? `For ${rec[0].toUpperCase()}${rec.slice(1)} faces`
    : brand
      ? brand
      : (meta?.label ?? 'All products');

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header title={title} subtitle={`${products.length} styles`} right={<CartButton />} />
      <FlatList
        data={products}
        keyExtractor={(p) => p.id}
        numColumns={2}
        columnWrapperStyle={{ gap: 12, paddingHorizontal: 16 }}
        contentContainerStyle={{ paddingVertical: 14, gap: 12, paddingBottom: 40 }}
        ListHeaderComponent={
          <Row style={{ paddingHorizontal: 16, marginBottom: 4, flexWrap: 'wrap', gap: 7 }}>
            <Chip
              small
              label={SORT_LABEL[sort]}
              icon="swap-vertical"
              active
              onPress={() => setSort(SORT_ORDER[(SORT_ORDER.indexOf(sort) + 1) % SORT_ORDER.length])}
            />
            {shapes.length > 1 ? (
              <>
                <Chip small label="All shapes" active={shape === 'all'} onPress={() => setShape('all')} />
                {shapes.map((s) => (
                  <Chip
                    key={s}
                    small
                    label={SHAPE_LABEL[s]}
                    active={shape === s}
                    onPress={() => setShape(shape === s ? 'all' : s)}
                  />
                ))}
              </>
            ) : null}
          </Row>
        }
        ListEmptyComponent={
          <EmptyState
            icon="glasses-outline"
            title="No frames here yet"
            sub="Try clearing the filters or browsing another category."
          />
        }
        renderItem={({ item }) => <ProductCard product={item} width={cardW} />}
      />
    </View>
  );
}
