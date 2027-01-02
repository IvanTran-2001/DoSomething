import type { Memory } from '@dosomething/domain';
import { memo } from 'react';
import { Pressable, View } from 'react-native';
import { PaperText } from '../../../ui/PaperText';
import { firstLink } from '../links';
import { LinkCard } from './LinkCard';
import { styles } from '../styles';

const dateFormat = new Intl.DateTimeFormat(undefined, {
  month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
});

type Props = {
  memory: Memory;
  onEdit: (memory: Memory) => void;
  onPreview: (memory: Memory, url: URL) => Promise<void>;
};

export const MemoryCard = memo(function MemoryCard({ memory, onEdit, onPreview }: Props) {
  const url = firstLink(memory.text);
  return (
    <View style={styles.row}>
      <PaperText selectable>{memory.text}</PaperText>
      {url && <LinkCard key={memory.text} memory={memory} url={url} onLoad={onPreview} />}
      <View style={styles.actions}>
        <PaperText variant="caption">{dateFormat.format(new Date(memory.capturedAt))}</PaperText>
        <Pressable accessibilityRole="button" accessibilityLabel={`Edit or delete ${memory.text}`}
          style={styles.action} onPress={() => onEdit(memory)}>
          <PaperText variant="label" style={styles.count}>Edit</PaperText>
        </Pressable>
      </View>
    </View>
  );
});
