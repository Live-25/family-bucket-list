import {
  collection,
  onSnapshot,
} from "firebase/firestore";

import { db } from "./firebase";

export function subscribeToUsers(callback) {
  return onSnapshot(
    collection(db, "users"),
    (snapshot) => {
      const users = snapshot.docs.map(doc => ({
        ...doc.data(),
      }));

      callback(users);
    }
  );
}