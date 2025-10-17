// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBFhGvhWrTOooaBgKVRSjVGTsNSjolrD7A",
  authDomain: "email-password-validatio-66c2c.firebaseapp.com",
  projectId: "email-password-validatio-66c2c",
  storageBucket: "email-password-validatio-66c2c.firebasestorage.app",
  messagingSenderId: "226869995179",
  appId: "1:226869995179:web:91636ee5aa9ca40236b9ee"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);