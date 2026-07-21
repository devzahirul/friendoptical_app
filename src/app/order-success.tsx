import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui';
import { useOrders } from '@/store';
import { colors, text } from '@/theme';

const CONFETTI = [
  { top: 90, left: 40, size: 10, color: colors.primary, rot: '15deg' },
  { top: 60, right: 60, size: 8, color: colors.gold, rot: '-20deg' },
  { top: 150, right: 34, size: 12, color: colors.success, rot: '30deg' },
  { top: 190, left: 60, size: 7, color: colors.danger, rot: '-10deg' },
  { top: 40, left: 120, size: 9, color: colors.navy, rot: '45deg' },
];

export default function OrderSuccessScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const order = useOrders((s) => s.orders.find((o) => o.id === String(id)));

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.bg,
        paddingTop: insets.top,
        paddingBottom: insets.bottom + 16,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 28,
      }}
    >
      {CONFETTI.map((c, i) => (
        <View
          key={i}
          style={{
            position: 'absolute',
            top: c.top + insets.top,
            left: c.left,
            right: c.right,
            width: c.size,
            height: c.size * 1.6,
            borderRadius: 2,
            backgroundColor: c.color,
            transform: [{ rotate: c.rot }],
            opacity: 0.85,
          }}
        />
      ))}
      <Ionicons name="checkmark-circle" size={104} color={colors.success} />
      <Text style={[text.h1, { marginTop: 18, textAlign: 'center' }]}>Order placed!</Text>
      <Text style={[text.body, { textAlign: 'center', marginTop: 8 }]}>
        Order <Text style={{ fontWeight: '800', color: colors.ink }}>{String(id)}</Text> is confirmed.
        {order?.eta ? `\n${order.eta}.` : ''}
      </Text>
      <Text style={[text.small, { textAlign: 'center', marginTop: 10 }]}>
        We'll fit your lenses, quality-check them and ship with live tracking.
      </Text>
      <View style={{ marginTop: 28, gap: 10, width: '100%' }}>
        <Button title="Track order" icon="location-outline" onPress={() => router.replace(`/orders/${String(id)}`)} />
        <Button title="Continue shopping" variant="outline" onPress={() => router.replace('/')} />
      </View>
    </View>
  );
}
