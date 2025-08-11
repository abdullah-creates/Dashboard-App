// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore,  addDoc,collection, serverTimestamp,getDocs,query,where } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCDoPW37mQ6tPwFUG3epy2RTktJMEbJeKA",
  authDomain: "hackathon-practice-31f0a.firebaseapp.com",
  projectId: "hackathon-practice-31f0a",
  storageBucket: "hackathon-practice-31f0a.firebasestorage.app",
  messagingSenderId: "71703063385",
  appId: "1:71703063385:web:dfab131f5235f6c8363a48",
  measurementId: "G-T62TYB9N83"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);


export {auth,db, addDoc,collection, serverTimestamp,getDocs,query,where  };
