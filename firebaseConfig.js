// Import the functions you need from the SDKs you need
import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from 'firebase/auth';


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCzgcD3Vr4KabVtWDe8Z7HKWzOB3UWOtiM",
  authDomain: "unimart-yousuf.firebaseapp.com",
  projectId: "unimart-yousuf",
  storageBucket: "unimart-yousuf.firebasestorage.app",
  messagingSenderId: "956364510983",
  appId: "1:956364510983:web:29c777f6caf8cfb62217a2",
  measurementId: "G-KEFFRHYMTE"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
 });
