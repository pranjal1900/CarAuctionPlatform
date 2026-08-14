// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAuQhH28bmOkYwOnOus_fIFyUvgDuDbVfc",
  authDomain: "leetcode-3d49b.firebaseapp.com",
  projectId: "leetcode-3d49b",
  storageBucket: "leetcode-3d49b.appspot.com",
  messagingSenderId: "149701677675",
  appId: "1:149701677675:web:84ff3eb589b3d82a11d72e",
  measurementId: "G-XCSVZK01E0"
};

const app = initializeApp(firebaseConfig);
const storage = getStorage(app);

export { storage };