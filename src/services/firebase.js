import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDNmTi7CI8oLLqH1GfVwLnPywwdGT4oEjQ",
  authDomain: "bucket-list-f32a5.firebaseapp.com",
  projectId: "bucket-list-f32a5",
  storageBucket: "bucket-list-f32a5.firebasestorage.app",
  messagingSenderId: "925617966993",
  appId: "1:925617966993:web:246c165d4982f6f12a5430",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);