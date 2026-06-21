import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Markdown from 'react-native-markdown-display';

import { Sources } from '@/components/sources';
import { ThinkingDots } from '@/components/thinking-dots';
import { markdownStyles } from '@/components/markdown-styles';
import type { Message } from '@/lib/types';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/** Renders one assistant turn: status → sources → streamed markdown. */
export function Answer({ message }: { message: Message }) {
  const t = useTheme();
  const md = useMemo(() => markdownStyles(t), [t]);

  const { status, content, sources, error } = message;
  const streaming = status === 'streaming';

  return (
    <View style={styles.wrap}>
      {status === 'searching' && <ThinkingDots label="Searching the web" />}

      {sources && sources.length > 0 && <Sources sources={sources} />}

      {error ? (
        <View style={[styles.errorBox, { backgroundColor: t.backgroundElement, borderColor: t.danger }]}>
          <Text style={[styles.errorTitle, { color: t.danger }]}>Couldn’t answer</Text>
          <Text style={[styles.errorBody, { color: t.textSecondary }]}>{error}</Text>
        </View>
      ) : content.length > 0 ? (
        <View style={styles.body}>
          <Markdown style={md}>{content}</Markdown>
          {streaming && <Text style={[styles.cursor, { color: t.accent }]}>▍</Text>}
        </View>
      ) : status === 'streaming' ? (
        <View style={styles.body}>
          <ThinkingDots label="Thinking" />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: Spacing.three, paddingVertical: Spacing.two },
  body: { paddingHorizontal: Spacing.three },
  cursor: { fontSize: 16, marginTop: -8 },
  errorBox: {
    marginHorizontal: Spacing.three,
    padding: Spacing.three,
    borderRadius: Radius.md,
    borderWidth: 1,
    gap: 4,
  },
  errorTitle: { fontSize: 15, fontWeight: '700' },
  errorBody: { fontSize: 14, lineHeight: 20 },
});
