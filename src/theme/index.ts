import { TextStyle, ViewStyle } from 'react-native';

export const colors = {
  primary: '#0FA7A3',
  primaryDark: '#0B807D',
  primarySoft: '#E1F5F4',
  navy: '#12224D',
  navySoft: '#E8ECF7',
  ink: '#111827',
  body: '#414D63',
  muted: '#8A94A6',
  border: '#E6E9EF',
  bg: '#F6F7F9',
  surface: '#FFFFFF',
  gold: '#B98A2F',
  goldDark: '#8F6A20',
  goldSoft: '#FAF3E3',
  danger: '#D92D20',
  dangerSoft: '#FEECEA',
  success: '#129D6A',
  successSoft: '#E6F6EF',
  warn: '#D97706',
  warnSoft: '#FDF1E2',
};

export const space = (n: number) => n * 4;

export const radius = { sm: 8, md: 12, lg: 16, xl: 24, full: 999 };

export const shadow: ViewStyle = {
  shadowColor: '#101828',
  shadowOpacity: 0.06,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 4 },
  elevation: 3,
};

export const text = {
  h1: { fontSize: 26, fontWeight: '800', color: colors.ink, letterSpacing: -0.4 } as TextStyle,
  h2: { fontSize: 20, fontWeight: '800', color: colors.ink, letterSpacing: -0.3 } as TextStyle,
  h3: { fontSize: 16.5, fontWeight: '700', color: colors.ink } as TextStyle,
  body: { fontSize: 14, color: colors.body, lineHeight: 20 } as TextStyle,
  small: { fontSize: 12, color: colors.muted, lineHeight: 17 } as TextStyle,
  label: { fontSize: 13, fontWeight: '700', color: colors.ink } as TextStyle,
};
