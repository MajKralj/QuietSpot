import { Stack } from 'expo-router';
import { colors } from '../theme';

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: '#ffffff',
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Domov' }} />
      <Stack.Screen name="podrobnosti" options={{ title: 'Podrobnosti' }} />
    </Stack>
  );
}