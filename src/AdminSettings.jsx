import React, { useState } from "react";

const AdminSettings = () => {
  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });
  const [message, setMessage] = useState("");

  // Simulated current password (In production, this comes from your backend API)
  const getStoredPassword = () =>
    localStorage.getItem("admin_password") || "admin123";

  const handleUpdate = (e) => {
    e.preventDefault();
    if (passwords.current !== getStoredPassword()) {
      setMessage("❌ Current password is incorrect.");
      return;
    }
    if (passwords.new !== passwords.confirm) {
      setMessage("❌ New passwords do not match.");
      return;
    }
    if (passwords.new.length < 6) {
      setMessage("❌ Password must be at least 6 characters.");
      return;
    }

    // Save to "database"
    localStorage.setItem("admin_password", passwords.new);
    setMessage("✅ Password updated successfully!");
    setPasswords({ current: "", new: "", confirm: "" });
  };

  return (
    <div style={pageStyle} className="settings-page">
      <h2 style={headingStyle} className="settings-heading">
        Admin Settings
      </h2>

      <div style={cardStyle} className="settings-card">
        <h3
          style={{ margin: "0 0 20px 0", fontSize: "16px", color: "#2D3748" }}
        >
          Change Admin Password
        </h3>

        {message && (
          <div
            style={{
              padding: "10px",
              marginBottom: "15px",
              borderRadius: "6px",
              fontSize: "13px",
              backgroundColor: message.includes("✅") ? "#F0FFF4" : "#FFF5F5",
              color: message.includes("✅") ? "#276749" : "#C53030",
              border: `1px solid ${message.includes("✅") ? "#9AE6B4" : "#FEB2B2"}`,
              wordBreak: "break-word",
            }}
          >
            {message}
          </div>
        )}

        <form
          onSubmit={handleUpdate}
          className="settings-form"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
            maxWidth: "400px",
            width: "100%",
          }}
        >
          <div>
            <label style={labelStyle}>Current Password</label>
            <input
              type="password"
              style={inputStyle}
              value={passwords.current}
              onChange={(e) =>
                setPasswords({ ...passwords, current: e.target.value })
              }
              required
            />
          </div>
          <div>
            <label style={labelStyle}>New Password</label>
            <input
              type="password"
              style={inputStyle}
              value={passwords.new}
              onChange={(e) =>
                setPasswords({ ...passwords, new: e.target.value })
              }
              required
            />
          </div>
          <div>
            <label style={labelStyle}>Confirm New Password</label>
            <input
              type="password"
              style={inputStyle}
              value={passwords.confirm}
              onChange={(e) =>
                setPasswords({ ...passwords, confirm: e.target.value })
              }
              required
            />
          </div>

          <button type="submit" style={btnPrimary} className="settings-btn">
            Update Password
          </button>
        </form>
      </div>

      {/* --- Responsive CSS --- */}
      <style>{`
        @media (max-width: 768px) {
          .settings-page {
            padding: 16px !important;
          }
          .settings-heading {
            font-size: 20px !important;
          }
          .settings-card {
            padding: 18px !important;
          }
          .settings-form {
            max-width: 100% !important;
          }
          .settings-btn {
            width: 100%;
            padding: 12px 16px !important;
          }
        }

        @media (max-width: 380px) {
          .settings-page {
            padding: 12px !important;
          }
          .settings-card {
            padding: 14px !important;
          }
          .settings-heading {
            font-size: 18px !important;
          }
        }
      `}</style>
    </div>
  );
};

// Shared styles for the Admin Panel
const pageStyle = {
  padding: "30px",
  fontFamily: "'Inter', sans-serif",
  width: "100%",
  boxSizing: "border-box",
};
const headingStyle = {
  marginBottom: "20px",
  color: "#1A202C",
  fontSize: "22px",
};
const cardStyle = {
  backgroundColor: "#FFF",
  padding: "24px",
  borderRadius: "12px",
  border: "1px solid #E2E8F0",
  boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
  width: "100%",
  boxSizing: "border-box",
};
const labelStyle = {
  display: "block",
  fontSize: "12px",
  fontWeight: "600",
  color: "#4A5568",
  marginBottom: "6px",
};
const inputStyle = {
  width: "100%",
  padding: "10px 14px",
  border: "1px solid #CBD5E0",
  borderRadius: "6px",
  fontSize: "14px",
  outline: "none",
  boxSizing: "border-box",
  fontFamily: "inherit",
};
const btnPrimary = {
  padding: "10px 16px",
  backgroundColor: "#1A202C",
  color: "#FFF",
  border: "none",
  borderRadius: "6px",
  fontSize: "14px",
  fontWeight: "600",
  cursor: "pointer",
  marginTop: "10px",
  transition: "background-color 0.2s",
};

export default AdminSettings;
