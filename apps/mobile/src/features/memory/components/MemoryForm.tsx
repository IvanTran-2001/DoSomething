import { useRef, useState } from 'react';
import { Alert, Keyboard, Pressable, TextInput, View } from 'react-native';
import { InkButton } from '../../../ui/InkButton';
import { PaperText } from '../../../ui/PaperText';
import { colors } from '../../../ui/theme';
import { styles } from '../styles';

type Props = {
  onSave: (text: string) => Promise<void>;
  editing?: { text: string; cancel: () => void; remove: () => Promise<void> };
};

export function MemoryForm({ onSave, editing }: Props) {
  const [draft, setDraft] = useState(editing?.text ?? '');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const pending = useRef(false);
  const input = useRef<React.ComponentRef<typeof TextInput>>(null);

  async function submit(deleting = false) {
    if (pending.current) return;
    if (!deleting && !draft.trim()) {
      setError('Write an idea or paste a link first.');
      input.current?.focus();
      return;
    }
    pending.current = true;
    setSaving(true);
    setError('');
    try {
      if (deleting && editing) await editing.remove();
      else await onSave(draft);
      setDraft('');
      Keyboard.dismiss();
    } catch {
      setError(deleting ? 'Couldn’t delete this memory. Try again.' : 'Couldn’t save this memory. Try again.');
    } finally {
      pending.current = false;
      setSaving(false);
    }
  }

  function confirmDelete() {
    Alert.alert('Delete this memory?', 'This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => void submit(true) },
    ]);
  }

  return (
    <View style={styles.card}>
      <TextInput
        ref={input}
        accessibilityLabel={editing ? 'Edit memory' : 'Idea or link to remember'}
        editable={!saving}
        multiline
        style={styles.input}
        placeholder="Try a pottery class…"
        placeholderTextColor={colors.muted}
        selectionColor={colors.pen}
        value={draft}
        onChangeText={text => {
          setDraft(text);
          setError('');
        }}
      />
      {!!error && <PaperText accessibilityRole="alert" variant="error">{error}</PaperText>}
      <InkButton label={saving ? 'Working…' : editing ? 'Save changes' : 'Remember'}
        busy={saving} onPress={() => void submit()} />
      {editing && (
        <View style={styles.actions}>
          <Pressable accessibilityRole="button" style={styles.action} disabled={saving} onPress={editing.cancel}>
            <PaperText variant="label">Cancel</PaperText>
          </Pressable>
          <Pressable accessibilityRole="button" style={styles.action} disabled={saving} onPress={confirmDelete}>
            <PaperText variant="error">Delete memory</PaperText>
          </Pressable>
        </View>
      )}
    </View>
  );
}
