// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, initializeAuth, getReactNativePersistence } from "firebase/auth";
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { getDatabase } from "firebase/database";  

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBVCIk-T_l7RJUM331hgCX7FUmqqzgMwoY",
  authDomain: "aautonoma-amii.firebaseapp.com",
  projectId: "aautonoma-amii",
  storageBucket: "aautonoma-amii.firebasestorage.app",
  messagingSenderId: "983327813432",
  appId: "1:983327813432:web:a35d95082c0aa7c1005bcd",
  databaseURL:"https://aautonoma-amii-default-rtdb.firebaseio.com/"
};

// Initialize Firebase
const firebase = initializeApp(firebaseConfig);

//sd
export const auth = initializeAuth(firebase, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

export const dbRealtime = getDatabase(firebase);

