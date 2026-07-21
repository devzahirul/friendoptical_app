import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';

import { ProductArt } from '@/components/GlassesArt';
import { Header } from '@/components/Header';
import { PriceSummary } from '@/components/PriceSummary';
import { toast } from '@/components/Toast';
import { Button, Card, Chip, EmptyState, Row, Stepper } from '@/components/ui';
import { COUPONS } from '@/data/misc';
import { useCart, useUser } from '@/store';
import { colors, radius, text } from '@/theme';
import { inr } from '@/utils/format';
import { buildLines, computeTotals, frameUnitCount } from '@/utils/pricing';

export default function CartScreen() {
  const router = useRouter();
  const items = useCart((s) => s.items);
  const coupon = useCart((s) => s.coupon);
  const setQty = useCart((s) => s.setQty);
  const removeItem = useCart((s) => s.removeItem);
  const applyCoupon = useCart((s) => s.applyCoupon);
  const clearCoupon = useCart((s) => s.clearCoupon);
  const isGold = useUser((s) => s.isGold);

  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState('');

  const lines = buildLines(items);
  const totals = computeTotals(lines, { coupon, isGold });
  const frames = frameUnitCount(lines);
  const cheapestFrame = Math.min(
    ...lines.filter((l) => l.product.category !== 'contacts').map((l) => l.unitPrice),
    Number.MAX_SAFE_INTEGER
  );

  const tryApply = (raw: string) => {
    const c = COUPONS.find((x) => x.code === raw.trim().toUpperCase());
    if (!c) {
      setCodeError('Invalid coupon code');
      return;
    }
    if (totals.subtotal - totals.goldBogo < (c.minOrder ?? 0)) {
      setCodeError(`Add items worth ${inr(c.minOrder ?? 0)}+ to use ${c.code}`);
      return;
    }
    setCodeError('');
    applyCoupon(c);
    toast(`${c.code} applied`);
  };

  if (items.length === 0) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg }}>
        <Header title="Cart" />
        <EmptyState
          icon="cart-outline"
          title="Your cart is empty"
          sub="Frames you add will show up here — try the studio to find your look."
          ctaTitle="Browse frames"
          onCta={() => router.push('/shop')}
        />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header title="Cart" subtitle={`${items.length} item${items.length === 1 ? '' : 's'}`} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        {/* Gold strips */}
        {isGold && totals.goldBogo > 0 ? (
          <View style={{ backgroundColor: colors.successSoft, borderRadius: radius.md, padding: 12 }}>
            <Text style={{ color: colors.success, fontWeight: '800', fontSize: 12.5 }}>
              🥇 Gold BOGO applied — your cheapest frame ({inr(totals.goldBogo)}) is FREE
            </Text>
          </View>
        ) : isGold && frames === 1 ? (
          <View style={{ backgroundColor: colors.goldSoft, borderRadius: radius.md, padding: 12 }}>
            <Text style={{ color: colors.goldDark, fontWeight: '700', fontSize: 12.5 }}>
              Add one more frame — Gold makes the cheaper one free
            </Text>
          </View>
        ) : !isGold && frames >= 2 ? (
          <Pressable
            onPress={() => router.push('/gold')}
            style={{ backgroundColor: colors.goldSoft, borderRadius: radius.md, padding: 12 }}
          >
            <Text style={{ color: colors.goldDark, fontWeight: '800', fontSize: 12.5 }}>
              Join Gold (₹600/yr) → your cheapest frame ({inr(cheapestFrame)}) becomes FREE. Tap to join.
            </Text>
          </Pressable>
        ) : null}

        {/* Items */}
        {lines.map((l) => (
          <Card key={l.item.key} pad={12}>
            <Row style={{ gap: 12, alignItems: 'flex-start' }}>
              <View
                style={{
                  width: 88,
                  height: 64,
                  borderRadius: radius.md,
                  backgroundColor: l.product.colors[0].frameColor + '12',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ProductArt product={l.product} colorId={l.item.colorId} width={76} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 13.5, fontWeight: '700', color: colors.ink }} numberOfLines={1}>
                  {l.product.name}
                </Text>
                <Text style={[text.small, { fontSize: 11 }]}>{l.product.brand}</Text>
                <Text style={[text.small, { fontSize: 11, marginTop: 2 }]} numberOfLines={2}>
                  {[
                    l.product.colors.find((c) => c.id === l.item.colorId)?.name,
                    'Size ' + l.item.sizeLabel,
                    l.lens?.name,
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </Text>
              </View>
              <Pressable hitSlop={8} onPress={() => removeItem(l.item.key)}>
                <Ionicons name="trash-outline" size={17} color={colors.muted} />
              </Pressable>
            </Row>
            <Row style={{ justifyContent: 'space-between', marginTop: 10 }}>
              <Stepper value={l.item.qty} onChange={(v) => setQty(l.item.key, v)} />
              <Text style={{ fontSize: 15, fontWeight: '800', color: colors.ink }}>
                {inr(l.lineTotal)}
              </Text>
            </Row>
          </Card>
        ))}

        {/* Coupon */}
        <Card>
          <Text style={[text.label, { marginBottom: 8 }]}>Coupons</Text>
          {coupon ? (
            <Row
              style={{
                backgroundColor: colors.successSoft,
                borderRadius: radius.md,
                padding: 11,
                justifyContent: 'space-between',
              }}
            >
              <View style={{ flex: 1 }}>
                <Text style={{ color: colors.success, fontWeight: '800', fontSize: 13 }}>
                  {coupon.code}
                </Text>
                <Text style={{ color: colors.success, fontSize: 11 }}>{coupon.label}</Text>
              </View>
              <Pressable hitSlop={8} onPress={() => clearCoupon()}>
                <Ionicons name="close-circle" size={19} color={colors.success} />
              </Pressable>
            </Row>
          ) : (
            <>
              <Row style={{ gap: 8 }}>
                <TextInput
                  value={code}
                  onChangeText={(v) => {
                    setCode(v);
                    setCodeError('');
                  }}
                  placeholder="Enter coupon code"
                  placeholderTextColor={colors.muted}
                  autoCapitalize="characters"
                  autoCorrect={false}
                  style={{
                    flex: 1,
                    borderWidth: 1.2,
                    borderColor: codeError ? colors.danger : colors.border,
                    borderRadius: radius.md,
                    paddingHorizontal: 12,
                    paddingVertical: 10,
                    fontSize: 13.5,
                    color: colors.ink,
                  }}
                />
                <Button title="Apply" small variant="outline" onPress={() => tryApply(code)} />
              </Row>
              {codeError ? (
                <Text style={{ color: colors.danger, fontSize: 11.5, marginTop: 6 }}>{codeError}</Text>
              ) : null}
              <Row style={{ gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
                {COUPONS.map((c) => (
                  <Chip key={c.code} label={c.code} small onPress={() => tryApply(c.code)} />
                ))}
              </Row>
            </>
          )}
        </Card>

        <PriceSummary totals={totals} />
      </ScrollView>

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
          <Text style={{ fontSize: 17, fontWeight: '800', color: colors.ink }}>{inr(totals.total)}</Text>
          {totals.youSave > 0 ? (
            <Text style={{ fontSize: 11, color: colors.success, fontWeight: '700' }}>
              saving {inr(totals.youSave)}
            </Text>
          ) : null}
        </View>
        <Button title="Proceed to checkout" onPress={() => router.push('/checkout')} />
      </View>
    </View>
  );
}
