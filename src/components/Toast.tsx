import React, { useEffect, useRef } from 'react';
import { Animated, Text, View } from 'react-native';
import { create } from 'zustand';

import { colors, radius, shadow } from '@/theme';

interface ToastState {
  msg: string | null;
  nonce: number;
  show: (m: string) => void;
}

export const useToast = create<ToastState>((set) => ({
  msg: null,
  nonce: 0,
  show: (m) => set((s) => ({ msg: m, nonce: s.nonce + 1 })),
}));

/** Imperative helper — call from any event handler. */
export const toast = (m: string) => useToast.getState().show(m);

export function ToastHost() {
  const msg = useToast((s) => s.msg);
  const nonce = useToast((s) => s.nonce);
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!msg) return;
    Animated.sequence([
      Animated.timing(opacity, { toValue: 1, duration: 160, useNativeDriver: true }),
      Animated.delay(2000),
      Animated.timing(opacity, { toValue: 0, duration: 240, useNativeDriver: true }),
    ]).start();
  }, [nonce, msg, opacity]);

  if (!msg) return null;
  return (
    <Animated.View
      pointerEvents="none"
      style={{ position: 'absolute', left: 28, right: 28, bottom: 104, opacity }}
    >
      <View
        style={{
          backgroundColor: colors.navy,
          borderRadius: radius.md,
          paddingVertical: 13,
          paddingHorizontal: 18,
          alignItems: 'center',
          ...shadow,
        }}
      >
        <Text style={{ color: '#fff', fontWeight: '700', fontSize: 13 }}>{msg}</Text>
      </View>
    </Animated.View>
  );
}
