import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FaceArt } from '@/components/FaceArt';
import { ContactsArt, GlassesArt } from '@/components/GlassesArt';
import { CartButton } from '@/components/Header';
import { BannerCarousel } from '@/components/BannerCarousel';
import { ProductCard } from '@/components/ProductCard';
import { Badge, Button, Card, IconName, Row, SectionHeader } from '@/components/ui';
import { HOME_BANNERS } from '@/data/misc';
import { CATEGORIES, PRODUCTS } from '@/data/products';
import { colors, radius, text } from '@/theme';

const TRUST = [
  { icon: 'cash-outline' as IconName, title: 'Cash on Delivery', sub: 'Pay at your door' },
  { icon: 'refresh-outline' as IconName, title: '14-day returns', sub: 'No questions asked' },
  { icon: 'location-outline' as IconName, title: 'Live tracking', sub: 'Every step, tracked' },
  { icon: 'shield-checkmark-outline' as IconName, title: '1-year warranty', sub: 'On all frames' },
];

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const trending = [...PRODUCTS].sort((a, b) => b.rating - a.rating).slice(0, 8);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      {/* Top bar */}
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
          <Row style={{ gap: 7 }}>
            <Ionicons name="glasses-outline" size={26} color={colors.primary} />
            <Text style={{ fontSize: 19, fontWeight: '800', color: colors.ink, letterSpacing: -0.4 }}>
              Friends<Text style={{ color: colors.primary }}>Optical</Text>
            </Text>
          </Row>
          <Row style={{ gap: 14 }}>
            <Row style={{ gap: 3 }}>
              <Ionicons name="location-outline" size={15} color={colors.body} />
              <Text style={{ fontSize: 12, fontWeight: '600', color: colors.body }}>560102</Text>
            </Row>
            <CartButton />
          </Row>
        </Row>
        <Pressable
          onPress={() => router.push('/shop')}
          style={{
            marginTop: 12,
            backgroundColor: colors.bg,
            borderRadius: radius.full,
            borderWidth: 1,
            borderColor: colors.border,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
            paddingVertical: 11,
            paddingHorizontal: 15,
          }}
        >
          <Ionicons name="search" size={17} color={colors.muted} />
          <Text style={{ color: colors.muted, fontSize: 13.5 }}>
            Search eyeglasses, sunglasses, brands…
          </Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 36 }} showsVerticalScrollIndicator={false}>
        <View style={{ marginTop: 16 }}>
          <BannerCarousel banners={HOME_BANNERS} />
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, gap: 14, marginTop: 20 }}
        >
          {CATEGORIES.map((c) => (
            <Pressable
              key={c.slug}
              onPress={() => router.push(`/category/${c.slug}`)}
              style={{ alignItems: 'center', width: 74 }}
            >
              <View
                style={{
                  width: 66,
                  height: 66,
                  borderRadius: 33,
                  backgroundColor: c.tint,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {c.artShape === 'contacts' ? (
                  <ContactsArt width={36} />
                ) : (
                  <GlassesArt shape={c.artShape} frameColor={colors.navy} width={50} />
                )}
              </View>
              <Text
                style={{ fontSize: 11.5, fontWeight: '600', color: colors.ink, marginTop: 6, textAlign: 'center' }}
                numberOfLines={1}
              >
                {c.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Try-on spotlight */}
        <Card style={{ marginHorizontal: 16, marginTop: 20 }} onPress={() => router.push('/tryon')}>
          <Row style={{ gap: 14 }}>
            <View
              style={{
                backgroundColor: colors.primarySoft,
                borderRadius: radius.md,
                paddingHorizontal: 8,
                paddingTop: 8,
                overflow: 'hidden',
                height: 96,
              }}
            >
              <FaceArt width={78} />
            </View>
            <View style={{ flex: 1 }}>
              <Badge label="3D TRY-ON" tone="navy" />
              <Text style={[text.h3, { marginTop: 6 }]}>See it on your face first</Text>
              <Text style={[text.small, { marginTop: 3 }]}>
                8 frame styles on 6 face types — find the one that fits.
              </Text>
              <Button title="Open studio" small style={{ alignSelf: 'flex-start', marginTop: 9 }} onPress={() => router.push('/tryon')} />
            </View>
          </Row>
        </Card>

        {/* Face analysis */}
        <Card style={{ marginHorizontal: 16, marginTop: 12 }} onPress={() => router.push('/face-analysis')}>
          <Row style={{ gap: 12 }}>
            <View
              style={{
                width: 46,
                height: 46,
                borderRadius: 15,
                backgroundColor: colors.navySoft,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Ionicons name="scan-outline" size={22} color={colors.navy} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={text.h3}>AI Face Analysis</Text>
              <Text style={text.small}>Scan your face shape → get matched frames</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.muted} />
          </Row>
        </Card>

        {/* Trending */}
        <View style={{ marginTop: 26 }}>
          <SectionHeader
            title="Trending now"
            actionLabel="View all"
            onAction={() => router.push('/category/all')}
            style={{ paddingHorizontal: 16 }}
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
          >
            {trending.map((p) => (
              <ProductCard key={p.id} product={p} width={158} />
            ))}
          </ScrollView>
        </View>

        {/* Blu strip */}
        <Card
          pad={18}
          style={{ marginHorizontal: 16, marginTop: 24, backgroundColor: colors.navy, borderColor: colors.navy }}
          onPress={() => router.push('/category/computer')}
        >
          <Badge label="BLU LENSES" tone="gold" />
          <Text style={{ color: '#fff', fontSize: 19, fontWeight: '800', marginTop: 8 }}>
            Screens all day?
          </Text>
          <Text style={{ color: '#FFFFFFB8', fontSize: 12.5, marginTop: 3, lineHeight: 18 }}>
            Blu lenses block up to 95% of harmful blue light — from ₹500, zero power or yours.
          </Text>
          <Row style={{ marginTop: 12, gap: 8 }}>
            <View style={{ backgroundColor: '#fff', borderRadius: radius.full, paddingVertical: 7, paddingHorizontal: 14 }}>
              <Text style={{ color: colors.navy, fontWeight: '800', fontSize: 12 }}>Shop computer glasses</Text>
            </View>
          </Row>
        </Card>

        {/* Home eye test */}
        <Card style={{ marginHorizontal: 16, marginTop: 12 }} onPress={() => router.push('/home-eye-test')}>
          <Row style={{ gap: 12 }}>
            <View
              style={{
                width: 46,
                height: 46,
                borderRadius: 15,
                backgroundColor: colors.successSoft,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Ionicons name="home-outline" size={21} color={colors.success} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={text.h3}>Eye test at home</Text>
              <Text style={text.small}>Certified optician + 100 frames at your door · ₹120</Text>
            </View>
            <Button title="Book" small onPress={() => router.push('/home-eye-test')} />
          </Row>
        </Card>

        {/* Gold strip */}
        <Pressable onPress={() => router.push('/gold')} style={{ marginHorizontal: 16, marginTop: 12 }}>
          <LinearGradient
            colors={[colors.goldDark, colors.gold]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ borderRadius: radius.lg, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12 }}
          >
            <Ionicons name="medal-outline" size={30} color="#fff" />
            <View style={{ flex: 1 }}>
              <Text style={{ color: '#fff', fontWeight: '800', fontSize: 15.5 }}>Gold Membership</Text>
              <Text style={{ color: '#FFFFFFCC', fontSize: 12 }}>
                Buy 1 Get 1 Free · cashback · free eye tests
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#fff" />
          </LinearGradient>
        </Pressable>

        {/* Trust badges */}
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 12,
            paddingHorizontal: 16,
            marginTop: 24,
          }}
        >
          {TRUST.map((t) => (
            <Card key={t.title} style={{ width: (width - 44) / 2 }} pad={13}>
              <Ionicons name={t.icon} size={21} color={colors.primaryDark} />
              <Text style={{ fontSize: 13, fontWeight: '700', color: colors.ink, marginTop: 7 }}>
                {t.title}
              </Text>
              <Text style={[text.small, { fontSize: 11 }]}>{t.sub}</Text>
            </Card>
          ))}
        </View>

        <Text style={{ textAlign: 'center', color: colors.muted, fontSize: 11, marginTop: 30 }}>
          Made with ♥ in Bengaluru · FriendsOptical v0.1
        </Text>
      </ScrollView>
    </View>
  );
}
