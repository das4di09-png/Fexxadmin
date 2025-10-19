// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCD7HbG_aC7eNEamj502k6568rLk5d_9Ig",
  authDomain: "fexx-926b8.firebaseapp.com",
  databaseURL: "https://fexx-926b8-default-rtdb.firebaseio.com",
  projectId: "fexx-926b8",
  storageBucket: "fexx-926b8.firebasestorage.app",
  messagingSenderId: "1007813147353",
  appId: "1:1007813147353:web:0c6614fb50efae4a511cc8",
  measurementId: "G-2WQZB4GB2R"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };