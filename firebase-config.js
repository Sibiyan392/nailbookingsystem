

// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyC0CUyQqKbIr37bx7zqg5P6YSsAIbHMQ4k",
  authDomain: "qmsapplication-783c9.firebaseapp.com",
  projectId: "qmsapplication-783c9",
  storageBucket: "qmsapplication-783c9.appspot.com",
  messagingSenderId: "1074397019119",
  appId: "1:1074397019119:web:280f993e1208a61acc541a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);

export { db, storage };


