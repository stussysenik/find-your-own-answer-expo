import { useMemo } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useMutation, useQuery } from 'convex/react';
import { api } from '@fyoa/backend';

import { FOCUS_MODES, type FocusMode } from '@/lib/catalog';
import type { Thread } from '@/lib/types';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function HistoryScreen() {
  const t = useTheme();
  const router = useRouter();
  const threads = (useQuery(api.threads.list, {}) ?? []) as Thread[];
  const remove = useMutation(api.threads.remove);

  const open = (id: string) => router.replace({ pathname: '/', params: { thread: id } });

  const confirmDelete = (thread: Thread) =>
    Alert.alert('Delete thread?', thread.title, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => void remove({ threadId: thread._id as never }),
      },
    ]);

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: t.background }]}>
      <View style={[styles.header, { borderColor: t.border }]}>
        <Text style={[styles.title, { color: t.text }]}>History</Text>
        <Pressable onPress={() => router.back()} hitSlop={8} style={[styles.close, { backgroundColor: t.backgroundElement }]}>
          <Text style={[styles.closeText, { color: t.text }]}>✕</Text>
        </Pressable>
      </View>

      <FlatList
        data={threads}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: t.textMuted }]}>
            No threads yet. Ask something to get started.
          </Text>
        }
        renderItem={({ item }) => (
          <Pressable
            onPress={() => open(item._id)}
            onLongPress={() => confirmDelete(item)}
            style={[styles.row, { backgroundColor: t.backgroundElement, borderColor: t.border }]}>
            <Text style={styles.glyph}>{glyphFor(item.focusMode)}</Text>
            <View style={styles.rowText}>
              <Text numberOfLines={1} style={[styles.rowTitle, { color: t.text }]}>
                {item.title}
              </Text>
              <Text style={[styles.rowMeta, { color: t.textMuted }]}>{timeAgo(item.updatedAt)}</Text>
            </View>
            <Pressable onPress={() => confirmDelete(item)} hitSlop={10}>
              <Text style={[styles.delete, { color: t.textMuted }]}>✕</Text>
            </Pressable>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

function glyphFor(focus: string): string {
  return FOCUS_MODES.find((m) => m.id === (focus as FocusMode))?.glyph ?? '🌐';
}

function timeAgo(ms: number): string {
  const diff = Date.now() - ms;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  title: { fontSize: 22, fontWeight: '800', letterSpacing: -0.5 },
  close: { width: 32, height: 32, borderRadius: Radius.pill, alignItems: 'center', justifyContent: 'center' },
  closeText: { fontSize: 15, fontWeight: '700' },
  list: { padding: Spacing.three, gap: Spacing.two },
  empty: { textAlign: 'center', marginTop: Spacing.six, fontSize: 15 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    padding: Spacing.three,
    borderRadius: Radius.md,
    borderWidth: StyleSheet.hairlineWidth,
  },
  glyph: { fontSize: 20 },
  rowText: { flex: 1, gap: 2 },
  rowTitle: { fontSize: 15, fontWeight: '600' },
  rowMeta: { fontSize: 12 },
  delete: { fontSize: 14, paddingHorizontal: 4 },
});
