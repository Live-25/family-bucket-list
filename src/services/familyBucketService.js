import {
  doc,
  getDoc,
  onSnapshot,
} from "firebase/firestore";

import { db } from "./firebase";

const getFamilyBucketDocRef = (uid) =>
  doc(db, "userBucketLists", uid);

export const getFamilyBucketData = async (uid) => {
  const snapshot = await getDoc(
    getFamilyBucketDocRef(uid)
  );

  if (!snapshot.exists()) {
    return {
      version: 1,
      ownerUid: uid,
      foodFolders: [],
      travelFolders: [],
    };
  }

  return snapshot.data();
};

export const subscribeToFamilyBucketData = (
  uid,
  callback
) => {
  return onSnapshot(
    getFamilyBucketDocRef(uid),
    (snapshot) => {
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
    }
  );
};