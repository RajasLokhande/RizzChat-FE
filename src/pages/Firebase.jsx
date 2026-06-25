// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCls5fTaBG2IQt3nN3GgW9Qp38QBuLfFoI",
  authDomain: "auth-15-12-2006.firebaseapp.com",
  projectId: "auth-15-12-2006",
  storageBucket: "auth-15-12-2006.firebasestorage.app",
  messagingSenderId: "942639200277",
  appId: "1:942639200277:web:fd8ed07ffc93e743fc761c",
  measurementId: "G-CW9L9TFXNQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;