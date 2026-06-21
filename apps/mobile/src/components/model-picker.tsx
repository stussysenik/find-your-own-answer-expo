import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { MODELS } from '@/lib/catalog';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Props = {
  visible: boolean;
  value: string;
  onSelect: (modelId: string) => void;
  onClose: () => void;
};

/** A lightweight bottom sheet for picking the NVIDIA NIM model. Rendered as a
 *  tap-to-dismiss overlay so it never takes the user off the answer surface. */
export function ModelPicker({ visible, value, onSelect, onClose }: Props) {
  const t = useTheme();

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable
          style={[styles.sheet, { backgroundColor: t.background, borderColor: t.border }]}
          onPress={(e) => e.stopPropagation()}>
          <View style={styles.handle} />
          <Text style={[styles.title, { color: t.text }]}>Model</Text>
          <Text style={[styles.subtitle, { color: t.textSecondary }]}>
            Open-weight models on NVIDIA NIM
          </Text>
          {MODELS.map((m) => {
            const active = m.id === value;
            return (
              <Pressable
                key={m.id}
                onPress={() => {
                  onSelect(m.id);
                  onClose();
                }}
                style={[
                  styles.option,
                  { borderColor: active ? t.accent : t.border, backgroundColor: active ? t.accentSoft : 'transparent' },
                ]}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.optionLabel, { color: t.text }]}>{m.label}</Text>
                  <Text style={[styles.optionBlurb, { color: t.textSecondary }]}>{m.blurb}</Text>
                </View>
                {active && <Text style={[styles.check, { color: t.accent }]}>✓</Text>}
              </Pressable>
            );
          })}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.five,
    gap: Spacing.two,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(128,128,128,0.4)',
    marginBottom: Spacing.two,
  },
  title: { fontSize: 20, fontWeight: '700' },
  subtitle: { fontSize: 13, marginBottom: Spacing.two },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    padding: Spacing.three,
    borderRadius: Radius.md,
    borderWidth: 1.5,
  },
  optionLabel: { fontSize: 16, fontWeight: '600' },
  optionBlurb: { fontSize: 13, marginTop: 2 },
  check: { fontSize: 18, fontWeight: '700' },
});
