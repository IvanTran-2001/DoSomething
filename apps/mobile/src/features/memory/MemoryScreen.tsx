import type { Memory } from '@dosomething/domain';
import { useRef } from 'react';
import { Button, FlatList, KeyboardAvoidingView, Platform, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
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
      <SafeAreaView style={styles.page}>
        <View style={styles.content}>
          {status === 'loading' ? (
            <Text style={styles.detail}>Loading memories…</Text>
          ) : (
            <>
              <Text accessibilityRole="alert" style={styles.error}>Couldn’t load your memories.</Text>
              <Button title="Try again" onPress={retry} />
            </>
          )}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.page}>
      <KeyboardAvoidingView style={styles.fill} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <FlatList
          ref={list}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          data={memories}
          renderItem={({ item }) => <MemoryCard memory={item} />}
          ListHeaderComponent={
            <View>
              <View style={styles.brand}>
                <View style={styles.sun} />
                <Text style={styles.wordmark}>DoSomething</Text>
              </View>
              <Text accessibilityRole="header" style={styles.title}>What would you like to try?</Text>
              <CaptureForm onSave={save} />
              <Text style={styles.notice}>Saved on this device.</Text>
              <View style={styles.section}>
                <Text accessibilityRole="header" style={styles.heading}>Memories</Text>
                <Text accessibilityLiveRegion="polite" style={styles.count}>{memories.length}</Text>
              </View>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>No memories yet</Text>
              <Text style={styles.detail}>Add an idea or paste a link above.</Text>
            </View>
          }
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
