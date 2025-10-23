import {initializeApp} from '@firebase/app';
import {getFirestore} from '@firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyAPKccyalakXxKcipZTcN6XjRSmdE880QU",
  authDomain: "mycontact-reactnative-nandika.firebaseapp.com",
  projectId: "mycontact-reactnative-nandika",
  storageBucket: "mycontact-reactnative-nandika.firebasestorage.app",
  messagingSenderId: "619775549080",
  appId: "1:619775549080:web:ac10d1e85a25ee6e027aed",
  measurementId: "G-WF13ETV31W"
};

export const app = initializeApp(firebaseConfig)
//export const db = getFirestore(app)