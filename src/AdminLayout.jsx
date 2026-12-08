import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

const AdminLayout = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    localStorage.setItem("isLoggedIn", "false");
    navigate("/admin/login");
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "#F8FAFC",
        fontFamily: "'Inter', sans-serif",
        position: "relative",
        width: "100%",
        overflowX: "hidden",
      }}
    >
      {/* --- MOBILE OVERLAY (behind sidebar when open) --- */}
      {sidebarOpen && (
        <div
          onClick={closeSidebar}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.4)",
            zIndex: 40,
          }}
          className="admin-overlay"
        />
      )}

      {/* --- SIDEBAR --- */}
      <div
        className={`admin-sidebar ${sidebarOpen ? "open" : ""}`}
        style={{
          width: "260px",
          backgroundColor: "#FFF",
          borderRight: "1px solid #E2E8F0",
          display: "flex",
          flexDirection: "column",
          position: "fixed",
          top: 0,
          left: 0,
          height: "100vh",
          zIndex: 50,
          transition: "transform 0.25s ease",
        }}
      >
        {/* Logo Area */}
        <div
          style={{
            padding: "24px 20px",
            borderBottom: "1px solid #E2E8F0",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              flexShrink: 0,
              backgroundColor: "#F8B800",
              borderRadius: "8px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontWeight: "900",
              color: "#1A202C",
            }}
          >
            P
          </div>
          <div style={{ minWidth: 0 }}>
            <h2
              style={{
                margin: 0,
                fontSize: "14px",
                color: "#1A202C",
                fontWeight: "800",
                lineHeight: 1.2,
              }}
            >
              Prabhu Bank Limited
            </h2>
            <p style={{ margin: 0, fontSize: "11px", color: "#718096" }}>
              Admin Panel
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <div
          style={{
            padding: "20px 12px",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            flexGrow: 1,
            overflowY: "auto",
          }}
        >
          <NavLink
            to="/admin/dashboard"
            onClick={closeSidebar}
            style={({ isActive }) => ({
              ...navLinkStyle,
              ...(isActive ? activeLinkStyle : {}),
            })}
          >
            📊 Dashboard
          </NavLink>
          <NavLink
            to="/admin/records"
            onClick={closeSidebar}
            style={({ isActive }) => ({
              ...navLinkStyle,
              ...(isActive ? activeLinkStyle : {}),
            })}
          >
            📄 KYC Records
          </NavLink>
          <NavLink
            to="/admin/settings"
            onClick={closeSidebar}
            style={({ isActive }) => ({
              ...navLinkStyle,
              ...(isActive ? activeLinkStyle : {}),
            })}
          >
            ⚙️ Settings
          </NavLink>
        </div>

        {/* Logout Button */}
        <div style={{ padding: "20px", borderTop: "1px solid #E2E8F0" }}>
          <button
            onClick={handleLogout}
            style={{
              background: "none",
              border: "none",
              color: "#E53E3E",
              fontSize: "14px",
              fontWeight: "600",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            🚪 Logout
          </button>
        </div>
      </div>

      {/* --- MAIN CONTENT AREA --- */}
      <div
        className="admin-main"
        style={{
          flex: 1,
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          width: "100%",
        }}
      >
        {/* Top Header */}
        <div
          style={{
            height: "70px",
            backgroundColor: "#FFF",
            borderBottom: "1px solid #E2E8F0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0 20px",
            gap: "20px",
            position: "sticky",
            top: 0,
            zIndex: 30,
          }}
        >
          {/* Hamburger (mobile only) */}
          <button
            onClick={() => setSidebarOpen((v) => !v)}
            className="admin-hamburger"
            style={{
              background: "none",
              border: "none",
              fontSize: "22px",
              cursor: "pointer",
              color: "#1A202C",
              padding: "4px 8px",
              display: "none",
            }}
            aria-label="Toggle menu"
          >
            ☰
          </button>

          {/* Right side of header */}
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              gap: "20px",
              marginLeft: "auto",
            }}
          >
            <span style={{ fontSize: "20px", cursor: "pointer" }}>🔔</span>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  flexShrink: 0,
                  backgroundColor: "#1A365D",
                  color: "#FFF",
                  borderRadius: "50%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontWeight: "bold",
                }}
              >
                A
              </div>
              <div className="admin-user-text">
                <p
                  style={{
                    margin: 0,
                    fontSize: "13px",
                    fontWeight: "700",
                    color: "#1A202C",
                  }}
                >
                  Admin
                </p>
                <p style={{ margin: 0, fontSize: "11px", color: "#718096" }}>
                  Administrator
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Page Content Loads Here */}
        <div
          className="admin-content"
          style={{
            padding: "30px",
            flex: 1,
            overflowY: "auto",
            overflowX: "hidden",
            minWidth: 0,
          }}
        >
          <Outlet />
        </div>
      </div>

      {/* --- RESPONSIVE CSS --- */}
      <style>{`
        /* Desktop: sidebar is always visible, main is pushed right */
        @media (min-width: 769px) {
          .admin-main {
            margin-left: 260px;
          }
        }

        /* Mobile / Tablet */
        @media (max-width: 768px) {
          .admin-sidebar {
            transform: translateX(-100%);
            box-shadow: 2px 0 12px rgba(0,0,0,0.1);
          }
          .admin-sidebar.open {
            transform: translateX(0);
          }
          .admin-hamburger {
            display: block !important;
          }
          .admin-content {
            padding: 16px !important;
          }
        }

        /* Very small phones: hide the "Admin / Administrator" text */
        @media (max-width: 400px) {
          .admin-user-text {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};

const navLinkStyle = {
  padding: "12px 16px",
  borderRadius: "8px",
  textDecoration: "none",
  color: "#4A5568",
  fontSize: "14px",
  fontWeight: "600",
  display: "flex",
  alignItems: "center",
  gap: "10px",
};
const activeLinkStyle = { backgroundColor: "#EBF8FF", color: "#2B6CB0" };

export default AdminLayout;
