import { Pressable, StyleSheet, Text, View } from 'react-native';

import { SUGGESTIONS, type FocusMode } from '@/lib/catalog';
import { MaxContentWidth, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/** Shown before the first question. Suggestions are one-tap shortcuts that
 *  submit immediately — asking is never more than a thumb away. */
export function EmptyState({ onPick }: { onPick: (text: string, focus: FocusMode) => void }) {
  const t = useTheme();
  return (
    <View style={styles.wrap}>
      <View style={styles.column}>
        <Text style={[styles.kicker, { color: t.accent }]}>find your own</Text>
        <Text style={[styles.title, { color: t.text }]}>answer</Text>
        <Text style={[styles.subtitle, { color: t.textSecondary }]}>
          Ask anything. Get a sourced, cited answer — searched live and streamed back.
        </Text>

        <View style={styles.suggestions}>
          {SUGGESTIONS.map((s) => (
            <Pressable
              key={s.text}
              onPress={() => onPick(s.text, s.focus)}
              style={[styles.card, { backgroundColor: t.backgroundElement, borderColor: t.border }]}>
              <Text style={styles.glyph}>{s.glyph}</Text>
              <Text style={[styles.cardText, { color: t.text }]}>{s.text}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: Spacing.four },
  column: { width: '100%', maxWidth: MaxContentWidth, gap: 2 },
  kicker: { fontSize: 18, fontWeight: '700', letterSpacing: 0.5 },
  title: { fontSize: 52, fontWeight: '800', letterSpacing: -1.5, lineHeight: 56 },
  subtitle: { fontSize: 16, lineHeight: 23, marginTop: Spacing.two, marginBottom: Spacing.four },
  suggestions: { gap: Spacing.two },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    padding: Spacing.three,
    borderRadius: Radius.md,
    borderWidth: StyleSheet.hairlineWidth,
  },
  glyph: { fontSize: 20 },
  cardText: { flex: 1, fontSize: 15, fontWeight: '500', lineHeight: 20 },
});
