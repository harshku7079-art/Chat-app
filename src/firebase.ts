// Import the functions you need from the SDKs you need
import { getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAI_fZUyy_-PhDK5d4NbMR4759AcRDzlgU",
  authDomain: "flashstack-chat-tutorial-e68ff.firebaseapp.com",
  projectId: "flashstack-chat-tutorial-e68ff",
  storageBucket: "flashstack-chat-tutorial-e68ff.firebasestorage.app",
  messagingSenderId: "693992167448",
  appId: "1:693992167448:web:b66a1191a102acea358b6d"
};

// Initialize Firebase
const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig)
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db }
