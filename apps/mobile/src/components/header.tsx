import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Props = {
  onNew: () => void;
  onHistory: () => void;
  showNew: boolean;
};

/** Slim top bar: brand mark + new-thread + history. Two taps, both top-corner;
 *  the work happens below at the composer. */
export function Header({ onNew, onHistory, showNew }: Props) {
  const t = useTheme();
  return (
    <View style={[styles.bar, { borderColor: t.border }]}>
      <View style={styles.brand}>
        <View style={[styles.mark, { backgroundColor: t.accent }]}>
          <Text style={[styles.markText, { color: t.accentText }]}>◎</Text>
        </View>
        <Text style={[styles.name, { color: t.text }]}>find your own answer</Text>
      </View>

      <View style={styles.actions}>
        {showNew && (
          <Pressable onPress={onNew} hitSlop={8} style={[styles.iconBtn, { backgroundColor: t.backgroundElement }]}>
            <Text style={[styles.iconText, { color: t.text }]}>＋</Text>
          </Pressable>
        )}
        <Pressable onPress={onHistory} hitSlop={8} style={[styles.iconBtn, { backgroundColor: t.backgroundElement }]}>
          <Text style={[styles.iconText, { color: t.text }]}>☰</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  mark: {
    width: 26,
    height: 26,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markText: { fontSize: 15, fontWeight: '800' },
  name: { fontSize: 16, fontWeight: '700', letterSpacing: -0.2 },
  actions: { flexDirection: 'row', gap: Spacing.two },
  iconBtn: {
    width: 34,
    height: 34,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: { fontSize: 18, fontWeight: '700' },
});
