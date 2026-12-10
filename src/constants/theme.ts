import { DefaultTheme, type Theme } from '@react-navigation/native';

// Uygulamadaki tüm renkler buradan alınır. Ekran dosyalarına renk kodu yazılmaz.
export const COLORS = {
  primary: '#1E3A8A', // lacivert: başlıklar, ana butonlar
  primaryLight: '#DBEAFE',
  accent: '#F59E0B', // turuncu: vurgular
  background: '#F3F4F6',
  surface: '#FFFFFF', // kart ve form arka planı
  text: '#111827',
  textMuted: '#6B7280',
  border: '#D1D5DB',
  danger: '#DC2626',
  success: '#16A34A',
  white: '#FFFFFF',
} as const;

export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 24,
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const RADIUS = {
  sm: 6,
  md: 10,
  lg: 16,
} as const;

// React Navigation'ın kendi renklerini de temamıza bağlıyoruz.
export const NAVIGATION_THEME: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: COLORS.primary,
    background: COLORS.background,
    card: COLORS.surface,
    text: COLORS.text,
    border: COLORS.border,
  },
};
