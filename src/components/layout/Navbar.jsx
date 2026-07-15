import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { logoutUser } from "../../services/authService";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, isLoggedIn } = useAuth();

  const email = currentUser?.email || "";
  const userName = email.split("@")[0] || "User";

  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate("/login");
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const isAuthPage =
    location.pathname === "/login" ||
    location.pathname === "/signup";

  return (
    <nav className="w-full px-8 py-5 flex justify-between items-center border-b border-gray-200 bg-white">
      <h1
        onClick={() =>
          navigate(isLoggedIn ? "/dashboard" : "/")
        }
        className="text-2xl font-bold text-gray-800 cursor-pointer"
      >
        Bucket Lists
      </h1>

      {!isAuthPage && (
        <div className="flex items-center gap-6 text-gray-600 font-medium">
          {isLoggedIn && (
            <>
              <button
                onClick={() => navigate("/dashboard")}
                className="hover:text-black transition"
              >
                Dashboard
              </button>

              <button
                onClick={() => navigate("/food")}
                className="hover:text-black transition"
              >
                My Food
              </button>

              <button
                onClick={() => navigate("/travel")}
                className="hover:text-black transition"
              >
                My Travel
              </button>

             

              <button
                onClick={handleLogout}
                className="bg-black text-white px-4 py-2 rounded-xl"
              >
                Logout
              </button>
            </>
          )}

          {!isLoggedIn && (
            <>
              <button
                onClick={() => navigate("/login")}
                className="hover:text-black transition"
              >
                Login
              </button>

              <button
                onClick={() => navigate("/signup")}
                className="bg-black text-white px-4 py-2 rounded-xl"
              >
                Sign Up
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;