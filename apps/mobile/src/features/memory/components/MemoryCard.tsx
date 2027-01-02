import type { Memory } from '@dosomething/domain';
import { memo } from 'react';
import { View } from 'react-native';
import { PaperText } from '../../../ui/PaperText';
import { styles } from '../styles';

const dateFormat = new Intl.DateTimeFormat(undefined, {
  month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
});

export const MemoryCard = memo(function MemoryCard({ memory }: { memory: Memory }) {
  return (
    <View style={styles.row}>
      <PaperText selectable>{memory.text}</PaperText>
      <PaperText variant="caption">{dateFormat.format(new Date(memory.capturedAt))}</PaperText>
    </View>
  );
});
