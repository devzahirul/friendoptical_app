import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, Text, View } from 'react-native';

import { Header } from '@/components/Header';
import { Badge, Card, EmptyState, Row } from '@/components/ui';
import { STATUS_LABEL } from '@/data/orders';
import { findProduct } from '@/data/products';
import { useOrders } from '@/store';
import { colors, text } from '@/theme';
import { OrderStatus } from '@/types';
import { inr, shortDate } from '@/utils/format';

const STATUS_TONE: Partial<Record<OrderStatus, 'primary' | 'success' | 'danger' | 'warn' | 'navy'>> = {
  placed: 'navy',
  confirmed: 'navy',
  lab: 'warn',
  shipped: 'primary',
  out: 'primary',
  delivered: 'success',
  cancelled: 'danger',
  return_requested: 'warn',
};

export default function OrdersScreen() {
  const router = useRouter();
  const orders = useOrders((s) => s.orders);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header title="My orders" subtitle={`${orders.length} total`} />
      {orders.length === 0 ? (
        <EmptyState
          icon="cube-outline"
          title="No orders yet"
          sub="Your orders and live tracking will appear here."
          ctaTitle="Start shopping"
          onCta={() => router.push('/shop')}
        />
      ) : (
        <ScrollView contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 30 }}>
          {orders.map((o) => {
            const names = o.items
              .map((i) => findProduct(i.productId)?.name ?? 'Item')
              .join(', ');
            return (
              <Card key={o.id} onPress={() => router.push(`/orders/${o.id}`)}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <Text style={{ fontSize: 13.5, fontWeight: '800', color: colors.ink }}>{o.id}</Text>
                  <Badge label={STATUS_LABEL[o.status].toUpperCase()} tone={STATUS_TONE[o.status] ?? 'muted'} />
                </Row>
                <Text style={[text.small, { marginTop: 4 }]} numberOfLines={1}>
                  {names}
                </Text>
                <Row style={{ justifyContent: 'space-between', marginTop: 8 }}>
                  <Text style={[text.small, { fontSize: 11.5 }]}>
                    {shortDate(o.placedAt)} · {o.paymentMethod}
                  </Text>
                  <Row style={{ gap: 4 }}>
                    <Text style={{ fontSize: 14, fontWeight: '800', color: colors.ink }}>
                      {inr(o.total)}
                    </Text>
                    <Ionicons name="chevron-forward" size={15} color={colors.muted} />
                  </Row>
                </Row>
                {o.eta && o.status !== 'delivered' && o.status !== 'cancelled' ? (
                  <Text style={{ color: colors.primaryDark, fontSize: 11.5, fontWeight: '700', marginTop: 6 }}>
                    {o.eta}
                  </Text>
                ) : null}
              </Card>
            );
          })}
        </ScrollView>
      )}
    </View>
  );
}
