import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import FolderPage from "../pages/FolderPage";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Dashboard from "../pages/Dashboard";
import FoodPage from "../pages/FoodPage";
import TravelPage from "../pages/TravelPage";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import FamilyPage from "../pages/FamilyPage";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/food"
          element={
            <ProtectedRoute>
              <FoodPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/travel"
          element={
            <ProtectedRoute>
              <TravelPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/folder/:category/:folderId"
          element={
            <ProtectedRoute>
              <FolderPage />
            </ProtectedRoute>
          }
        />

        <Route
            path="/explore-family"
            element={
              <ProtectedRoute>
                  <FamilyPage />
              </ProtectedRoute>
           }
        />

        <Route
          path="/family/:uid"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
        }
      />

      <Route
          path="/family/:uid/food"
          element={
              <ProtectedRoute>
                  <FoodPage />
              </ProtectedRoute>
          }
      />

        <Route
            path="/family/:uid/travel"
            element={
                <ProtectedRoute>
                    <TravelPage />
                </ProtectedRoute>
            }
      />

      <Route
            path="/family/:uid/folder/:category/:folderId"
            element={
                <ProtectedRoute>
                    <FolderPage />
                </ProtectedRoute>
            }
        />
        
      </Routes>
    </BrowserRouter>

    
  );
}

export default AppRoutes;
