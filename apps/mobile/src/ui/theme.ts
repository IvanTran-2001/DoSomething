import { StyleSheet } from 'react-native';

export const colors = {
  paper: '#FFFDF8',
  ink: '#121723',
  pen: '#2949EC',
  muted: '#495466',
  rule: '#DCE0E8',
  marker: '#FFE08C',
  error: '#A12A20',
  white: '#FFFFFF',
};

export const space = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };

// Native system fonts keep platform text scaling and glyph fallback.
export const typography = StyleSheet.create({
  title: { fontSize: 35, fontWeight: '800', letterSpacing: -1.3, color: colors.ink },
  heading: { fontSize: 22, fontWeight: '700', letterSpacing: -0.6, color: colors.ink },
  body: { fontSize: 18, lineHeight: 26, color: colors.ink },
  caption: { fontSize: 14, lineHeight: 20, color: colors.muted },
  label: { fontSize: 17, fontWeight: '700', color: colors.ink },
  error: { fontSize: 15, color: colors.error },
});
