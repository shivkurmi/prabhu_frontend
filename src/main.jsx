import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";

// User Flow
import App from "./App.jsx";

// Admin Flow
import AdminLogin from "./AdminLogin.jsx";
import AdminLayout from "./AdminLayout.jsx";
import AdminDashboard from "./AdminDashboard.jsx";
import AdminPanel from "./AdminPanel.jsx";
import AdminRecordDetail from "./AdminRecordDetail.jsx";
import AdminSettings from "./AdminSettings.jsx";

// API
import { getAdminProfile } from "./api/adminApi";

// Protected Route
const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

const ProtectedRoute = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);

  useEffect(() => {
    let active = true;

    const verifyAdmin = async () => {
      try {
        await getAdminProfile();

        if (active) {
          setIsAuthenticated(true);
        }
      } catch (error) {
        if (active) {
          setIsAuthenticated(false);
        }
      }
    };

    verifyAdmin();

    return () => {
      active = false;
    };
  }, []);

  if (isLoggedIn === null) {
    return <div>Checking authentication...</div>;
  }

  if (!isLoggedIn) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
};

// Application Routes
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* User Flow */}
        <Route path="/" element={<App />} />

        {/* Admin Login */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Protected Admin Routes */}
        <Route path="/admin" element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />

            <Route path="dashboard" element={<AdminDashboard />} />

            <Route path="records" element={<AdminPanel />} />

            <Route path="records/:id" element={<AdminRecordDetail />} />

            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Route>

        {/* Catch All */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
