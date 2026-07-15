import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
} from "react";

import { useAuth } from "./AuthContext";
import {
  saveUserBucketData,
  subscribeToUserBucketData,
} from "../services/userBucketService";

const AppContext = createContext();

export function AppProvider({ children }) {
  const { currentUser, authLoading } = useAuth();

  const [foodFolders, setFoodFolders] = useState([]);
  const [travelFolders, setTravelFolders] = useState([]);

  const [isLoaded, setIsLoaded] = useState(false);

  const hasHydratedFromFirestore = useRef(false);

  useEffect(() => {
    if (authLoading) return;

    // if logged out, clear app state
    if (!currentUser) {
      setFoodFolders([]);
      setTravelFolders([]);
      setIsLoaded(true);
      hasHydratedFromFirestore.current = false;
      return;
    }

    setIsLoaded(false);
    hasHydratedFromFirestore.current = false;

    const unsubscribe = subscribeToUserBucketData(
      currentUser.uid,
      (data) => {
        setFoodFolders(data.foodFolders || []);
        setTravelFolders(data.travelFolders || []);
        hasHydratedFromFirestore.current = true;
        setIsLoaded(true);
      }
    );

    return () => unsubscribe();
  }, [currentUser, authLoading]);

  useEffect(() => {
    if (authLoading) return;
    if (!currentUser) return;
    if (!isLoaded) return;
    if (!hasHydratedFromFirestore.current) return;

    const saveData = async () => {
      try {
        await saveUserBucketData(currentUser.uid, {
          foodFolders,
          travelFolders,
        });
      } catch (error) {
        console.error(
          "Failed saving user bucket data",
          error
        );
      }
    };

    saveData();
  }, [
    foodFolders,
    travelFolders,
    currentUser,
    authLoading,
    isLoaded,
  ]);

  if (authLoading || !isLoaded) {
    return <div>Loading...</div>;
  }

  return (
    <AppContext.Provider
      value={{
        foodFolders,
        setFoodFolders,
        travelFolders,
        setTravelFolders,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}