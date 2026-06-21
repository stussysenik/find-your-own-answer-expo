import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useAction, useMutation, useQuery } from 'convex/react';
import { api } from '@fyoa/backend';

import { Composer } from '@/components/composer';
import { EmptyState } from '@/components/empty-state';
import { Header } from '@/components/header';
import { MessageList } from '@/components/message-list';
import { DEFAULT_MODEL, type FocusMode } from '@/lib/catalog';
import type { Message } from '@/lib/types';
import { useTheme } from '@/hooks/use-theme';

export default function HomeScreen() {
  const t = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ thread?: string }>();
  const threadId = typeof params.thread === 'string' ? params.thread : undefined;

  const [focusMode, setFocusMode] = useState<FocusMode>('all');
  const [modelId, setModelId] = useState<string>(DEFAULT_MODEL);
  const [submitting, setSubmitting] = useState(false);

  const start = useMutation(api.threads.start);
  const ask = useAction(api.search.ask);
  const messages = (useQuery(
    api.messages.listByThread,
    threadId ? { threadId: threadId as never } : 'skip',
  ) ?? []) as Message[];

  const last = messages[messages.length - 1];
  const streaming =
    last?.role === 'assistant' && (last.status === 'searching' || last.status === 'streaming');
  const busy = submitting || streaming;

  // Clear the transient "submitting" flag once the assistant turn materialises.
  useEffect(() => {
    if (last?.role === 'assistant') setSubmitting(false);
  }, [last?._id, last?.status]);

  async function submit(text: string, focus: FocusMode = focusMode) {
    if (busy) return;
    setSubmitting(true);
    setFocusMode(focus);
    try {
      // Pre-create the thread so the messages subscription is live before the
      // streaming action starts — the first answer streams token-by-token.
      const id = threadId ?? (await start({ query: text, focusMode: focus }));
      if (!threadId) router.setParams({ thread: id as string });
      // Fire-and-forget: progress is observed through the reactive query, and
      // failures land on the assistant message as status:"error".
      void ask({ threadId: id as never, query: text, focusMode: focus, modelId });
    } catch {
      setSubmitting(false);
    }
  }

  return (
    <View style={[styles.root, { backgroundColor: t.background }]}>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <Header
          showNew={!!threadId}
          onNew={() => router.setParams({ thread: undefined })}
          onHistory={() => router.push('/history')}
        />

        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={insets.top + 8}>
          {threadId ? (
            <MessageList messages={messages} />
          ) : (
            <EmptyState onPick={(text, focus) => submit(text, focus)} />
          )}

          <View style={{ paddingBottom: insets.bottom }}>
            <Composer
              focusMode={focusMode}
              onFocusModeChange={setFocusMode}
              modelId={modelId}
              onModelChange={setModelId}
              onSubmit={(text) => submit(text)}
              busy={busy}
            />
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safe: { flex: 1 },
  flex: { flex: 1 },
});
