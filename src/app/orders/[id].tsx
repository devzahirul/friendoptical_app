import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';

import { ProductArt } from '@/components/GlassesArt';
import { Header } from '@/components/Header';
import { Timeline } from '@/components/Timeline';
import { toast } from '@/components/Toast';
import { Badge, Button, Card, Divider, EmptyState, Row } from '@/components/ui';
import { STATUS_LABEL } from '@/data/orders';
import { findProduct } from '@/data/products';
import { useOrders } from '@/store';
import { colors, radius, text } from '@/theme';
import { inr, shortDate } from '@/utils/format';

export default function OrderDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const order = useOrders((s) => s.orders.find((o) => o.id === String(id)));
  const cancelOrder = useOrders((s) => s.cancelOrder);
  const requestReturn = useOrders((s) => s.requestReturn);
  const [confirming, setConfirming] = useState<'cancel' | 'return' | null>(null);

  if (!order) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg }}>
        <Header title="Order" />
        <EmptyState icon="alert-circle-outline" title="Order not found" />
      </View>
    );
  }

  const cancellable = ['placed', 'confirmed', 'lab'].includes(order.status);
  const returnable = order.status === 'delivered';

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header title={order.id} subtitle={`Placed ${shortDate(order.placedAt)}`} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 30 }} showsVerticalScrollIndicator={false}>
        {order.status === 'cancelled' ? (
          <View style={{ backgroundColor: colors.dangerSoft, borderRadius: radius.md, padding: 12 }}>
            <Text style={{ color: colors.danger, fontWeight: '800', fontSize: 12.5 }}>
              This order was cancelled. Any payment will be refunded in 3–5 working days.
            </Text>
          </View>
        ) : order.status === 'return_requested' ? (
          <View style={{ backgroundColor: colors.warnSoft, borderRadius: radius.md, padding: 12 }}>
            <Text style={{ color: colors.warn, fontWeight: '800', fontSize: 12.5 }}>
              Return requested — we'll pick it up from your doorstep within 48 hours.
            </Text>
          </View>
        ) : null}

        {/* Tracking */}
        {order.status !== 'cancelled' && order.status !== 'return_requested' ? (
          <Card>
            <Row style={{ justifyContent: 'space-between', marginBottom: 12 }}>
              <Text style={text.h3}>Tracking</Text>
              <Badge
                label={STATUS_LABEL[order.status].toUpperCase()}
                tone={order.status === 'delivered' ? 'success' : 'primary'}
              />
            </Row>
            {order.eta && order.status !== 'delivered' ? (
              <View
                style={{
                  backgroundColor: colors.primarySoft,
                  borderRadius: radius.sm,
                  padding: 10,
                  marginBottom: 14,
                }}
              >
                <Text style={{ color: colors.primaryDark, fontWeight: '800', fontSize: 12.5 }}>
                  ⏱ {order.eta}
                </Text>
              </View>
            ) : null}
            <Timeline steps={order.timeline} />
            {order.courier ? (
              <>
                <Divider style={{ marginVertical: 12 }} />
                <Row style={{ gap: 9 }}>
                  <Ionicons name="cube-outline" size={17} color={colors.body} />
                  <Text style={[text.body, { fontSize: 12.5 }]}>
                    {order.courier} · AWB {order.awb}
                  </Text>
                </Row>
              </>
            ) : null}
          </Card>
        ) : null}

        {/* Items */}
        <Card>
          <Text style={[text.h3, { marginBottom: 10 }]}>Items</Text>
          <View style={{ gap: 10 }}>
            {order.items.map((it, idx) => {
              const p = findProduct(it.productId);
              return (
                <Row key={idx} style={{ gap: 11 }}>
                  <View
                    style={{
                      width: 70,
                      height: 48,
                      borderRadius: radius.sm,
                      backgroundColor: (p?.colors[0].frameColor ?? '#888') + '12',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {p ? <ProductArt product={p} colorId={it.colorId} width={58} /> : null}
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 13, fontWeight: '700', color: colors.ink }} numberOfLines={1}>
                      {p?.name ?? it.productId}
                    </Text>
                    <Text style={[text.small, { fontSize: 11 }]}>
                      {[it.lensName, `Size ${it.sizeLabel}`, `Qty ${it.qty}`].filter(Boolean).join(' · ')}
                    </Text>
                  </View>
                  <Text style={{ fontSize: 13, fontWeight: '800', color: colors.ink }}>
                    {inr(it.unitPrice * it.qty)}
                  </Text>
                </Row>
              );
            })}
          </View>
        </Card>

        {/* Address + payment */}
        <Card>
          <Text style={[text.h3, { marginBottom: 8 }]}>Delivery & payment</Text>
          <Row style={{ gap: 9, alignItems: 'flex-start' }}>
            <Ionicons name="location-outline" size={16} color={colors.body} style={{ marginTop: 2 }} />
            <Text style={[text.body, { fontSize: 12.5, flex: 1 }]}>
              {order.address.name} · {order.address.label}
              {'\n'}
              {[order.address.line1, order.address.line2, `${order.address.city} ${order.address.pincode}`]
                .filter(Boolean)
                .join(', ')}
            </Text>
          </Row>
          <Divider style={{ marginVertical: 10 }} />
          <Row style={{ justifyContent: 'space-between' }}>
            <Text style={[text.body, { fontSize: 13 }]}>Paid via {order.paymentMethod}</Text>
            <Text style={{ fontSize: 15, fontWeight: '800', color: colors.ink }}>{inr(order.total)}</Text>
          </Row>
          {order.savings > 0 ? (
            <Text style={{ color: colors.success, fontSize: 11.5, fontWeight: '700', marginTop: 4 }}>
              You saved {inr(order.savings)} on this order
            </Text>
          ) : null}
        </Card>

        {/* Actions */}
        {cancellable ? (
          <Button
            title={confirming === 'cancel' ? 'Tap again to confirm cancellation' : 'Cancel order'}
            variant={confirming === 'cancel' ? 'danger' : 'outline'}
            onPress={() => {
              if (confirming === 'cancel') {
                cancelOrder(order.id);
                setConfirming(null);
                toast('Order cancelled');
              } else {
                setConfirming('cancel');
              }
            }}
          />
        ) : null}
        {returnable ? (
          <Button
            title={confirming === 'return' ? 'Tap again to confirm return' : 'Return / exchange'}
            variant={confirming === 'return' ? 'danger' : 'outline'}
            onPress={() => {
              if (confirming === 'return') {
                requestReturn(order.id);
                setConfirming(null);
                toast('Return requested — pickup in 48h');
              } else {
                setConfirming('return');
              }
            }}
          />
        ) : null}
        <Button title="Need help with this order?" variant="soft" onPress={() => router.push('/help')} />
      </ScrollView>
    </View>
  );
}
