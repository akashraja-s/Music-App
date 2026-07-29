// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

//! what we want, import all the services that you want
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBGXiNdfseewFruVJ0NTBYC4Zx1wq1SKTA",
  authDomain: "majorproblem-553.firebaseapp.com",
  projectId: "majorproblem-553",
  storageBucket: "majorproblem-553.firebasestorage.app",
  messagingSenderId: "35335321640",
  appId: "1:35335321640:web:71b815b98c6a449fad5d1d"
};

//! Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);

export let __AUTH = getAuth(firebaseApp)
export let __DB = getFirestore(firebaseApp)