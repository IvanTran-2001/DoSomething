import type { Memory } from '@dosomething/domain';
import { useRef } from 'react';
import { FlatList, View } from 'react-native';
import { Wordmark } from '../../ui/Wordmark';
import { InkButton } from '../../ui/InkButton';
import { MarkedHeading } from '../../ui/MarkedHeading';
import { PaperPage } from '../../ui/PaperPage';
import { PaperText } from '../../ui/PaperText';
import { CaptureForm } from './components/CaptureForm';
import { MemoryCard } from './components/MemoryCard';
import { useMemories } from './hooks/useMemories';
import { styles } from './styles';

export function MemoryScreen() {
  const { memories, capture, status, retry } = useMemories();
  const list = useRef<FlatList<Memory>>(null);

  async function save(text: string) {
    await capture(text);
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
        data={memories}
        renderItem={({ item }) => <MemoryCard memory={item} />}
        ListHeaderComponent={
          <View>
            <Wordmark />
            <PaperText accessibilityRole="header" variant="title" style={styles.title}>What would you like to try?</PaperText>
            <CaptureForm onSave={save} />
            <PaperText variant="caption" style={styles.notice}>Saved on this device.</PaperText>
            <View style={styles.section}>
              <MarkedHeading>Memories</MarkedHeading>
              <PaperText accessibilityLiveRegion="polite" style={styles.count}>{memories.length}</PaperText>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <PaperText variant="label">No memories yet</PaperText>
            <PaperText variant="caption">Add an idea or paste a link above.</PaperText>
          </View>
        }
      />
    </PaperPage>
  );
}
