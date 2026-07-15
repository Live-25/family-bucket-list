import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../services/firebase";

import {
  getUserProfile,
  createUserProfile,
} from "../services/userService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);

  const [userProfile, setUserProfile] = useState(null);

  const [authLoading, setAuthLoading] =
    useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      async (user) => {
        setCurrentUser(user);

        if (user) {
          let profile = await getUserProfile(
            user.uid
          );

          /**
           * Safety:
           * If profile somehow doesn't exist,
           * recreate it automatically.
           */
          if (!profile) {
            await createUserProfile(
              user.uid,
              user.email.split("@")[0],
              user.email
            );

            profile = await getUserProfile(
              user.uid
            );
          }

          setUserProfile(profile);
        } else {
          setUserProfile(null);
        }

        setAuthLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  if (authLoading) {
    return <div>Checking login...</div>;
  }

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        userProfile,
        isLoggedIn: !!currentUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}