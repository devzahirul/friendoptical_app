import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, Pressable, Text, View, useWindowDimensions } from 'react-native';

import { IconName, Row } from '@/components/ui';
import { HomeBanner } from '@/data/misc';
import { colors, radius } from '@/theme';

export function BannerCarousel({ banners }: { banners: HomeBanner[] }) {
  const { width } = useWindowDimensions();
  const router = useRouter();
  const cardW = width - 32;
  const [index, setIndex] = useState(0);

  return (
    <View>
      <FlatList
        horizontal
        data={banners}
        keyExtractor={(b) => b.id}
        showsHorizontalScrollIndicator={false}
        snapToInterval={cardW + 12}
        decelerationRate="fast"
        contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
        onMomentumScrollEnd={(e) =>
          setIndex(Math.round(e.nativeEvent.contentOffset.x / (cardW + 12)))
        }
        renderItem={({ item }) => (
          <Pressable onPress={() => router.push(item.route)}>
            <LinearGradient
              colors={item.gradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{
                width: cardW,
                height: 152,
                borderRadius: radius.lg,
                padding: 18,
                justifyContent: 'space-between',
                overflow: 'hidden',
              }}
            >
              <Ionicons
                name={item.icon as IconName}
                size={110}
                color="#FFFFFF22"
                style={{ position: 'absolute', right: 6, top: 18 }}
              />
              <View>
                <Text style={{ color: '#fff', fontSize: 20, fontWeight: '800', letterSpacing: -0.3 }}>
                  {item.title}
                </Text>
                <Text style={{ color: '#FFFFFFCC', fontSize: 12.5, marginTop: 4, maxWidth: '78%' }}>
                  {item.subtitle}
                </Text>
              </View>
              <View
                style={{
                  backgroundColor: '#fff',
                  alignSelf: 'flex-start',
                  borderRadius: radius.full,
                  paddingVertical: 7,
                  paddingHorizontal: 14,
                }}
              >
                <Text style={{ color: item.gradient[0], fontWeight: '800', fontSize: 12 }}>
                  {item.cta}
                </Text>
              </View>
            </LinearGradient>
          </Pressable>
        )}
      />
      <Row style={{ justifyContent: 'center', gap: 5, marginTop: 10 }}>
        {banners.map((b, i) => (
          <View
            key={b.id}
            style={{
              width: i === index ? 16 : 6,
              height: 6,
              borderRadius: 3,
              backgroundColor: i === index ? colors.primary : colors.border,
            }}
          />
        ))}
      </Row>
    </View>
  );
}
