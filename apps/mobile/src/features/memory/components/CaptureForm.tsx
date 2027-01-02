import { useRef, useState } from 'react';
import { Keyboard, Pressable, Text, TextInput, View } from 'react-native';
import { styles } from '../styles';

export function CaptureForm({ onSave }: { onSave: (text: string) => Promise<void> }) {
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const pending = useRef(false);
  const input = useRef<React.ComponentRef<typeof TextInput>>(null);

  async function submit() {
    if (pending.current) return;
    if (!draft.trim()) {
      setError('Write an idea or paste a link first.');
      input.current?.focus();
      return;
    }
    pending.current = true;
    setSaving(true);
    setError('');
    try {
      await onSave(draft);
      setDraft('');
      Keyboard.dismiss();
    } catch {
      setError('Couldn’t save this memory. Try again.');
    } finally {
      pending.current = false;
      setSaving(false);
    }
  }

  return (
    <View style={styles.card}>
      <TextInput
        ref={input}
        accessibilityLabel="Idea or link to remember"
        editable={!saving}
        multiline
        style={styles.input}
        placeholder="Try a pottery class…"
        placeholderTextColor="#727771"
        value={draft}
        onChangeText={text => {
          setDraft(text);
          setError('');
        }}
      />
      {!!error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
      <Pressable
        accessibilityRole="button"
        disabled={saving}
        onPress={submit}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={styles.buttonText}>{saving ? 'Saving…' : 'Remember'}</Text>
      </Pressable>
    </View>
  );
}
