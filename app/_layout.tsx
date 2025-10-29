import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { Stack } from "expo-router";
import { useEffect } from "react";
import { useAuthStore } from '../store/auth/useAuthStore';

const webClientId = process.env.WEB_CLIENT_ID;

export default function RootLayout() {
  const {firebaseUser,isOnboarded} = useAuthStore();
  const user = firebaseUser;

   useEffect(() => {
  
    GoogleSignin.configure({
      webClientId: webClientId,
      offlineAccess: false,
      });
    }, []);

  return <Stack>
    <Stack.Protected guard={user != null && isOnboarded}>
      <Stack.Screen name="(protected)" />
    </Stack.Protected>
    <Stack.Protected guard={user != null && !isOnboarded}>
      <Stack.Screen name="(onboarding)" />
    </Stack.Protected>
    <Stack.Protected guard={user == null}>
      <Stack.Screen name="login" />
    </Stack.Protected>
  </Stack>;
}
