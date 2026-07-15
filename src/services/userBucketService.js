import {
  doc,
  setDoc,
  onSnapshot,
} from "firebase/firestore";
import { db } from "./firebase";

export const getUserBucketDocRef = (uid) => {
  return doc(db, "userBucketLists", uid);
};

export const subscribeToUserBucketData = (
  uid,
  callback
) => {
  const docRef = getUserBucketDocRef(uid);

  return onSnapshot(docRef, (snapshot) => {
    if (!snapshot.exists()) {
      callback({
        version: 1,
        ownerUid: uid,
        foodFolders: [],
        travelFolders: [],
      });
      return;
    }

    callback(snapshot.data());
  });
};

export const saveUserBucketData = async (
  uid,
  data
) => {
  const docRef = getUserBucketDocRef(uid);

  await setDoc(docRef, {
    version: 1,
    ownerUid: uid,
    ...data,
  });
};