import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { MemoryScreen } from './src/features/memory/MemoryScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <MemoryScreen />
    </SafeAreaProvider>
  );
}
