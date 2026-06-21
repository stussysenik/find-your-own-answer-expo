import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import type { Source } from '@/lib/types';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/** Numbered, horizontally-scrolling source cards — the citation targets for the
 *  [n] markers in the answer. */
export function Sources({ sources }: { sources: Source[] }) {
  const t = useTheme();
  if (sources.length === 0) return null;

  return (
    <View style={styles.block}>
      <Text style={[styles.heading, { color: t.textMuted }]}>SOURCES</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}>
        {sources.map((s, i) => (
          <Pressable
            key={`${s.url}-${i}`}
            onPress={() => s.url && Linking.openURL(s.url)}
            style={[styles.card, { backgroundColor: t.backgroundElement, borderColor: t.border }]}>
            <View style={styles.cardHead}>
              <View style={[styles.badge, { backgroundColor: t.accent }]}>
                <Text style={[styles.badgeText, { color: t.accentText }]}>{s.rank ?? i + 1}</Text>
              </View>
              <Text numberOfLines={1} style={[styles.host, { color: t.textMuted }]}>
                {hostOf(s.url)}
              </Text>
            </View>
            <Text numberOfLines={2} style={[styles.title, { color: t.text }]}>
              {s.title}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

const styles = StyleSheet.create({
  block: { gap: Spacing.two },
  heading: { fontSize: 11, fontWeight: '700', letterSpacing: 1, paddingHorizontal: Spacing.three },
  row: { gap: Spacing.two, paddingHorizontal: Spacing.three },
  card: {
    width: 168,
    padding: Spacing.three,
    borderRadius: Radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    gap: 6,
  },
  cardHead: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  badge: {
    width: 18,
    height: 18,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { fontSize: 11, fontWeight: '800' },
  host: { flex: 1, fontSize: 11 },
  title: { fontSize: 13, fontWeight: '600', lineHeight: 18 },
});
