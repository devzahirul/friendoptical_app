import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ContactsArt, GlassesArt } from '@/components/GlassesArt';
import { CartButton } from '@/components/Header';
import { ProductCard } from '@/components/ProductCard';
import { Card, Chip, EmptyState, Row, SectionHeader } from '@/components/ui';
import { BRANDS, CATEGORIES, PRODUCTS, searchProducts } from '@/data/products';
import { colors, radius, text } from '@/theme';

export default function ShopScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [q, setQ] = useState('');
  const cardW = (width - 44) / 2;
  const results = searchProducts(q);
  const searching = q.trim().length > 0;

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View
        style={{
          paddingTop: insets.top + 6,
          paddingHorizontal: 16,
          paddingBottom: 12,
          backgroundColor: colors.surface,
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
        }}
      >
        <Row style={{ justifyContent: 'space-between' }}>
          <Text style={text.h1}>Shop</Text>
          <CartButton />
        </Row>
        <Row
          style={{
            marginTop: 10,
            backgroundColor: colors.bg,
            borderRadius: radius.full,
            borderWidth: 1,
            borderColor: colors.border,
            paddingHorizontal: 14,
            gap: 8,
          }}
        >
          <Ionicons name="search" size={17} color={colors.muted} />
          <TextInput
            value={q}
            onChangeText={setQ}
            placeholder="Search products, brands, categories…"
            placeholderTextColor={colors.muted}
            autoCorrect={false}
            style={{ flex: 1, paddingVertical: 10, fontSize: 13.5, color: colors.ink }}
          />
          {searching ? (
            <Ionicons name="close-circle" size={17} color={colors.muted} onPress={() => setQ('')} />
          ) : null}
        </Row>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        {searching ? (
          results.length === 0 ? (
            <EmptyState
              icon="search"
              title="No matches found"
              sub={`Nothing matched “${q.trim()}”. Try a brand, category or product name.`}
            />
          ) : (
            <>
              <Text style={[text.small, { marginBottom: 12 }]}>
                {results.length} result{results.length === 1 ? '' : 's'} for “{q.trim()}”
              </Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
                {results.map((p) => (
                  <ProductCard key={p.id} product={p} width={cardW} />
                ))}
              </View>
            </>
          )
        ) : (
          <>
            <SectionHeader title="Categories" />
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
              {CATEGORIES.map((c) => {
                const count = PRODUCTS.filter((p) => p.category === c.slug).length;
                return (
                  <Card
                    key={c.slug}
                    style={{ width: cardW }}
                    onPress={() => router.push(`/category/${c.slug}`)}
                  >
                    <View
                      style={{
                        height: 62,
                        borderRadius: radius.md,
                        backgroundColor: c.tint,
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: 10,
                      }}
                    >
                      {c.artShape === 'contacts' ? (
                        <ContactsArt width={40} />
                      ) : (
                        <GlassesArt shape={c.artShape} frameColor={colors.navy} width={64} />
                      )}
                    </View>
                    <Text style={{ fontSize: 14, fontWeight: '700', color: colors.ink }}>{c.label}</Text>
                    <Text style={[text.small, { fontSize: 11 }]}>
                      {c.blurb} · {count} styles
                    </Text>
                  </Card>
                );
              })}
            </View>

            <SectionHeader title="Brands" style={{ marginTop: 26 }} />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
              {BRANDS.map((b) => (
                <Chip key={b} label={b} onPress={() => router.push(`/category/all?brand=${encodeURIComponent(b)}`)} />
              ))}
            </ScrollView>

            <SectionHeader
              title="All products"
              actionLabel={`${PRODUCTS.length} styles`}
              style={{ marginTop: 26 }}
            />
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
              {PRODUCTS.map((p) => (
                <ProductCard key={p.id} product={p} width={cardW} />
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}
