import { Ionicons } from '@expo/vector-icons';
import React, { ComponentProps } from 'react';
import {
  Pressable,
  StyleProp,
  Text,
  TextInput,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';

import { colors, radius, shadow, text } from '@/theme';
import { inr, pctOff } from '@/utils/format';

export type IconName = ComponentProps<typeof Ionicons>['name'];

export function Row({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[{ flexDirection: 'row', alignItems: 'center' }, style]}>{children}</View>;
}

// ——— Button ———

type ButtonVariant = 'primary' | 'gold' | 'danger' | 'soft' | 'outline' | 'navy';

const BTN_BG: Record<ButtonVariant, string> = {
  primary: colors.primary,
  gold: colors.gold,
  danger: colors.danger,
  navy: colors.navy,
  soft: colors.primarySoft,
  outline: colors.surface,
};

export function Button({
  title,
  onPress,
  variant = 'primary',
  small,
  disabled,
  icon,
  style,
}: {
  title: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  small?: boolean;
  disabled?: boolean;
  icon?: IconName;
  style?: StyleProp<ViewStyle>;
}) {
  const fg =
    variant === 'soft' ? colors.primaryDark : variant === 'outline' ? colors.ink : '#FFFFFF';
  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      style={({ pressed }) => [
        {
          backgroundColor: BTN_BG[variant],
          borderRadius: radius.md,
          paddingVertical: small ? 9 : 14,
          paddingHorizontal: small ? 14 : 20,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          gap: 7,
          borderWidth: variant === 'outline' ? 1 : 0,
          borderColor: colors.border,
          opacity: disabled ? 0.45 : pressed ? 0.85 : 1,
        },
        style,
      ]}
    >
      {icon ? <Ionicons name={icon} size={small ? 15 : 18} color={fg} /> : null}
      <Text style={{ color: fg, fontWeight: '700', fontSize: small ? 13 : 15 }}>{title}</Text>
    </Pressable>
  );
}

// ——— Chip ———

export function Chip({
  label,
  active,
  onPress,
  small,
  icon,
  style,
}: {
  label: string;
  active?: boolean;
  onPress?: () => void;
  small?: boolean;
  icon?: IconName;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 5,
          paddingVertical: small ? 6 : 9,
          paddingHorizontal: small ? 10 : 14,
          borderRadius: radius.full,
          borderWidth: 1.2,
          borderColor: active ? colors.primary : colors.border,
          backgroundColor: active ? colors.primarySoft : colors.surface,
          opacity: pressed ? 0.8 : 1,
        },
        style,
      ]}
    >
      {icon ? (
        <Ionicons name={icon} size={14} color={active ? colors.primaryDark : colors.body} />
      ) : null}
      <Text
        style={{
          fontSize: small ? 12 : 13,
          fontWeight: active ? '700' : '600',
          color: active ? colors.primaryDark : colors.body,
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

// ——— Card ———

export function Card({
  children,
  onPress,
  style,
  pad = 14,
}: {
  children: React.ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  pad?: number;
}) {
  const base: ViewStyle = {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: pad,
    ...shadow,
  };
  if (!onPress) return <View style={[base, style]}>{children}</View>;
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [base, { opacity: pressed ? 0.92 : 1 }, style]}>
      {children}
    </Pressable>
  );
}

// ——— Section header ———

export function SectionHeader({
  title,
  actionLabel,
  onAction,
  style,
}: {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Row style={[{ justifyContent: 'space-between', marginBottom: 12 }, style]}>
      <Text style={text.h2}>{title}</Text>
      {actionLabel ? (
        <Pressable onPress={onAction} hitSlop={8}>
          <Text style={{ color: colors.primaryDark, fontWeight: '700', fontSize: 13 }}>
            {actionLabel}
          </Text>
        </Pressable>
      ) : null}
    </Row>
  );
}

// ——— Badge ———

type BadgeTone = 'primary' | 'gold' | 'success' | 'danger' | 'warn' | 'navy' | 'muted';

const BADGE_STYLE: Record<BadgeTone, { bg: string; fg: string }> = {
  primary: { bg: colors.primarySoft, fg: colors.primaryDark },
  gold: { bg: colors.goldSoft, fg: colors.goldDark },
  success: { bg: colors.successSoft, fg: colors.success },
  danger: { bg: colors.dangerSoft, fg: colors.danger },
  warn: { bg: colors.warnSoft, fg: colors.warn },
  navy: { bg: colors.navySoft, fg: colors.navy },
  muted: { bg: colors.bg, fg: colors.body },
};

export function Badge({ label, tone = 'primary' }: { label: string; tone?: BadgeTone }) {
  const s = BADGE_STYLE[tone];
  return (
    <View
      style={{
        backgroundColor: s.bg,
        borderRadius: radius.sm,
        paddingHorizontal: 8,
        paddingVertical: 3,
        alignSelf: 'flex-start',
      }}
    >
      <Text style={{ color: s.fg, fontSize: 10.5, fontWeight: '800', letterSpacing: 0.4 }}>
        {label}
      </Text>
    </View>
  );
}

// ——— Stars ———

