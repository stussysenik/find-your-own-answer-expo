import { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { FocusChips } from '@/components/focus-chips';
import { ModelPicker } from '@/components/model-picker';
import { MODELS, type FocusMode } from '@/lib/catalog';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Props = {
  focusMode: FocusMode;
  onFocusModeChange: (m: FocusMode) => void;
  modelId: string;
  onModelChange: (id: string) => void;
  onSubmit: (text: string) => void;
  busy?: boolean;
  autoFocus?: boolean;
};

/** The single input the whole app revolves around — focus chips, model pill,
 *  and send, all in the thumb zone. */
export function Composer({
  focusMode,
  onFocusModeChange,
  modelId,
  onModelChange,
  onSubmit,
  busy,
  autoFocus,
}: Props) {
  const t = useTheme();
  const [text, setText] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);

  const model = MODELS.find((m) => m.id === modelId) ?? MODELS[0];
  const canSend = text.trim().length > 0 && !busy;

  const submit = () => {
    const value = text.trim();
    if (!value || busy) return;
    setText('');
    onSubmit(value);
  };

  return (
    <View style={[styles.wrap, { backgroundColor: t.background, borderColor: t.border }]}>
      <FocusChips value={focusMode} onChange={onFocusModeChange} />

      <View style={[styles.inputRow, { backgroundColor: t.backgroundElement }]}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Ask anything…"
          placeholderTextColor={t.textMuted}
          style={[styles.input, { color: t.text }]}
          multiline
          autoFocus={autoFocus}
          onSubmitEditing={submit}
          blurOnSubmit={false}
          returnKeyType="send"
        />
        <Pressable
          onPress={submit}
          disabled={!canSend}
          style={[
            styles.send,
            { backgroundColor: canSend ? t.accent : t.backgroundSelected },
          ]}>
          {busy ? (
            <ActivityIndicator size="small" color={t.accentText} />
          ) : (
            <Text style={[styles.sendIcon, { color: canSend ? t.accentText : t.textMuted }]}>↑</Text>
          )}
        </Pressable>
      </View>

      <Pressable style={styles.modelPill} onPress={() => setPickerOpen(true)} hitSlop={8}>
        <Text style={[styles.modelDot, { color: t.accent }]}>◆</Text>
        <Text style={[styles.modelText, { color: t.textSecondary }]}>{model.label}</Text>
        <Text style={[styles.modelCaret, { color: t.textMuted }]}>⌄</Text>
      </Pressable>

      <ModelPicker
        visible={pickerOpen}
        value={modelId}
        onSelect={onModelChange}
        onClose={() => setPickerOpen(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingBottom: Spacing.two,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: Spacing.two,
    marginHorizontal: Spacing.three,
    paddingLeft: Spacing.three,
    paddingRight: Spacing.one,
    paddingVertical: Spacing.one,
    borderRadius: Radius.xl,
  },
  input: {
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
    paddingVertical: Spacing.two,
    maxHeight: 140,
  },
  send: {
    width: 38,
    height: 38,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  sendIcon: { fontSize: 20, fontWeight: '800', lineHeight: 22 },
  modelPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    alignSelf: 'flex-start',
    marginTop: Spacing.two,
    marginLeft: Spacing.four,
  },
  modelDot: { fontSize: 10 },
  modelText: { fontSize: 13, fontWeight: '600' },
  modelCaret: { fontSize: 13, marginTop: -2 },
});
