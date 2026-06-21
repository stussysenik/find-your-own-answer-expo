/**
 * Design tokens. Kept as plain data so the UI is a pure projection of theme +
 * state. Extends the Expo starter tokens (text/background/...) with an accent
 * ramp, borders and semantic colors for the answer surface.
 *
 * Styling is intentionally a thin token layer (zero native-config risk on this
 * bleeding-edge Expo 56 / RN 0.85 stack). It is shaped so a richer engine
 * (Tamagui / Unistyles) can slot in later without touching component logic.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#11181C',
    textSecondary: '#60646C',
    textMuted: '#8B8F96',
    background: '#FFFFFF',
    backgroundElement: '#F4F4F6',
    backgroundSelected: '#E8E8EC',
    border: '#E4E4E8',
    accent: '#6E56CF',
    accentSoft: '#F0EDFB',
    accentText: '#FFFFFF',
    danger: '#E5484D',
    success: '#30A46C',
    link: '#3B5BDB',
  },
  dark: {
    text: '#ECEDEE',
    textSecondary: '#9BA1A6',
    textMuted: '#6B7076',
    background: '#0B0B0E',
    backgroundElement: '#16171A',
    backgroundSelected: '#232428',
    border: '#26282C',
    accent: '#9E8CFC',
    accentSoft: '#211B3A',
    accentText: '#0B0B0E',
    danger: '#FF6369',
    success: '#3DD68C',
    link: '#8AA6FF',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;
export type Theme = Record<keyof typeof Colors.light, string>;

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
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
})!;

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 26,
  pill: 999,
} as const;

export const MaxContentWidth = 820;
