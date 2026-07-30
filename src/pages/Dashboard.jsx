import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import DashboardCard from "../components/cards/DashboardCard";
import { useAuth } from "../context/AuthContext";
import { logoutUser } from "../services/authService";
import { useEffect, useState } from "react";
import { getUserProfile } from "../services/userService";

function Dashboard() {
  const navigate = useNavigate();
  const { uid } = useParams();

  const { userProfile } = useAuth();

  const viewingFamily = Boolean(uid);
  const [viewedUser, setViewedUser] = useState(null);

  useEffect(() => {
  if (!viewingFamily) return;

  async function loadViewedUser() {
    try {
      const profile = await getUserProfile(uid);
      setViewedUser(profile);
    } catch (error) {
      console.error("Failed to load user profile:", error);
    }
  }

  loadViewedUser();
}, [uid, viewingFamily]);

  useEffect(() => {
    const fetchViewedUser = async () => {
      if (uid) {
        const user = await getUserProfile(uid);
        setViewedUser(user);
      }
    };

    fetchViewedUser();
  }, [uid]);

  const handleLogout = async () => {
    await logoutUser();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-6xl mx-auto px-8 py-14">
        {/* Header */}
        <h2 className="text-3xl font-bold text-gray-900">
              {viewingFamily ? (
                <>
                  Viewing{" "}
                  <span className="text-red-600">
                    {viewedUser?.name}
                  </span>
                  's Bucket Lists
                </>
              ) : (
                <>Welcome, {userProfile?.name} 👋</>
              )}
      </h2>

        <p className="mt-3 text-lg text-gray-600">
          Ready for your next adventure?
        </p>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">
          <DashboardCard
              title="Food"
              description="Restaurants, cafés and food adventures."
              emoji="🍜"
              route={
                  viewingFamily
                      ? `/family/${uid}/food`
                      : "/food"
              }
          />

         <DashboardCard
            title="Travel"
            description="Destinations and travel memories."
            emoji="✈️"
            route={
                viewingFamily
                    ? `/family/${uid}/travel`
                    : "/travel"
              }
          />

          {!viewingFamily && (
            <DashboardCard
              title="Explore Family"
              description="Browse bucket lists shared by your family."
              emoji="👨‍👩‍👧‍👦"
              route="/explore-family"
            />
          )}
        </div>

        {/* Logout */}
        {!viewingFamily && (
          <div className="mt-14">
            <button
              onClick={handleLogout}
              className="bg-black text-white px-6 py-3 rounded-xl hover:opacity-90 transition"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;