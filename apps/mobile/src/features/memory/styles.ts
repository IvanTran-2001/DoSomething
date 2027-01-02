import { Platform, StyleSheet } from 'react-native';

const ink = '#163F36';
export const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FAF8F1' },
  fill: { flex: 1 },
  content: { padding: 22, paddingBottom: 48, maxWidth: 640, width: '100%', alignSelf: 'center' },
  brand: { flexDirection: 'row', gap: 9, alignItems: 'center' },
  sun: { width: 23, height: 15, backgroundColor: '#EE733B', borderTopLeftRadius: 16, borderTopRightRadius: 16 },
  wordmark: { color: ink, fontSize: 18, fontWeight: '800', letterSpacing: -0.6 },
  title: { color: ink, fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif', fontSize: 38, letterSpacing: -1, marginTop: 34, marginBottom: 22 },
  card: { backgroundColor: 'white', borderRadius: 20, padding: 14, borderWidth: 1, borderColor: '#DADFD4' },
  input: { fontSize: 18, color: ink, padding: 6, minHeight: 98, maxHeight: 170, textAlignVertical: 'top' },
  error: { color: '#A1321C', padding: 6 },
  button: { backgroundColor: ink, alignItems: 'center', borderRadius: 13, padding: 15, marginTop: 8 },
  pressed: { opacity: 0.8 },
  buttonText: { color: 'white', fontWeight: '700', fontSize: 17 },
  notice: { fontSize: 13, lineHeight: 19, color: '#58655E', marginTop: 12 },
  section: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 32, marginBottom: 14 },
  heading: { color: ink, fontWeight: '700', fontSize: 23 },
  count: { backgroundColor: '#E3EBDF', color: ink, paddingVertical: 3, paddingHorizontal: 9, borderRadius: 12, fontWeight: '600' },
  empty: { alignItems: 'center', paddingVertical: 32, borderWidth: 1, borderColor: '#C8D0C4', borderStyle: 'dashed', borderRadius: 16, gap: 6 },
  emptyTitle: { color: ink, fontSize: 17, fontWeight: '600' },
  detail: { color: '#58655E', fontSize: 14 },
  row: { paddingVertical: 16, borderTopWidth: 1, borderColor: '#DADFD4', gap: 8 },
  note: { color: ink, fontSize: 18, lineHeight: 25 },
});
