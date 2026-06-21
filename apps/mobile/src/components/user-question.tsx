import { StyleSheet, Text, View } from 'react-native';

import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/** A user turn, styled as a prominent question heading (Perplexica-style) so
 *  the answer reads as a response to it — not a chat bubble back-and-forth. */
export function UserQuestion({ text }: { text: string }) {
  const t = useTheme();
  return (
    <View style={styles.wrap}>
      <Text style={[styles.text, { color: t.text }]}>{text}</Text>
      <View style={[styles.rule, { backgroundColor: t.border }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: Spacing.three, paddingTop: Spacing.four, gap: Spacing.two },
  text: { fontSize: 23, fontWeight: '700', lineHeight: 30, letterSpacing: -0.3 },
  rule: { height: StyleSheet.hairlineWidth, marginTop: Spacing.one },
});
