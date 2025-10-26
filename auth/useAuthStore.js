// ...existing code...
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { GoogleAuthProvider, signInWithCredential } from 'firebase/auth';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { auth } from '../firebaseConfig';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      clearUser: () => set({ user: null }),

      signInWithGoogleNative: async () => {
        try {
          GoogleSignin.configure({
            webClientId: '956364510983-kmitlnagte8ulfvepbeo30r5anqvn0ec.apps.googleusercontent.com',
            offlineAccess: false,
          });

          await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
          const userInfo = await GoogleSignin.signIn();
          console.log('Google signIn userInfo:', userInfo);

          // prefer idToken from userInfo, fallback to getTokens()
          let idToken = userInfo?.idToken;
          if (!idToken) {
            try {
              const tokens = await GoogleSignin.getTokens();
              console.log('Google tokens fallback:', tokens);
              idToken = tokens?.idToken;
            } catch (tErr) {
              console.warn('getTokens failed:', tErr?.message || tErr);
            }
          }

          if (!idToken) {
            console.warn('Google sign-in failed: No idToken returned');
            return { success: false, error: 'No idToken returned', userInfo };
          }

          const credential = GoogleAuthProvider.credential(idToken);
          const userCredential = await signInWithCredential(auth, credential);

          const user = {
            uid: userCredential.user.uid,
            email: userCredential.user.email,
            displayName: userCredential.user.displayName,
            photoURL: userCredential.user.photoURL,
          };
          set({ user });
          return { success: true, user };
        } catch (err) {
          console.warn('Google sign-in error:', err?.message || String(err));
          return { success: false, error: err?.message || String(err) };
        }
      },

      signOutGoogle: async () => {
        try {
          await GoogleSignin.signOut();
          await auth.signOut();
          set({ user: null });
          return { success: true };
        } catch (err) {
          return { success: false, error: err?.message || String(err) };
        }
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
// ...existing code...