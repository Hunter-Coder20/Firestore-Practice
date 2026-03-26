import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDQQo1TCNtDfEcZmSlxjGtudptheXrBbd8",
  authDomain: "fir-course-c89a6.firebaseapp.com",
  projectId: "fir-course-c89a6",
  storageBucket: "fir-course-c89a6.firebasestorage.app",
  messagingSenderId: "343266764388",
  appId: "1:343266764388:web:227325256bef8cf58ba171"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth();
export const db = getFirestore()