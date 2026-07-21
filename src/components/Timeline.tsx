import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';

import { colors } from '@/theme';
import { TimelineStep } from '@/types';

export function Timeline({ steps }: { steps: TimelineStep[] }) {
  return (
    <View>
      {steps.map((s, i) => {
        const last = i === steps.length - 1;
        return (
          <View key={s.key} style={{ flexDirection: 'row' }}>
            <View style={{ alignItems: 'center', width: 26 }}>
              <View
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 11,
                  backgroundColor: s.done ? colors.primary : colors.surface,
                  borderWidth: s.done ? 0 : 2,
                  borderColor: colors.border,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {s.done ? <Ionicons name="checkmark" size={13} color="#fff" /> : null}
              </View>
              {!last ? (
                <View
                  style={{
                    width: 2.5,
                    flex: 1,
                    minHeight: 22,
                    backgroundColor: s.done ? colors.primary : colors.border,
                    marginVertical: 2,
                  }}
                />
              ) : null}
            </View>
            <View style={{ flex: 1, paddingLeft: 12, paddingBottom: last ? 0 : 16 }}>
              <Text
                style={{
                  fontSize: 13.5,
                  fontWeight: s.done ? '700' : '600',
                  color: s.done ? colors.ink : colors.muted,
                  marginTop: 2,
                }}
              >
                {s.label}
              </Text>
              {s.at ? (
                <Text style={{ fontSize: 11.5, color: colors.muted, marginTop: 2 }}>{s.at}</Text>
              ) : null}
            </View>
          </View>
        );
      })}
    </View>
  );
}
