// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDBcA9vYR1o125L3A5ont_gKNs_A2ztEOg",
  authDomain: "react-login-app-cc84c.firebaseapp.com",
  projectId: "react-login-app-cc84c",
  storageBucket: "react-login-app-cc84c.firebasestorage.app",
  messagingSenderId: "321232719164",
  appId: "1:321232719164:web:2663afb7e842a5830fa239"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

export{auth,app}