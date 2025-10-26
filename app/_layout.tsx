import { Stack } from "expo-router";
import { useAuthStore } from '../auth/useAuthStore';

export default function RootLayout() {
  const {user} = useAuthStore();
  return <Stack>
    <Stack.Protected guard={user != null}>
      <Stack.Screen name="(protected)" />
    </Stack.Protected>
    <Stack.Protected guard={user == null}>
      <Stack.Screen name="login" />
    </Stack.Protected>
  </Stack>;
}
