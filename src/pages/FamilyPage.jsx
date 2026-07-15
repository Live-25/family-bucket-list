import { useEffect, useState } from "react";
import Navbar from "../components/layout/Navbar";
import FamilyMemberCard from "../components/cards/FamilyMemberCard";
import { subscribeToUsers } from "../services/familyService";
import { getAllUsers } from "../services/familyService";
import { useAuth } from "../context/AuthContext";

function FamilyPage() {

  const { currentUser } = useAuth();

  const [users, setUsers] = useState([]);

 useEffect(() => {

    const unsubscribe =
        subscribeToUsers((allUsers) => {

            setUsers(
                allUsers.filter(
                    user =>
                        user.uid !== currentUser.uid
                )
            );

        });

    return unsubscribe;

}, [currentUser]);

  

  return (
    <div className="min-h-screen bg-gray-50">

      <Navbar />

      <div className="max-w-5xl mx-auto py-12 px-6">

        <h1 className="text-5xl font-bold">
          Explore Family
        </h1>

        <p className="text-gray-500 mt-3">
          Browse bucket lists created by your family.
        </p>

        <div className="mt-10 space-y-5">

          {users.map(user => (
            <FamilyMemberCard
              key={user.uid}
              user={user}
            />
          ))}

        </div>

      </div>

    </div>
  );
}

export default FamilyPage;