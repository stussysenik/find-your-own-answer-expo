import { useRef } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { Answer } from '@/components/answer';
import { UserQuestion } from '@/components/user-question';
import type { Message } from '@/lib/types';
import { MaxContentWidth, Spacing } from '@/constants/theme';

/** The reactive answer surface. One scroll view holds the whole conversation;
 *  it follows streaming output so the newest tokens stay in view. */
export function MessageList({ messages }: { messages: Message[] }) {
  const ref = useRef<ScrollView>(null);

  return (
    <ScrollView
      ref={ref}
      style={styles.scroll}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="interactive"
      onContentSizeChange={() => ref.current?.scrollToEnd({ animated: true })}>
      <View style={styles.column}>
        {messages.map((m) =>
          m.role === 'user' ? (
            <UserQuestion key={m._id} text={m.content} />
          ) : (
            <Answer key={m._id} message={m} />
          ),
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingBottom: Spacing.five, alignItems: 'center' },
  column: { width: '100%', maxWidth: MaxContentWidth },
});
