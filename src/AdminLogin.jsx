import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminLogin } from "./api/adminApi";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  // ADMIN LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();

    if (isLoading) return;

    setError("");
    setIsLoading(true);

    try {
      const data = await adminLogin({
        email: email.trim(),
        password,
      });

      if (data?.success) {
        // JWT is stored automatically in HTTP-only cookie.
        // No localStorage required.

        navigate("/admin/dashboard", {
          replace: true,
        });
      } else {
        setError(data?.message || "Login failed");
      }
    } catch (err) {
      const msg =
        err?.response?.data?.message || "Login failed. Please try again.";

      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={styles.pageContainer} className="login-page">
      {/* Decorative Background */}
      <div style={styles.bgCircle1} className="login-bg-circle" />

      <div style={styles.bgCircle2} className="login-bg-circle" />

      <div style={styles.loginCard} className="login-card">
        {/* Logo Area */}
        <div style={styles.logoContainer}>
          <div style={styles.logoIcon}>P</div>

          <h2 style={styles.title}>Prabhu Bank</h2>

          <p style={styles.subtitle}>Admin Portal</p>
        </div>

        {/* Error Message */}
        {error && (
          <div style={styles.errorBox}>
            <span style={{ marginRight: "8px" }}>⚠️</span>

            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} style={styles.form}>
          {/* Email */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Admin Email</label>

            <input
              type="email"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              className="login-input"
              autoComplete="username"
              required
            />
          </div>

          {/* Password */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>

            <div style={styles.passwordWrapper}>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  ...styles.input,
                  paddingRight: "44px",
                }}
                className="login-input"
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.eyeButton}
                aria-label="Toggle password visibility"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            style={{
              ...styles.loginBtn,
              opacity: isLoading ? 0.8 : 1,
            }}
            disabled={isLoading}
          >
            {isLoading ? <span style={styles.spinner} /> : "Secure Login"}
          </button>
        </form>
      </div>

      {/* Responsive CSS */}
      <style>{`
        * {
          box-sizing: border-box;
        }

        .login-input:focus {
          border-color: #F8B800 !important;
          box-shadow: 0 0 0 3px rgba(248, 184, 0, 0.2) !important;
          background-color: #FFFFFF !important;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        @media (max-width: 640px) {
          .login-card {
            padding: 28px 22px !important;
            border-radius: 16px !important;
            margin: 0 16px;
          }

          .login-card h2 {
            font-size: 20px !important;
          }

          .login-page {
            padding: 20px 0;
            align-items: flex-start !important;
            padding-top: 40px !important;
          }
        }

        @media (max-width: 380px) {
          .login-card {
            padding: 22px 16px !important;
          }

          .login-card h2 {
            font-size: 18px !important;
          }

          .login-input {
            padding: 12px 14px !important;
            font-size: 13px !important;
          }
        }

        @media (max-height: 500px) {
          .login-page {
            align-items: flex-start !important;
            padding: 20px 0;
          }

          .login-card {
            margin: 20px auto;
            padding: 20px !important;
          }
        }

        @media (max-width: 480px) {
          .login-bg-circle {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};

// STYLES
const styles = {
  pageContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    width: "100%",
    backgroundColor: "#F1F5F9",
    fontFamily: "'Inter', system-ui, sans-serif",
    position: "relative",
    overflow: "hidden",
    padding: "20px 16px",
    boxSizing: "border-box",
  },

  bgCircle1: {
    position: "absolute",
    width: "400px",
    height: "400px",
    background:
      "radial-gradient(circle, rgba(248,184,0,0.15) 0%, rgba(248,184,0,0) 70%)",
    top: "-100px",
    left: "-100px",
    borderRadius: "50%",
    pointerEvents: "none",
  },

  bgCircle2: {
    position: "absolute",
    width: "500px",
    height: "500px",
    background:
      "radial-gradient(circle, rgba(26,54,93,0.1) 0%, rgba(26,54,93,0) 70%)",
    bottom: "-150px",
    right: "-150px",
    borderRadius: "50%",
    pointerEvents: "none",
  },

  loginCard: {
    backgroundColor: "#FFFFFF",
    padding: "40px",
    borderRadius: "20px",
    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0,0,0,0.05)",
    width: "100%",
    maxWidth: "400px",
    zIndex: 10,
    position: "relative",
    boxSizing: "border-box",
  },

  logoContainer: {
    textAlign: "center",
    marginBottom: "30px",
  },

  logoIcon: {
    width: "50px",
    height: "50px",
    backgroundColor: "#F8B800",
    color: "#1A202C",
    fontSize: "24px",
    fontWeight: "900",
    borderRadius: "12px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    margin: "0 auto 15px auto",
    boxShadow: "0 4px 10px rgba(248, 184, 0, 0.3)",
  },

  title: {
    margin: 0,
    fontSize: "22px",
    fontWeight: "800",
    color: "#1A202C",
    letterSpacing: "-0.5px",
  },

  subtitle: {
    margin: "4px 0 0 0",
    fontSize: "13px",
    color: "#718096",
    fontWeight: "500",
  },

  errorBox: {
    backgroundColor: "#FFF5F5",
    color: "#C53030",
    padding: "12px",
    borderRadius: "8px",
    fontSize: "13px",
    fontWeight: "500",
    marginBottom: "20px",
    border: "1px solid #FEB2B2",
    display: "flex",
    alignItems: "center",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  label: {
    fontSize: "12px",
    fontWeight: "600",
    color: "#4A5568",
  },

  input: {
    width: "100%",
    padding: "14px 16px",
    borderRadius: "10px",
    border: "1px solid #CBD5E0",
    fontSize: "14px",
    color: "#1A202C",
    backgroundColor: "#F8FAFC",
    outline: "none",
    transition: "all 0.2s ease",
    boxSizing: "border-box",
  },

  passwordWrapper: {
    position: "relative",
  },

  eyeButton: {
    position: "absolute",
    right: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    opacity: 0.6,
    padding: "4px",
  },

  loginBtn: {
    marginTop: "10px",
    padding: "14px",
    backgroundColor: "#1A202C",
    color: "#FFF",
    borderRadius: "10px",
    border: "none",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    transition: "background-color 0.2s",
    height: "50px",
    width: "100%",
  },

  spinner: {
    width: "20px",
    height: "20px",
    border: "3px solid rgba(255,255,255,0.3)",
    borderTop: "3px solid #FFF",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
  },
};

export default AdminLogin;
