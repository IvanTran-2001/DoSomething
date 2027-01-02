import type { Memory } from '@dosomething/domain';
import { useState } from 'react';
import { Image, Linking, Pressable, View } from 'react-native';
import { PaperText } from '../../../ui/PaperText';
import { canPreview } from '../links';
import { styles } from '../styles';

type Props = {
  url: URL;
  memory: Memory;
  onLoad: (memory: Memory, url: URL) => Promise<void>;
};

export function LinkCard({ url, memory, onLoad }: Props) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [showImage, setShowImage] = useState(false);
  const preview = memory.preview;

  async function load() {
    setBusy(true);
    setError('');
    try {
      await onLoad(memory, url);
    } catch {
      setError('Preview unavailable. Your note is still saved.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={styles.preview}>
      <Pressable accessibilityRole="link" accessibilityLabel={`Open ${url.hostname}`}
        style={styles.action} onPress={() => Linking.openURL(url.href).catch(() => setError('Couldn’t open link.'))}>
        <PaperText variant="label" style={styles.count}>{url.hostname} ↗</PaperText>
      </Pressable>
      {!!preview?.title && <PaperText variant="label" numberOfLines={3}>{preview.title}</PaperText>}
      {!!preview?.description && <PaperText variant="caption" numberOfLines={4}>{preview.description}</PaperText>}
      {preview?.imageUrl && (showImage ? (
        <Image source={{ uri: preview.imageUrl }} style={styles.thumbnail} accessibilityLabel="Page thumbnail"
          onError={() => { setShowImage(false); setError('Thumbnail unavailable.'); }} />
      ) : (
        <Pressable accessibilityRole="button" style={styles.action}
          onPress={() => { setError(''); setShowImage(true); }}>
          <PaperText variant="caption" style={styles.count}>Show image from {new URL(preview.imageUrl).hostname}</PaperText>
        </Pressable>
      ))}
      {!preview && canPreview(url) && (
        <Pressable accessibilityRole="button" style={styles.action} disabled={busy}
          accessibilityState={{ busy }} onPress={load}>
          <PaperText variant="caption" style={styles.count}>
            {busy ? 'Loading preview…' : error ? 'Retry preview' : 'Load preview from site'}
          </PaperText>
        </Pressable>
      )}
      {!!error && <PaperText variant="error" accessibilityRole="alert">{error}</PaperText>}
    </View>
  );
}
