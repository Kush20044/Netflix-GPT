// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD5fkKn4ANXdNFwWT8uDjd3cA8qHTPTfAs",
  authDomain: "netflix-gpt-bea71.firebaseapp.com",
  projectId: "netflix-gpt-bea71",
  storageBucket: "netflix-gpt-bea71.firebasestorage.app",
  messagingSenderId: "64480105519",
  appId: "1:64480105519:web:59795181d16393bceae2da",
  measurementId: "G-MEN4VKJR67"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
 export const auth = getAuth();
