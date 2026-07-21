import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { ProductArt } from '@/components/GlassesArt';
import { Badge, Card, PricePair, Stars } from '@/components/ui';
import { useUser } from '@/store';
import { colors, radius, text } from '@/theme';
import { Product } from '@/types';

export function ProductCard({ product, width }: { product: Product; width: number }) {
  const router = useRouter();
  const wishlist = useUser((s) => s.wishlist);
  const toggleWishlist = useUser((s) => s.toggleWishlist);
  const wished = wishlist.includes(product.id);
  const tint = product.colors[0].frameColor + '14';

  return (
    <Card
      pad={0}
      style={{ width, overflow: 'hidden' }}
      onPress={() => router.push(`/product/${product.id}`)}
    >
      <View
        style={{
          height: 108,
          backgroundColor: tint,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ProductArt product={product} width={width * 0.78} />
        <Pressable
          onPress={() => toggleWishlist(product.id)}
          hitSlop={8}
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            backgroundColor: colors.surface,
            borderRadius: radius.full,
            padding: 6,
          }}
        >
          <Ionicons
            name={wished ? 'heart' : 'heart-outline'}
            size={15}
            color={wished ? colors.danger : colors.body}
          />
        </Pressable>
        <View style={{ position: 'absolute', left: 8, bottom: 8, flexDirection: 'row', gap: 5 }}>
          {product.category !== 'contacts' ? <Badge label="TRY ON" tone="navy" /> : null}
          {product.isBlu ? <Badge label="BLU" tone="primary" /> : null}
        </View>
      </View>
      <View style={{ padding: 11 }}>
        <Text style={[text.small, { fontSize: 11 }]} numberOfLines={1}>
          {product.brand}
        </Text>
        <Text
          style={{ fontSize: 13.5, fontWeight: '700', color: colors.ink, marginTop: 1 }}
          numberOfLines={1}
        >
          {product.name}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginVertical: 4 }}>
          <Stars rating={product.rating} size={11} />
          <Text style={{ fontSize: 10.5, color: colors.muted }}>({product.ratingCount})</Text>
        </View>
        <PricePair price={product.price} mrp={product.mrp} />
      </View>
    </Card>
  );
}
