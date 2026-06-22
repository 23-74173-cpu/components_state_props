import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

export interface Theme {
  background: string;
  containerBg: string;
  containerBorder: string;
  containerShadow: string;
  cardBg: string;
  cardShadow: string;
  countText: string;
  countAccent: string;
  toggleTrack: string;
  toggleThumb: string;
  bannerBg: string;
  bannerText: string;
  addButtonBg: string;
  addButtonPressedBg: string;
  minusButtonBg: string;
  minusButtonPressedBg: string;
  resetButtonBg: string;
  resetButtonPressedBg: string;
}

export const lightTheme: Theme = {
  background: '#F4F6F9',
  containerBg: '#FFFFFF',
  containerBorder: '#D97706',
  containerShadow: '#D97706',
  cardBg: '#FFFFFF',
  cardShadow: '#1E293B',
  countText: '#1E293B',
  countAccent: '#0D9488',
  toggleTrack: '#CBD5E1',
  toggleThumb: '#FFFFFF',
  bannerBg: '#2D6A4F',
  bannerText: '#FFFFFF',
  addButtonBg: '#7C3AED',
  addButtonPressedBg: '#6D28D9',
  minusButtonBg: '#BE123C',
  minusButtonPressedBg: '#9F1239',
  resetButtonBg: '#64748B',
  resetButtonPressedBg: '#475569',
};

export const darkTheme: Theme = {
  background: '#0F172A',
  containerBg: '#1E293B',
  containerBorder: '#B45309',
  containerShadow: '#B45309',
  cardBg: '#1E293B',
  cardShadow: '#000000',
  countText: '#F1F5F9',
  countAccent: '#2DD4BF',
  toggleTrack: '#475569',
  toggleThumb: '#F1F5F9',
  bannerBg: '#2D6A4F',
  bannerText: '#FFFFFF',
  addButtonBg: '#8B5CF6',
  addButtonPressedBg: '#7C3AED',
  minusButtonBg: '#FB7185',
  minusButtonPressedBg: '#F43F5E',
  resetButtonBg: '#94A3B8',
  resetButtonPressedBg: '#64748B',
};
