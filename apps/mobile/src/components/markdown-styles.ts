import { StyleSheet } from 'react-native';

import { Fonts, Radius, type Theme } from '@/constants/theme';

/** Maps react-native-markdown-display element keys to themed styles. */
export function markdownStyles(t: Theme) {
  return StyleSheet.create({
    body: { color: t.text, fontSize: 16, lineHeight: 25 },
    heading1: { color: t.text, fontSize: 22, fontWeight: '700', marginTop: 14, marginBottom: 6 },
    heading2: { color: t.text, fontSize: 19, fontWeight: '700', marginTop: 12, marginBottom: 6 },
    heading3: { color: t.text, fontSize: 17, fontWeight: '700', marginTop: 10, marginBottom: 4 },
    paragraph: { marginTop: 0, marginBottom: 12, color: t.text },
    strong: { fontWeight: '700', color: t.text },
    em: { fontStyle: 'italic' },
    link: { color: t.link, textDecorationLine: 'underline' },
    bullet_list: { marginBottom: 8 },
    ordered_list: { marginBottom: 8 },
    list_item: { marginBottom: 4 },
    code_inline: {
      color: t.accent,
      backgroundColor: t.backgroundElement,
      fontFamily: Fonts.mono,
      fontSize: 14,
      borderRadius: 5,
      paddingHorizontal: 4,
    },
    fence: {
      backgroundColor: t.backgroundElement,
      borderColor: t.border,
      borderWidth: StyleSheet.hairlineWidth,
      borderRadius: Radius.sm,
      padding: 12,
      color: t.text,
      fontFamily: Fonts.mono,
      fontSize: 13,
    },
    code_block: {
      backgroundColor: t.backgroundElement,
      borderRadius: Radius.sm,
      padding: 12,
      color: t.text,
      fontFamily: Fonts.mono,
      fontSize: 13,
    },
    blockquote: {
      backgroundColor: t.backgroundElement,
      borderLeftColor: t.accent,
      borderLeftWidth: 3,
      paddingHorizontal: 12,
      paddingVertical: 4,
      borderRadius: 4,
    },
    hr: { backgroundColor: t.border, height: StyleSheet.hairlineWidth, marginVertical: 12 },
    table: { borderColor: t.border, borderWidth: StyleSheet.hairlineWidth, borderRadius: Radius.sm },
    th: { padding: 6, color: t.text, fontWeight: '700' },
    td: { padding: 6, color: t.text, borderColor: t.border },
  });
}
