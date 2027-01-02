import { StyleSheet } from 'react-native';
import { colors, space, typography } from '../../ui/theme';

export const styles = StyleSheet.create({
  content: { padding: space.lg, paddingBottom: 48, gap: space.md },
  title: { marginTop: space.xl, marginBottom: space.lg },
  card: {
    backgroundColor: colors.white, borderWidth: 1.5, borderColor: colors.ink,
    borderRadius: 10, padding: space.md, gap: space.md,
  },
  input: {
    ...typography.body, padding: space.xs, minHeight: 96, maxHeight: 180,
    textAlignVertical: 'top', borderBottomWidth: 1, borderBottomColor: colors.rule,
  },
  notice: { marginTop: space.sm },
  section: { flexDirection: 'row', alignItems: 'center', gap: space.md, marginTop: space.xl },
  count: { color: colors.pen },
  empty: { gap: space.xs, paddingVertical: space.md },
  row: { paddingBottom: space.md, borderBottomWidth: 1, borderColor: colors.rule, gap: space.xs },
});
