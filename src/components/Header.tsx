import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, text } from '@/theme';
import { useCartCount } from '@/store';

export function CartButton({ color = colors.ink }: { color?: string }) {
  const router = useRouter();
  const count = useCartCount();
  return (
    <Pressable onPress={() => router.push('/cart')} hitSlop={8} style={{ padding: 4 }}>
      <Ionicons name="cart-outline" size={24} color={color} />
      {count > 0 ? (
        <View
          style={{
            position: 'absolute',
            top: -3,
            right: -5,
            backgroundColor: colors.danger,
            borderRadius: 9,
            minWidth: 17,
            height: 17,
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 3,
          }}
        >
          <Text style={{ color: '#fff', fontSize: 10, fontWeight: '800' }}>{count}</Text>
        </View>
      ) : null}
    </Pressable>
  );
}

export function Header({
  title,
  subtitle,
  back = true,
  right,
}: {
  title: string;
  subtitle?: string;
  back?: boolean;
  right?: React.ReactNode;
}) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  return (
    <View
      style={{
        paddingTop: insets.top,
        backgroundColor: colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
      }}
    >
      <View
        style={{
          height: 54,
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 10,
          gap: 6,
        }}
      >
        {back ? (
          <Pressable onPress={() => router.back()} hitSlop={8} style={{ padding: 6 }}>
            <Ionicons name="chevron-back" size={24} color={colors.ink} />
          </Pressable>
        ) : (
          <View style={{ width: 8 }} />
        )}
        <View style={{ flex: 1 }}>
          <Text style={text.h3} numberOfLines={1}>
            {title}
          </Text>
          {subtitle ? (
            <Text style={[text.small, { marginTop: 0 }]} numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>
        {right}
      </View>
    </View>
  );
}
