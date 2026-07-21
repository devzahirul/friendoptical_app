import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { AddressForm } from '@/components/AddressForm';
import { Header } from '@/components/Header';
import { PriceSummary } from '@/components/PriceSummary';
import { toast } from '@/components/Toast';
import { Badge, Button, Card, Chip, EmptyState, IconName, Row } from '@/components/ui';
import { POWERED_LENS_IDS } from '@/data/products';
import { useCart, useOrders, usePrescriptions, useUser } from '@/store';
import { colors, radius, text } from '@/theme';
import { OrderLine } from '@/types';
import { buildLines, computeTotals } from '@/utils/pricing';

type PayMethod = 'UPI' | 'Card' | 'COD';

const PAY_METHODS: { id: PayMethod; icon: IconName; label: string; sub: string }[] = [
  { id: 'UPI', icon: 'qr-code-outline', label: 'UPI', sub: 'GPay, PhonePe, Paytm & more' },
  { id: 'Card', icon: 'card-outline', label: 'Credit / Debit card', sub: 'Visa, Mastercard, RuPay' },
  { id: 'COD', icon: 'cash-outline', label: 'Cash on Delivery', sub: 'Pay at your door · +₹49 fee' },
];

export default function CheckoutScreen() {
  const router = useRouter();
  const items = useCart((s) => s.items);
  const coupon = useCart((s) => s.coupon);
  const clearCart = useCart((s) => s.clear);
  const isGold = useUser((s) => s.isGold);
  const addresses = useUser((s) => s.addresses);
  const defaultAddressId = useUser((s) => s.defaultAddressId);
  const addAddress = useUser((s) => s.addAddress);
  const prescriptions = usePrescriptions((s) => s.prescriptions);
  const placeOrder = useOrders((s) => s.placeOrder);

  const [addressId, setAddressId] = useState(defaultAddressId);
  const [addingAddress, setAddingAddress] = useState(false);
  const [rxId, setRxId] = useState<string>('later');
  const [method, setMethod] = useState<PayMethod>('UPI');

  const lines = buildLines(items);
  const totals = computeTotals(lines, { coupon, isGold, cod: method === 'COD' });
  const needsRx = lines.some((l) => l.item.lensId && POWERED_LENS_IDS.includes(l.item.lensId));
  const address = addresses.find((a) => a.id === addressId) ?? addresses[0];

  if (items.length === 0) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg }}>
        <Header title="Checkout" />
        <EmptyState
          icon="cart-outline"
          title="Nothing to check out"
          sub="Your cart is empty."
          ctaTitle="Browse frames"
          onCta={() => router.replace('/shop')}
        />
      </View>
    );
  }

  const submit = () => {
    if (!address) {
      toast('Add a delivery address first');
      return;
    }
    const orderLines: OrderLine[] = lines.map((l) => ({
      productId: l.product.id,
      colorId: l.item.colorId,
      sizeLabel: l.item.sizeLabel,
      lensName: l.lens?.name,
      qty: l.item.qty,
      unitPrice: l.unitPrice,
    }));
    const id = placeOrder({
      items: orderLines,
      total: totals.total,
      savings: totals.youSave,
      paymentMethod: method,
      address,
    });
    clearCart();
    router.replace(`/order-success?id=${id}`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header title="Checkout" subtitle={`${items.length} item${items.length === 1 ? '' : 's'}`} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 14, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        {/* Address */}
        <View>
          <Text style={[text.label, { marginBottom: 8 }]}>Deliver to</Text>
          <View style={{ gap: 8 }}>
            {addresses.map((a) => {
              const active = a.id === addressId;
              return (
                <Pressable
                  key={a.id}
                  onPress={() => setAddressId(a.id)}
                  style={{
                    borderWidth: active ? 2 : 1.2,
                    borderColor: active ? colors.primary : colors.border,
                    backgroundColor: active ? colors.primarySoft : colors.surface,
                    borderRadius: radius.md,
                    padding: 12,
                    flexDirection: 'row',
                    gap: 10,
                  }}
                >
                  <Ionicons
                    name={active ? 'radio-button-on' : 'radio-button-off'}
                    size={19}
                    color={active ? colors.primaryDark : colors.muted}
                  />
                  <View style={{ flex: 1 }}>
                    <Row style={{ gap: 7 }}>
                      <Text style={{ fontSize: 13.5, fontWeight: '800', color: colors.ink }}>
                        {a.label}
                      </Text>
                      {a.id === defaultAddressId ? <Badge label="DEFAULT" tone="muted" /> : null}
                    </Row>
                    <Text style={[text.small, { marginTop: 2 }]}>
                      {a.name} · {a.phone}
                    </Text>
                    <Text style={[text.small, { fontSize: 11.5 }]} numberOfLines={2}>
                      {[a.line1, a.line2, `${a.city} ${a.pincode}`].filter(Boolean).join(', ')}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
            {addingAddress ? (
              <Card>
                <AddressForm
                  onSave={(a) => {
                    const id = addAddress(a);
                    setAddressId(id);
                    setAddingAddress(false);
                    toast('Address saved');
                  }}
                  onCancel={() => setAddingAddress(false)}
                />
              </Card>
            ) : (
              <Button
                title="Add new address"
                variant="outline"
                icon="add"
                small
                onPress={() => setAddingAddress(true)}
                style={{ alignSelf: 'flex-start' }}
              />
            )}
          </View>
        </View>

        {/* Prescription */}
        {needsRx ? (
          <View>
            <Text style={[text.label, { marginBottom: 8 }]}>Prescription for power lenses</Text>
            <Row style={{ gap: 7, flexWrap: 'wrap' }}>
              <Chip
                label="Share later"
                small
                active={rxId === 'later'}
                onPress={() => setRxId('later')}
              />
              {prescriptions.map((p) => (
                <Chip
                  key={p.id}
                  label={`${p.memberName.split(' ')[0]} (${p.relation})`}
                  small
                  active={rxId === p.id}
                  onPress={() => setRxId(p.id)}
                />
              ))}
            </Row>
            <Text style={[text.small, { fontSize: 11, marginTop: 6 }]}>
              You can also share it on WhatsApp after ordering — we start making lenses only after
              we have it.
            </Text>
          </View>
        ) : null}

        {/* Payment */}
        <View>
          <Text style={[text.label, { marginBottom: 8 }]}>Payment method</Text>
          <View style={{ gap: 8 }}>
            {PAY_METHODS.map((m) => {
              const active = method === m.id;
              return (
                <Pressable
                  key={m.id}
                  onPress={() => setMethod(m.id)}
                  style={{
                    borderWidth: active ? 2 : 1.2,
                    borderColor: active ? colors.primary : colors.border,
                    backgroundColor: active ? colors.primarySoft : colors.surface,
                    borderRadius: radius.md,
                    padding: 12,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 11,
                  }}
                >
                  <Ionicons name={m.icon} size={21} color={active ? colors.primaryDark : colors.body} />
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 13.5, fontWeight: '700', color: colors.ink }}>{m.label}</Text>
                    <Text style={[text.small, { fontSize: 11 }]}>{m.sub}</Text>
                  </View>
                  <Ionicons
                    name={active ? 'radio-button-on' : 'radio-button-off'}
                    size={19}
                    color={active ? colors.primaryDark : colors.muted}
                  />
                </Pressable>
              );
            })}
          </View>
        </View>

        <PriceSummary totals={totals} />
      </ScrollView>

      <View
        style={{
          backgroundColor: colors.surface,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          padding: 12,
          paddingHorizontal: 16,
        }}
      >
        <Button
          title={`Place order · ${totals.total > 0 ? '₹' + totals.total.toLocaleString('en-IN') : ''}`}
          icon="lock-closed-outline"
          onPress={submit}
        />
      </View>
    </View>
  );
}
