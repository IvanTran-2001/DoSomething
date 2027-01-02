import { Pressable, StyleSheet } from 'react-native';
import { PaperText } from './PaperText';
import { colors, space } from './theme';

type Props = { label: string; onPress: () => void; busy?: boolean };

export function InkButton({ label, onPress, busy = false }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ busy, disabled: busy }}
      disabled={busy}
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed, busy && styles.busy]}
    >
      <PaperText variant="label" style={styles.label}>{label}</PaperText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 50, justifyContent: 'center', alignItems: 'center', padding: 12,
    borderRadius: space.sm, borderWidth: 1.5, borderColor: colors.ink,
    backgroundColor: colors.pen, boxShadow: '2px 3px 0px ' + colors.ink,
  },
  pressed: { transform: [{ translateY: 2 }], boxShadow: 'none' },
  busy: { backgroundColor: colors.muted },
  label: { color: colors.white },
});
