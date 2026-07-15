import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp,
} from "firebase/firestore";
import { updateDoc } from "firebase/firestore";

import { db } from "./firebase";

export const createUserProfile = async (
  uid,
  name,
  email
) => {
  await setDoc(doc(db, "users", uid), {
    uid,
    name,
    email,
    createdAt: serverTimestamp(),
  });
};

export const getUserProfile = async (uid) => {
  const snapshot = await getDoc(doc(db, "users", uid));

  if (!snapshot.exists()) return null;

  return snapshot.data();
};


export const updateUserProfile = async (
  uid,
  updates
) => {
  await updateDoc(doc(db, "users", uid), updates);
};