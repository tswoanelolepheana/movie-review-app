import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, signOut } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA0XRlZEMcuq30EvoSk2PRuZnQwxMZQ460",
  authDomain: "tswanelo-f4e78.firebaseapp.com",
  projectId: "tswanelo-f4e78",
  storageBucket: "tswanelo-f4e78.firebasestorage.app",
  messagingSenderId: "175706655719",
  appId: "1:175706655719:web:3c0b437cc2e5ac8c5a8b42"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export { signOut };
