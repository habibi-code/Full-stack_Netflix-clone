import { initializeApp } from "firebase/app";
import { 
    createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import {
      addDoc,
      collection, 
      getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";
const firebaseConfig = {
  apiKey: "AIzaSyBKWE6ESRNoYMvUoHH6GTqnZMXvxd6_cvo",
  authDomain: "netflix-clone-48c01.firebaseapp.com",
  projectId: "netflix-clone-48c01",
  storageBucket: "netflix-clone-48c01.firebasestorage.app",
  messagingSenderId: "353508627138",
  appId: "1:353508627138:web:1474b3759cbce1c002615b"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const db = getFirestore(app)

const signup = async (name, email, password)=>{
    try {
      const res = await createUserWithEmailAndPassword(auth, email, password)
      const user = res.user;
      await addDoc(collection(db, "user"),{
        uid: user.uid,
        name,
        authProvider: "local",
        email,
      })
    } catch (error) {
        console.log(error)
        toast.error(error.code.split('/')[1].split('-').join(" "))
    }
}

const login = async (email, password) =>{
    try {
        signInWithEmailAndPassword(auth, email, password)
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "))
    }
}

const logout = () =>{
    signOut(auth);
}

export {auth, db, login, signup, logout}