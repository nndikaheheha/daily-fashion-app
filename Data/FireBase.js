// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from "@firebase/app";
import { getFirestore} from "@firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBSxFQ_tAKcQtCKDaI_A0zHQJcvg1mdO0M",
  authDomain: "dailyfashion-79c35.firebaseapp.com",
  projectId: "dailyfashion-79c35",
  storageBucket: "dailyfashion-79c35.firebasestorage.app",
  messagingSenderId: "313291654293",
  appId: "1:313291654293:web:31cc4560d5c8be41a4c79c"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];
export const db = getFirestore(app)