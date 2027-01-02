import { Text, type TextProps } from 'react-native';
import { typography } from './theme';

type Props = TextProps & { variant?: keyof typeof typography };

export function PaperText({ variant = 'body', style, ...props }: Props) {
  return <Text {...props} style={[typography[variant], style]} />;
}
