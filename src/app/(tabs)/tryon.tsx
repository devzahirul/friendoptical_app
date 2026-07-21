import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { FlatList, Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EYE_LINE_RATIO, FACE_ASPECT, FaceArt, SKIN_TONES } from '@/components/FaceArt';
import { GlassesArt, ProductArt, lensFillFor, variantOf } from '@/components/GlassesArt';
import { CartButton } from '@/components/Header';
import { toast } from '@/components/Toast';
import { Badge, Button, Chip, Row } from '@/components/ui';
import { FACE_SHAPES } from '@/data/misc';
import { defaultLensFor, findProduct, tryOnProducts } from '@/data/products';
import { useCart, useTryOn } from '@/store';
import { colors, radius, shadow, text } from '@/theme';
import { FaceShape } from '@/types';
import { inr } from '@/utils/format';

const GLASSES_RATIO = 84 / 220;

export default function TryOnScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const sel = useTryOn();
  const addItem = useCart((s) => s.addItem);

  const products = tryOnProducts();
  const [productId, setProductId] = useState(sel.productId ?? products[0].id);
  const [colorId, setColorId] = useState<string | undefined>(sel.colorId);
  const [faceShape, setFaceShape] = useState<FaceShape>('oval');
  const [skin, setSkin] = useState(0);
  const [scale, setScale] = useState(0.8);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    if (sel.productId) {
      setProductId(sel.productId);
      setColorId(sel.colorId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sel.nonce]);

  const product = findProduct(productId) ?? products[0];
  const variant = variantOf(product, colorId);
  const fill = lensFillFor(product, variant);

  const faceW = Math.min(width - 72, 300);
  const faceH = faceW * FACE_ASPECT;
  const glassesW = faceW * scale;
  const glassesH = glassesW * GLASSES_RATIO;
  const top = faceH * EYE_LINE_RATIO - glassesH * 0.5 + offsetY;
  const left = (faceW - glassesW) / 2;

  const addToCart = () => {
    addItem({
      productId: product.id,
      colorId: variant.id,
      sizeLabel: product.sizes[Math.min(1, product.sizes.length - 1)].label,
      lensId: defaultLensFor(product),
    });
    toast(`${product.name} added to cart`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View
        style={{
          paddingTop: insets.top + 6,
          paddingHorizontal: 16,
          paddingBottom: 10,
          backgroundColor: colors.surface,
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Text style={text.h1}>Try-On Studio</Text>
        <CartButton />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 16 }} showsVerticalScrollIndicator={false}>
        <Row style={{ gap: 8, marginBottom: 12 }}>
          <Badge label="STUDIO PREVIEW" tone="navy" />
          <Text style={[text.small, { flex: 1 }]}>Live camera AR ships in v2 — style-check frames here.</Text>
        </Row>

        {/* Model stage */}
        <View
          style={{
            backgroundColor: colors.surface,
            borderRadius: radius.xl,
            borderWidth: 1,
            borderColor: colors.border,
            alignItems: 'center',
            paddingVertical: 18,
            overflow: 'hidden',
            ...shadow,
          }}
        >
          <View style={{ width: faceW, height: faceH }}>
            <FaceArt faceShape={faceShape} skinTone={SKIN_TONES[skin]} width={faceW} />
            <View style={{ position: 'absolute', top, left }}>
              <GlassesArt
                shape={product.shape}
                frameColor={variant.frameColor}
                lensColor={fill.color}
                lensOpacity={fill.opacity}
                width={glassesW}
              />
            </View>
          </View>
        </View>

        {/* Model face controls */}
        <Text style={[text.label, { marginTop: 16, marginBottom: 8 }]}>Model face</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 7 }}>
          {FACE_SHAPES.map((f) => (
            <Chip
              key={f.shape}
              label={f.title}
              small
              active={faceShape === f.shape}
              onPress={() => setFaceShape(f.shape)}
            />
          ))}
          <View style={{ width: 6 }} />
          {SKIN_TONES.map((tone, i) => (
            <Pressable
              key={tone}
              onPress={() => setSkin(i)}
              style={{
                width: 30,
                height: 30,
                borderRadius: 15,
                backgroundColor: tone,
                borderWidth: skin === i ? 2.5 : 1,
                borderColor: skin === i ? colors.primary : colors.border,
              }}
            />
          ))}
        </ScrollView>

        {/* Fit controls */}
        <Text style={[text.label, { marginTop: 16, marginBottom: 8 }]}>Fit adjustment</Text>
        <Row style={{ gap: 10, flexWrap: 'wrap' }}>
          <Row
            style={{
              backgroundColor: colors.surface,
              borderRadius: radius.full,
              borderWidth: 1.2,
              borderColor: colors.border,
              paddingHorizontal: 6,
              gap: 2,
            }}
          >
            <Pressable
              hitSlop={6}
              style={{ padding: 8 }}
              onPress={() => setScale((s) => Math.max(0.6, +(s - 0.05).toFixed(2)))}
            >
              <Ionicons name="remove" size={16} color={colors.primaryDark} />
            </Pressable>
            <Text style={{ fontSize: 12, fontWeight: '800', color: colors.ink, minWidth: 62, textAlign: 'center' }}>
              Size {Math.round(scale * 100)}%
            </Text>
            <Pressable
              hitSlop={6}
              style={{ padding: 8 }}
              onPress={() => setScale((s) => Math.min(1.0, +(s + 0.05).toFixed(2)))}
            >
              <Ionicons name="add" size={16} color={colors.primaryDark} />
            </Pressable>
          </Row>
          <Row
            style={{
              backgroundColor: colors.surface,
              borderRadius: radius.full,
              borderWidth: 1.2,
              borderColor: colors.border,
              paddingHorizontal: 6,
              gap: 2,
            }}
          >
            <Pressable hitSlop={6} style={{ padding: 8 }} onPress={() => setOffsetY((y) => Math.max(-24, y - 4))}>
              <Ionicons name="chevron-up" size={16} color={colors.primaryDark} />
            </Pressable>
            <Text style={{ fontSize: 12, fontWeight: '800', color: colors.ink, minWidth: 52, textAlign: 'center' }}>
              Height
            </Text>
            <Pressable hitSlop={6} style={{ padding: 8 }} onPress={() => setOffsetY((y) => Math.min(24, y + 4))}>
              <Ionicons name="chevron-down" size={16} color={colors.primaryDark} />
            </Pressable>
          </Row>
          {product.colors.length > 1 ? (
            <Row style={{ gap: 7 }}>
              {product.colors.map((c) => (
                <Pressable
                  key={c.id}
                  onPress={() => setColorId(c.id)}
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 15,
                    backgroundColor: c.frameColor,
                    borderWidth: variant.id === c.id ? 2.5 : 1,
                    borderColor: variant.id === c.id ? colors.primary : colors.border,
                  }}
                />
              ))}
            </Row>
          ) : null}
        </Row>

        {/* Frame carousel */}
        <Text style={[text.label, { marginTop: 18, marginBottom: 8 }]}>
          Frames · {products.length}
        </Text>
        <FlatList
          horizontal
          data={products}
          keyExtractor={(p) => p.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 10, paddingBottom: 4 }}
          renderItem={({ item }) => {
            const active = item.id === product.id;
            return (
              <Pressable
                onPress={() => {
                  setProductId(item.id);
                  setColorId(undefined);
                }}
                style={{
                  width: 104,
                  borderRadius: radius.md,
                  borderWidth: active ? 2 : 1.2,
                  borderColor: active ? colors.primary : colors.border,
                  backgroundColor: active ? colors.primarySoft : colors.surface,
                  alignItems: 'center',
                  paddingVertical: 10,
                }}
              >
                <ProductArt product={item} width={84} />
                <Text style={{ fontSize: 10.5, fontWeight: '700', color: colors.ink, marginTop: 6 }} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={{ fontSize: 10, color: colors.muted }}>{inr(item.price)}</Text>
              </Pressable>
            );
          }}
        />
      </ScrollView>

      {/* Sticky action bar */}
      <View
        style={{
          backgroundColor: colors.surface,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          paddingHorizontal: 16,
          paddingTop: 10,
          paddingBottom: 10,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 13.5, fontWeight: '800', color: colors.ink }} numberOfLines={1}>
            {product.name} · {variant.name}
          </Text>
          <Text style={{ fontSize: 12.5, color: colors.body, marginTop: 1 }}>
            {inr(product.price)} <Text style={{ color: colors.muted }}>+ lenses</Text>
          </Text>
        </View>
        <Button title="Add to cart" icon="cart-outline" small onPress={addToCart} />
      </View>
    </View>
  );
}
