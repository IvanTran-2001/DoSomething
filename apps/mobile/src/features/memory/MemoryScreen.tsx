import type { Memory } from '@dosomething/domain';
import { useRef, useState } from 'react';
import { FlatList, Modal, Pressable, ScrollView, TextInput, View } from 'react-native';
import { Wordmark } from '../../ui/Wordmark';
import { InkButton } from '../../ui/InkButton';
import { MarkedHeading } from '../../ui/MarkedHeading';
import { PaperPage } from '../../ui/PaperPage';
import { PaperText } from '../../ui/PaperText';
import { MemoryForm } from './components/MemoryForm';
import { MemoryCard } from './components/MemoryCard';
import { useMemories } from './hooks/useMemories';
import { colors } from '../../ui/theme';
import { searchMemories } from './search';
import { styles } from './styles';

export function MemoryScreen() {
  const { memories, capture, edit, remove, previewLink, status, retry } = useMemories();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Memory | null>(null);
  const results = searchMemories(memories, query);
  const list = useRef<FlatList<Memory>>(null);

  async function save(text: string) {
    await capture(text);
    setQuery('');
    list.current?.scrollToOffset({ offset: 0 });
  }

  if (status !== 'ready') {
    return (
      <PaperPage>
        <View style={styles.content}>
          {status === 'loading' ? (
            <PaperText variant="caption">Loading memories…</PaperText>
          ) : (
            <>
              <PaperText accessibilityRole="alert" variant="error">Couldn’t load your memories.</PaperText>
              <InkButton label="Try again" onPress={retry} />
            </>
          )}
        </View>
      </PaperPage>
    );
  }

  return (
    <PaperPage>
      <FlatList
        ref={list}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        data={results}
        renderItem={({ item }) => <MemoryCard memory={item} onEdit={setSelected} onPreview={previewLink} />}
        ListHeaderComponent={
          <View>
            <Wordmark />
            <PaperText accessibilityRole="header" variant="title" style={styles.title}>What would you like to try?</PaperText>
            <MemoryForm onSave={save} />
            <PaperText variant="caption" style={styles.notice}>Saved on this device.</PaperText>
            <View style={styles.section}>
              <MarkedHeading>Memories</MarkedHeading>
              <PaperText accessibilityLiveRegion="polite" style={styles.count}>{results.length}</PaperText>
            </View>
            <View style={styles.actions}>
              <TextInput
                accessibilityLabel="Search memories"
                style={styles.search}
                placeholder="Search memories"
                placeholderTextColor={colors.muted}
                autoCorrect={false}
                value={query}
                onChangeText={setQuery}
              />
              {!!query && (
                <Pressable accessibilityRole="button" accessibilityLabel="Clear search"
                  style={styles.action} onPress={() => setQuery('')}>
                  <PaperText variant="caption" style={styles.count}>Clear</PaperText>
                </Pressable>
              )}
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <PaperText variant="label">{query.trim() ? 'No matching memories' : 'No memories yet'}</PaperText>
            <PaperText variant="caption">{query.trim() ? 'Try another search.' : 'Add an idea or paste a link above.'}</PaperText>
          </View>
        }
      />
      {selected && (
        <Modal animationType="slide" onRequestClose={() => setSelected(null)}>
          <PaperPage>
            <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
              <MarkedHeading>Edit memory</MarkedHeading>
              <MemoryForm
                onSave={async text => {
                  await edit(selected.id, text);
                  setSelected(null);
                }}
                editing={{
                  text: selected.text,
                  cancel: () => setSelected(null),
                  remove: async () => {
                    await remove(selected.id);
                    setSelected(null);
                  },
                }}
              />
            </ScrollView>
          </PaperPage>
        </Modal>
      )}
    </PaperPage>
  );
}
