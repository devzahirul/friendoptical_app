import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CartButton } from '@/components/Header';
import { toast } from '@/components/Toast';
import { Badge, Button, Card, Divider, IconName, ListItem, Row } from '@/components/ui';
import { useBookings, useOrders, usePrescriptions, useUser } from '@/store';
import { colors, text } from '@/theme';

export default function AccountScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const user = useUser((s) => s.user);
  const isGold = useUser((s) => s.isGold);
  const logout = useUser((s) => s.logout);
  const wishlist = useUser((s) => s.wishlist);
  const orders = useOrders((s) => s.orders);
  const prescriptions = usePrescriptions((s) => s.prescriptions);
  const bookings = useBookings((s) => s.bookings);
  const cardW = (width - 44) / 2;

  const shortcuts: { icon: IconName; label: string; sub: string; route: string }[] = [
    { icon: 'cube-outline', label: 'Orders', sub: `${orders.length} orders`, route: '/orders' },
    { icon: 'document-text-outline', label: 'Prescriptions', sub: `${prescriptions.length} saved`, route: '/prescriptions' },
    { icon: 'heart-outline', label: 'Wishlist', sub: `${wishlist.length} items`, route: '/wishlist' },
    { icon: 'home-outline', label: 'Eye tests', sub: `${bookings.filter((b) => b.status === 'upcoming').length} upcoming`, route: '/home-eye-test' },
  ];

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
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Text style={text.h1}>Account</Text>
        <CartButton />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40, gap: 12 }} showsVerticalScrollIndicator={false}>
        {user ? (
          <Card>
            <Row style={{ gap: 13 }}>
              <View
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 27,
                  backgroundColor: colors.primarySoft,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ fontSize: 20, fontWeight: '800', color: colors.primaryDark }}>
                  {user.name.slice(0, 1).toUpperCase()}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Row style={{ gap: 8 }}>
                  <Text style={text.h3}>{user.name}</Text>
                  {isGold ? <Badge label="GOLD" tone="gold" /> : null}
                </Row>
                <Text style={text.small}>+91 {user.phone}</Text>
              </View>
            </Row>
          </Card>
        ) : (
          <Card>
            <Row style={{ gap: 13 }}>
              <View
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 27,
                  backgroundColor: colors.primarySoft,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="person-outline" size={24} color={colors.primaryDark} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={text.h3}>Welcome to FriendsOptical</Text>
                <Text style={text.small}>Login to sync orders, prescriptions & Gold perks</Text>
              </View>
            </Row>
            <Button title="Login / Sign up" style={{ marginTop: 13 }} onPress={() => router.push('/login')} />
          </Card>
        )}

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          {shortcuts.map((s) => (
            <Card key={s.label} style={{ width: cardW }} onPress={() => router.push(s.route)}>
              <Ionicons name={s.icon} size={22} color={colors.primaryDark} />
              <Text style={{ fontSize: 14, fontWeight: '700', color: colors.ink, marginTop: 8 }}>
                {s.label}
              </Text>
              <Text style={[text.small, { fontSize: 11 }]}>{s.sub}</Text>
            </Card>
          ))}
        </View>

        <Card pad={4}>
          <ListItem
            icon="medal-outline"
            label="Gold membership"
            sub={isGold ? 'Active — view benefits' : 'Buy 1 Get 1 Free & more'}
            onPress={() => router.push('/gold')}
          />
          <Divider style={{ marginLeft: 62 }} />
          <ListItem
            icon="location-outline"
            label="Saved addresses"
            sub="Manage delivery addresses"
            onPress={() => router.push('/addresses')}
          />
          <Divider style={{ marginLeft: 62 }} />
          <ListItem
            icon="help-circle-outline"
            label="Help & FAQ"
            sub="Returns, COD, warranty and more"
            onPress={() => router.push('/help')}
          />
          {user ? (
            <>
              <Divider style={{ marginLeft: 62 }} />
              <ListItem
                icon="log-out-outline"
                label="Logout"
                danger
                right={<View />}
                onPress={() => {
                  logout();
                  toast('Logged out');
                }}
              />
            </>
          ) : null}
        </Card>

        <Text style={{ textAlign: 'center', color: colors.muted, fontSize: 11, marginTop: 8 }}>
          FriendsOptical v0.1.0 · Phase 0 (mock data)
        </Text>
      </ScrollView>
    </View>
  );
}
