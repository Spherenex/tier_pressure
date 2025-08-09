import { initializeApp } from "firebase/app";
import { getDatabase, ref, onValue } from "firebase/database";

const firebaseConfig = {
    apiKey: "AIzaSyBzXzocbdytn4N8vLrT-V2JYZ8pgqWrbC0",
    authDomain: "self-balancing-7a9fe.firebaseapp.com",
    databaseURL: "https://self-balancing-7a9fe-default-rtdb.firebaseio.com",
    projectId: "self-balancing-7a9fe",
    storageBucket: "self-balancing-7a9fe.firebasestorage.app",
    messagingSenderId: "1044959372723",
    appId: "1:1044959372723:web:7e1f73307107cf91ba97c6"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database, ref, onValue };
