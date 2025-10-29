import React from 'react';
import { Button, Image, StyleSheet, Text, View } from "react-native";
import "../global.css";
import { useAuthStore } from '../store/auth/useAuthStore';

export default function Login() {
  const { firebaseUser, signInWithGoogleNative, signOutGoogle } = useAuthStore();
  const user = firebaseUser
  const webClientId = process.env.WEB_CLIENT_ID;

  const onSignIn = async () => {
    const res = await signInWithGoogleNative();
    if (!res.success) console.warn('Google sign-in failed:', res.error);
  };

  const onSignOut = async () => {
    const res = await signOutGoogle();
    if (!res.success) console.warn('Sign out failed:', res.error);
  };

  return (
    <View style={styles.container}>
      {user ? (
        <>
          {user.photoURL ? <Image source={{ uri: user.photoURL }} style={styles.avatar} /> : null}
          <Text style={styles.text}>Hello, {user.displayName || user.email}</Text>
          <Button title="Sign out" onPress={onSignOut} />
        </>
      ) : (
        <>
          <Text style={styles.text}>Not signed in</Text>
          <Button title="Sign in with Google" onPress={onSignIn} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
  text: { fontSize: 16, marginVertical: 12 },
  avatar: { width: 80, height: 80, borderRadius: 40, marginBottom: 8 },
});
