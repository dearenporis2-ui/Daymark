import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: 'AIzaSyArqE2dgOon9MJAIDHDkkNL88PrJ51OC4Q',
  authDomain: 'daymark-bd61d.firebaseapp.com',
  projectId: 'daymark-bd61d',
  databaseURL: 'https://daymark-bd61d-default-rtdb.europe-west1.firebasedatabase.app',
  storageBucket: 'daymark-bd61d.firebasestorage.app',
  messagingSenderId: '768874020081',
  appId: '1:768874020081:web:06dd89a7d768d1253fbd50',
  measurementId: 'G-N6H8CGEG4K'
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app, firebaseConfig.databaseURL);
export { GoogleAuthProvider };
