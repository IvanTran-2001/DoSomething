import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { PaperText } from './PaperText';
import { colors } from './theme';

export function MarkedHeading({ children }: { children: string }) {
  return (
    <View style={styles.heading}>
      <View style={styles.mark} pointerEvents="none" aria-hidden>
        <Svg width="100%" height="100%" viewBox="0 0 100 12" preserveAspectRatio="none">
          <Path fill={colors.marker} d="M1 4 Q40 1 98 0 L100 8 Q60 7 0 12 Z" />
        </Svg>
      </View>
      <PaperText variant="heading" accessibilityRole="header">{children}</PaperText>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: { alignSelf: 'flex-start', flexShrink: 1 },
  mark: { position: 'absolute', bottom: 0, height: 11, left: -3, right: -4 },
});
