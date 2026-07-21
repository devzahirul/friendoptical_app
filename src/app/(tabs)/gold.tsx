import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { toast } from '@/components/Toast';
import { Badge, Button, Card, Divider, IconName, ListItem, Row } from '@/components/ui';
import { GOLD_BENEFITS, GOLD_PRICE } from '@/data/misc';
import { useOrders, useUser } from '@/store';
import { colors, radius, text } from '@/theme';
import { inr } from '@/utils/format';

const HOW_IT_WORKS = [
  'Join Gold for a year of member pricing.',
  'Add any 2+ frames to your cart.',
  'The cheapest frame is automatically free — every single order.',
];

export default function GoldScreen() {
  const insets = useSafeAreaInsets();
  const isGold = useUser((s) => s.isGold);
  const goldSince = useUser((s) => s.goldSince);
  const joinGold = useUser((s) => s.joinGold);
  const orders = useOrders((s) => s.orders);
  const savedSoFar = orders.reduce((a, o) => a + o.savings, 0);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 36 }} showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={[colors.goldDark, colors.gold]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ paddingTop: insets.top + 26, paddingBottom: 30, paddingHorizontal: 20, alignItems: 'center' }}
        >
          <View
            style={{
              width: 74,
              height: 74,
              borderRadius: 37,
              backgroundColor: '#FFFFFF26',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="medal-outline" size={40} color="#fff" />
          </View>
          <Text style={{ color: '#fff', fontSize: 26, fontWeight: '800', marginTop: 12, letterSpacing: -0.4 }}>
            Friends Gold
          </Text>
          <Text style={{ color: '#FFFFFFD9', fontSize: 13, marginTop: 4, textAlign: 'center' }}>
            {isGold
              ? `Member since ${goldSince} · valid 1 year`
              : 'India’s smartest eyewear membership'}
          </Text>
          {isGold ? (
            <View style={{ marginTop: 10 }}>
              <Badge label="ACTIVE MEMBER" tone="success" />
            </View>
          ) : null}
        </LinearGradient>

        <View style={{ padding: 16, gap: 12 }}>
          {isGold ? (
            <Card>
              <Text style={text.h3}>Your Gold savings</Text>
              <Row style={{ marginTop: 12, justifyContent: 'space-between' }}>
                <View style={{ alignItems: 'center', flex: 1 }}>
                  <Text style={{ fontSize: 20, fontWeight: '800', color: colors.success }}>
                    {inr(savedSoFar)}
                  </Text>
                  <Text style={text.small}>saved on orders</Text>
                </View>
                <View style={{ width: 1, backgroundColor: colors.border }} />
                <View style={{ alignItems: 'center', flex: 1 }}>
                  <Text style={{ fontSize: 20, fontWeight: '800', color: colors.ink }}>{orders.length}</Text>
                  <Text style={text.small}>orders placed</Text>
                </View>
                <View style={{ width: 1, backgroundColor: colors.border }} />
                <View style={{ alignItems: 'center', flex: 1 }}>
                  <Text style={{ fontSize: 20, fontWeight: '800', color: colors.ink }}>∞</Text>
                  <Text style={text.small}>free eye tests</Text>
                </View>
              </Row>
            </Card>
          ) : (
            <Card>
              <Row style={{ justifyContent: 'space-between' }}>
                <View>
                  <Row style={{ gap: 8 }}>
                    <Text style={{ fontSize: 24, fontWeight: '800', color: colors.ink }}>
                      {inr(GOLD_PRICE)}
                    </Text>
                    <Text style={{ fontSize: 14, color: colors.muted, textDecorationLine: 'line-through' }}>
                      ₹1,200
                    </Text>
                  </Row>
                  <Text style={text.small}>per year · all benefits included</Text>
                </View>
                <Badge label="50% LAUNCH OFFER" tone="gold" />
              </Row>
              <Button
                title="Join Gold now"
                variant="gold"
                icon="medal-outline"
                style={{ marginTop: 14 }}
                onPress={() => {
                  joinGold();
                  toast('Welcome to Gold! BOGO is now live on your cart 🥇');
                }}
              />
            </Card>
          )}

          <Card pad={4}>
            <Text style={[text.h3, { padding: 12, paddingBottom: 4 }]}>Member benefits</Text>
            {GOLD_BENEFITS.map((b, i) => (
              <View key={b.title}>
                <ListItem icon={b.icon as IconName} label={b.title} sub={b.text} right={<View />} />
                {i < GOLD_BENEFITS.length - 1 ? <Divider style={{ marginLeft: 62 }} /> : null}
              </View>
            ))}
          </Card>

          <Card>
            <Text style={text.h3}>How Buy 1 Get 1 works</Text>
            <View style={{ marginTop: 10, gap: 10 }}>
              {HOW_IT_WORKS.map((step, i) => (
                <Row key={step} style={{ gap: 10, alignItems: 'flex-start' }}>
                  <View
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: 11,
                      backgroundColor: colors.goldSoft,
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginTop: 1,
                    }}
                  >
                    <Text style={{ fontSize: 11.5, fontWeight: '800', color: colors.goldDark }}>{i + 1}</Text>
                  </View>
                  <Text style={[text.body, { flex: 1 }]}>{step}</Text>
                </Row>
              ))}
            </View>
          </Card>

          <Text style={[text.small, { textAlign: 'center', paddingHorizontal: 12 }]}>
            BOGO applies to frames (not contact lenses). Cashback credits within 24h of delivery.
            Membership renews yearly; cancel anytime.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
