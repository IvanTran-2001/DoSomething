import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { PaperText } from './PaperText';
import { colors, space } from './theme';

export function Wordmark() {
  return (
    <View style={styles.brand}>
      <Svg width={26} height={26} viewBox="0 0 26 26" aria-hidden>
        <Path d="M3 22l2-7L18 2l5 5-13 13zM5 15l5 5M15 5l5 5M3 24q11-2 21-1"
          fill="none" stroke={colors.pen} strokeWidth={1.9} strokeLinejoin="round" />
      </Svg>
      <PaperText variant="label" style={styles.wordmark}>DoSomething</PaperText>
    </View>
  );
}

const styles = StyleSheet.create({
  brand: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  wordmark: { color: colors.pen, letterSpacing: -0.5, flexShrink: 1 },
});
