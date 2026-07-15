import {
  collection,
  addDoc,
  getDocs,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "./firebase";

const foldersCollection = collection(db, "folders");

export const createFolder = async (
  name,
  category
) => {
  const docRef = await addDoc(
    foldersCollection,
    {
      name,
      category,
      createdAt: serverTimestamp(),
    }
  );

  return docRef.id;
};

export const getFolders = async () => {
  const snapshot = await getDocs(
    foldersCollection
  );

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};