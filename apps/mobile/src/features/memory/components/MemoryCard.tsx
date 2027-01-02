import type { Memory } from '@dosomething/domain';
import { memo } from 'react';
import { Text, View } from 'react-native';
import { styles } from '../styles';

const dateFormat = new Intl.DateTimeFormat(undefined, {
  month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
});

export const MemoryCard = memo(function MemoryCard({ memory }: { memory: Memory }) {
  return (
    <View style={styles.row}>
      <Text style={styles.note}>{memory.text}</Text>
      <Text style={styles.detail}>{dateFormat.format(new Date(memory.capturedAt))}</Text>
    </View>
  );
});
