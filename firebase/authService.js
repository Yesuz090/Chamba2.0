
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { app } from "./firebase-config"; // ajusta si tu export se llama distinto

export async function signInEmailPassword(email, password) {
  const auth = getAuth(app);
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
}
