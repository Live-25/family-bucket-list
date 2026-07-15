import {
  doc,
  getDoc,
  setDoc,
  onSnapshot,
} from "firebase/firestore";
import { db } from "./firebase";

const APP_DOC_ID = "familyBucketList";

export const loadAppData = async () => {
  const docRef = doc(db, "appData", APP_DOC_ID);
  const snapshot = await getDoc(docRef);

  if (!snapshot.exists()) {
    return {
      version: 1,
      foodFolders: [],
      travelFolders: [],
    };
  }

  return snapshot.data();
};

export const saveAppData = async (data) => {
  const docRef = doc(db, "appData", APP_DOC_ID);

  await setDoc(docRef, {
    version: 1,
    ...data,
  });
};

export const subscribeToAppData = (callback) => {
  const docRef = doc(db, "appData", APP_DOC_ID);

  return onSnapshot(docRef, (snapshot) => {
    if (!snapshot.exists()) {
      callback({
        version: 1,
        foodFolders: [],
        travelFolders: [],
      });
      return;
    }

    callback(snapshot.data());
  });
};