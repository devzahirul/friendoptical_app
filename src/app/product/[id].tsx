import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';

import { ProductArt, variantOf } from '@/components/GlassesArt';
import { CartButton, Header } from '@/components/Header';
import { ProductCard } from '@/components/ProductCard';
import { toast } from '@/components/Toast';
import {
  Badge,
  Button,
  Card,
  Chip,
  Divider,
  EmptyState,
  IconName,
  PricePair,
  Row,
  Stars,
} from '@/components/ui';
import { REVIEWS } from '@/data/misc';
import { defaultLensFor, findProduct, lensOptionsFor, similarTo } from '@/data/products';
import { useCart, useTryOn } from '@/store';
import { colors, radius, text } from '@/theme';
import { addDays, fullDate, inr } from '@/utils/format';

const INFO_ROWS: { icon: IconName; label: string }[] = [
  { icon: 'cash-outline', label: 'Cash on Delivery available' },
  { icon: 'refresh-outline', label: '14-day no-questions returns' },
  { icon: 'shield-checkmark-outline', label: '1-year manufacturing warranty' },
];

export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const product = findProduct(String(id));
  const addItem = useCart((s) => s.addItem);
  const tryOnSelect = useTryOn((s) => s.select);

  const [colorId, setColorId] = useState(() => product?.colors[0].id ?? '');
  const [sizeLabel, setSizeLabel] = useState(
    () => product?.sizes[Math.min(1, (product?.sizes.length ?? 1) - 1)]?.label ?? ''
  );
  const [lensId, setLensId] = useState(() => (product ? defaultLensFor(product) : undefined));
  const [pincode, setPincode] = useState('');
  const [pinResult, setPinResult] = useState<string | null>(null);

  if (!product) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg }}>
        <Header title="Product" />
        <EmptyState icon="alert-circle-outline" title="Product not found" />
      </View>
    );
  }

  const variant = variantOf(product, colorId);
  const lenses = lensOptionsFor(product);
  const lens = lenses.find((l) => l.id === lensId);
  const total = product.price + (lens?.price ?? 0);
  const mrpTotal = product.mrp + (lens?.price ?? 0);
  const reviewStart = product.id.charCodeAt(1) % 3;
  const reviews = REVIEWS.slice(reviewStart, reviewStart + 2);
  const similar = similarTo(product);
  const isFrames = product.category !== 'contacts';

  const checkPin = () => {
    if (!/^\d{6}$/.test(pincode)) {
      setPinResult('invalid');
      return;
    }
    setPinResult(fullDate(addDays(new Date(), 4)));
  };

  const addToCart = () => {
    addItem({ productId: product.id, colorId: variant.id, sizeLabel, lensId });
    toast(`${product.name} added to cart`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header title={product.name} subtitle={product.brand} right={<CartButton />} />
      <ScrollView contentContainerStyle={{ paddingBottom: 20 }} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View
          style={{
            height: 205,
            backgroundColor: variant.frameColor + '14',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ProductArt product={product} colorId={variant.id} width={270} />
          <View style={{ position: 'absolute', left: 16, top: 14, flexDirection: 'row', gap: 6 }}>
            {product.isBlu ? <Badge label="BLU" tone="primary" /> : null}
            {(product.tags ?? []).map((t) => (
              <Badge key={t} label={t.toUpperCase()} tone="navy" />
            ))}
          </View>
        </View>

        <View style={{ padding: 16, gap: 14 }}>
          {/* Colours */}
          {product.colors.length > 1 ? (
            <Row style={{ gap: 9 }}>
              {product.colors.map((c) => (
                <Pressable
                  key={c.id}
                  onPress={() => setColorId(c.id)}
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 16,
                    backgroundColor: c.frameColor,
                    borderWidth: colorId === c.id ? 3 : 1,
                    borderColor: colorId === c.id ? colors.primary : colors.border,
                  }}
                />
              ))}
              <Text style={[text.small, { marginLeft: 4 }]}>{variant.name}</Text>
            </Row>
          ) : null}

          {/* Title + price */}
          <View>
            <Text style={text.small}>{product.brand}</Text>
            <Text style={[text.h2, { marginTop: 2 }]}>{product.name}</Text>
            <Row style={{ gap: 6, marginTop: 6 }}>
              <Stars rating={product.rating} size={13} />
              <Text style={text.small}>
                {product.rating} · {product.ratingCount.toLocaleString('en-IN')} ratings
              </Text>
            </Row>
            <View style={{ marginTop: 8 }}>
              <PricePair price={product.price} mrp={product.mrp} big />
              <Text style={[text.small, { fontSize: 11 }]}>frame price · lenses extra below</Text>
            </View>
          </View>

          {/* Sizes */}
          <View>
            <Text style={[text.label, { marginBottom: 8 }]}>Size</Text>
            <Row style={{ gap: 8 }}>
              {product.sizes.map((s) => (
                <Chip
                  key={s.label}
                  label={s.note ? `${s.label} · ${s.note}` : s.label}
                  small
                  active={sizeLabel === s.label}
                  onPress={() => setSizeLabel(s.label)}
                />
              ))}
            </Row>
          </View>

          {/* Lens packages */}
          {lenses.length > 0 ? (
            <View>
              <Text style={[text.label, { marginBottom: 8 }]}>Select lenses</Text>
              <View style={{ gap: 8 }}>
                {lenses.map((l) => {
                  const active = lensId === l.id;
                  return (
                    <Pressable
                      key={l.id}
                      onPress={() => setLensId(l.id)}
                      style={{
                        borderWidth: active ? 2 : 1.2,
                        borderColor: active ? colors.primary : colors.border,
                        backgroundColor: active ? colors.primarySoft : colors.surface,
                        borderRadius: radius.md,
                        padding: 12,
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 10,
                      }}
                    >
                      <Ionicons
                        name={active ? 'radio-button-on' : 'radio-button-off'}
                        size={19}
                        color={active ? colors.primaryDark : colors.muted}
                      />
                      <View style={{ flex: 1 }}>
                        <Row style={{ gap: 6 }}>
                          <Text style={{ fontSize: 13.5, fontWeight: '700', color: colors.ink }}>
                            {l.name}
                          </Text>
                          {l.blu ? <Badge label="BLU" tone="primary" /> : null}
                        </Row>
                        <Text style={[text.small, { fontSize: 11.5 }]}>{l.description}</Text>
                      </View>
                      <Text style={{ fontSize: 13, fontWeight: '800', color: colors.ink }}>
                        {l.price === 0 ? 'Free' : '+ ' + inr(l.price)}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          ) : null}

          {/* Try on */}
          {isFrames ? (
            <Button
              title="Try on your face"
              variant="soft"
              icon="glasses-outline"
              onPress={() => {
                tryOnSelect(product.id, variant.id);
                router.push('/tryon');
              }}
            />
          ) : null}

          {/* Delivery */}
          <Card>
            <Text style={[text.label, { marginBottom: 8 }]}>Delivery & services</Text>
            <PincodeChecker
              pincode={pincode}
              setPincode={setPincode}
              onCheck={checkPin}
              result={pinResult}
            />
            <Divider style={{ marginVertical: 10 }} />
            <View style={{ gap: 8 }}>
              {INFO_ROWS.map((r) => (
                <Row key={r.label} style={{ gap: 9 }}>
                  <Ionicons name={r.icon} size={16} color={colors.primaryDark} />
                  <Text style={[text.body, { fontSize: 13 }]}>{r.label}</Text>
                </Row>
              ))}
            </View>
          </Card>

          {/* Description */}
          <View>
            <Text style={[text.label, { marginBottom: 6 }]}>About this product</Text>
            <Text style={text.body}>{product.description}</Text>
          </View>

          {/* Reviews */}
          <View>
            <Text style={[text.label, { marginBottom: 8 }]}>Customer reviews</Text>
            <View style={{ gap: 8 }}>
              {reviews.map((r) => (
                <Card key={r.user}>
                  <Row style={{ justifyContent: 'space-between' }}>
                    <Stars rating={r.rating} />
                    <Text style={[text.small, { fontSize: 11 }]}>{r.date}</Text>
                  </Row>
                  <Text style={{ fontSize: 13.5, fontWeight: '700', color: colors.ink, marginTop: 6 }}>
                    {r.title}
                  </Text>
                  <Text style={[text.body, { fontSize: 12.5, marginTop: 3 }]}>{r.text}</Text>
                  <Text style={[text.small, { fontSize: 11, marginTop: 6 }]}>— {r.user}</Text>
                </Card>
              ))}
            </View>
          </View>

          {/* Similar */}
          {similar.length > 0 ? (
            <View>
              <Text style={[text.label, { marginBottom: 8 }]}>You may also like</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
                {similar.map((p) => (
                  <ProductCard key={p.id} product={p} width={150} />
                ))}
              </ScrollView>
            </View>
          ) : null}
        </View>
      </ScrollView>

      {/* Sticky bar */}
      <View
        style={{
          backgroundColor: colors.surface,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          padding: 12,
          paddingHorizontal: 16,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <View style={{ flex: 1 }}>
          <PricePair price={total} mrp={mrpTotal} />
          <Text style={[text.small, { fontSize: 10.5 }]}>
            {lens ? `incl. ${lens.name}` : 'frame only'}
          </Text>
        </View>
        <Button title="Add to cart" icon="cart-outline" onPress={addToCart} />
      </View>
    </View>
  );
}

function PincodeChecker({
  pincode,
  setPincode,
  onCheck,
  result,
}: {
  pincode: string;
  setPincode: (v: string) => void;
  onCheck: () => void;
  result: string | null;
}) {
  return (
    <View>
      <Row style={{ gap: 8 }}>
        <TextInput
          value={pincode}
          onChangeText={setPincode}
          placeholder="Enter delivery pincode"
          placeholderTextColor={colors.muted}
          keyboardType="number-pad"
          maxLength={6}
          style={{
            flex: 1,
            borderWidth: 1.2,
            borderColor: colors.border,
            borderRadius: radius.md,
            paddingHorizontal: 12,
            paddingVertical: 10,
            fontSize: 13.5,
            color: colors.ink,
            backgroundColor: colors.surface,
          }}
        />
        <Button title="Check" small variant="outline" onPress={onCheck} />
      </Row>
      {result === 'invalid' ? (
        <Text style={{ color: colors.danger, fontSize: 11.5, marginTop: 6 }}>
          Enter a valid 6-digit pincode
        </Text>
      ) : result ? (
        <Text style={{ color: colors.success, fontSize: 12, fontWeight: '700', marginTop: 6 }}>
          ✓ Deliverable — get it by {result}
        </Text>
      ) : null}
    </View>
  );
}
