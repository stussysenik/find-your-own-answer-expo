import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { FOCUS_MODES, type FocusMode } from '@/lib/catalog';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Props = {
  value: FocusMode;
  onChange: (mode: FocusMode) => void;
};

/** Horizontal, inline focus-mode selector. No sub-screen — modes live on the
 *  same surface as the composer so switching costs zero navigation. */
export function FocusChips({ value, onChange }: Props) {
  const t = useTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
      keyboardShouldPersistTaps="handled">
      {FOCUS_MODES.map((mode) => {
        const active = mode.id === value;
        return (
          <Pressable
            key={mode.id}
            onPress={() => onChange(mode.id)}
            hitSlop={6}
            style={[
              styles.chip,
              {
                backgroundColor: active ? t.accentSoft : t.backgroundElement,
                borderColor: active ? t.accent : 'transparent',
              },
            ]}>
            <Text style={styles.glyph}>{mode.glyph}</Text>
            <Text
              style={[
                styles.label,
                { color: active ? t.accent : t.textSecondary, fontWeight: active ? '700' : '600' },
              ]}>
              {mode.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: Spacing.two,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: Radius.pill,
    borderWidth: 1.5,
  },
  glyph: { fontSize: 14 },
  label: { fontSize: 14 },
});