export function Stars({ rating, size = 12 }: { rating: number; size?: number }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return (
    <Row style={{ gap: 1 }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Ionicons
          key={i}
          name={i < full ? 'star' : i === full && half ? 'star-half' : 'star-outline'}
          size={size}
          color="#F5A623"
        />
      ))}
    </Row>
  );
}

// ——— Price pair ———

export function PricePair({ price, mrp, big }: { price: number; mrp?: number; big?: boolean }) {
  const off = mrp ? pctOff(price, mrp) : 0;
  return (
    <Row style={{ gap: 6, flexWrap: 'wrap' }}>
      <Text style={{ fontSize: big ? 22 : 15, fontWeight: '800', color: colors.ink }}>
        {inr(price)}
      </Text>
      {mrp && mrp > price ? (
        <>
          <Text
            style={{
              fontSize: big ? 14 : 12,
              color: colors.muted,
              textDecorationLine: 'line-through',
            }}
          >
            {inr(mrp)}
          </Text>
          <Text style={{ fontSize: big ? 13 : 11.5, color: colors.success, fontWeight: '800' }}>
            {off}% off
          </Text>
        </>
      ) : null}
    </Row>
  );
}

// ——— Stepper ———

export function Stepper({
  value,
  onChange,
  min = 1,
  max = 9,
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
}) {
  const btn = (icon: IconName, action: () => void, disabled: boolean) => (
    <Pressable
      onPress={disabled ? undefined : action}
      hitSlop={6}
      style={{ padding: 6, opacity: disabled ? 0.3 : 1 }}
    >
      <Ionicons name={icon} size={15} color={colors.primaryDark} />
    </Pressable>
  );
  return (
    <Row
      style={{
        borderWidth: 1.2,
        borderColor: colors.border,
        borderRadius: radius.full,
        paddingHorizontal: 4,
        backgroundColor: colors.surface,
      }}
    >
      {btn('remove', () => onChange(value - 1), value <= min)}
      <Text style={{ fontWeight: '800', fontSize: 13.5, minWidth: 20, textAlign: 'center', color: colors.ink }}>
        {value}
      </Text>
      {btn('add', () => onChange(value + 1), value >= max)}
    </Row>
  );
}

// ——— Input ———

export function InputField({
  label,
  error,
  style,
  inputStyle,
  ...rest
}: TextInputProps & {
  label?: string;
  error?: string;
  style?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
}) {
  return (
    <View style={style}>
      {label ? (
        <Text style={[text.label, { marginBottom: 6, fontSize: 12.5 }]}>{label}</Text>
      ) : null}
      <TextInput
        placeholderTextColor={colors.muted}
        {...rest}
        style={[
          {
            backgroundColor: colors.surface,
            borderWidth: 1.2,
            borderColor: error ? colors.danger : colors.border,
            borderRadius: radius.md,
            paddingHorizontal: 14,
            paddingVertical: 11,
            fontSize: 14.5,
            color: colors.ink,
          },
          inputStyle,
        ]}
      />
      {error ? (
        <Text style={{ color: colors.danger, fontSize: 11.5, marginTop: 4 }}>{error}</Text>
      ) : null}
    </View>
  );
}

// ——— List item ———

export function ListItem({
  icon,
  label,
  sub,
  onPress,
  right,
  danger,
}: {
  icon: IconName;
  label: string;
  sub?: string;
  onPress?: () => void;
  right?: React.ReactNode;
  danger?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 13,
        paddingHorizontal: 14,
        backgroundColor: pressed ? colors.bg : colors.surface,
      })}
    >
      <View
        style={{
          width: 36,
          height: 36,
          borderRadius: 12,
          backgroundColor: danger ? colors.dangerSoft : colors.primarySoft,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Ionicons name={icon} size={18} color={danger ? colors.danger : colors.primaryDark} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 14.5, fontWeight: '700', color: danger ? colors.danger : colors.ink }}>
          {label}
        </Text>
        {sub ? <Text style={[text.small, { marginTop: 1 }]}>{sub}</Text> : null}
      </View>
      {right ?? <Ionicons name="chevron-forward" size={17} color={colors.muted} />}
    </Pressable>
  );
}

// ——— Empty state ———

export function EmptyState({
  icon,
  title,
  sub,
  ctaTitle,
  onCta,
}: {
  icon: IconName;
  title: string;
  sub?: string;
  ctaTitle?: string;
  onCta?: () => void;
}) {
  return (
    <View style={{ alignItems: 'center', paddingVertical: 56, paddingHorizontal: 32 }}>
      <View
        style={{
          width: 84,
          height: 84,
          borderRadius: 42,
          backgroundColor: colors.primarySoft,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 18,
        }}
      >
        <Ionicons name={icon} size={38} color={colors.primaryDark} />
      </View>
      <Text style={[text.h3, { textAlign: 'center' }]}>{title}</Text>
      {sub ? (
        <Text style={[text.body, { textAlign: 'center', marginTop: 6 }]}>{sub}</Text>
      ) : null}
      {ctaTitle ? <Button title={ctaTitle} onPress={onCta} style={{ marginTop: 20 }} /> : null}
    </View>
  );
}

export function Divider({ style }: { style?: StyleProp<ViewStyle> }) {
  return <View style={[{ height: 1, backgroundColor: colors.border }, style]} />;
}
