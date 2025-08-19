import { initializeApp } from "firebase/app";
//import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBtrWFQM7Ix9DxdmDxbQXAsxKdcPNN2ULk",
    authDomain: "f-quiz-3bc80.firebaseapp.com",
    projectId: "f-quiz-3bc80",
    storageBucket: "f-quiz-3bc80.firebasestorage.app",
    messagingSenderId: "790979562452",
    appId: "1:790979562452:web:fc65c6f9dafff694cca441",
    measurementId: "G-STQM2ZGQGF"
  };

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
//const analytics = getAnalytics(app);
export const auth = getAuth(app);
export default app;