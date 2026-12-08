import React, { useState, useEffect } from "react";
import { getAllSubmissions } from "./api/api"; // 👈 your existing API file

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getAllSubmissions();
        if (cancelled) return;

        // Defensive: support either a raw array or { data: [...] }
        const list = Array.isArray(data) ? data : (data?.data ?? []);

        setStats({
          total: list.length,
          pending: list.filter((r) => r.status === "Pending").length,
          approved: list.filter((r) => r.status === "Approved").length,
          rejected: list.filter((r) => r.status === "Rejected").length,
        });
      } catch (err) {
        if (!cancelled) {
          setError(err?.message || "Failed to load dashboard data.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div style={{ width: "100%", maxWidth: "100%", boxSizing: "border-box" }}>
      {/* Header */}
      <div style={{ marginBottom: "30px" }}>
        <h1
          style={{
            margin: 0,
            fontSize: "clamp(20px, 4vw, 24px)",
            color: "#1A202C",
          }}
        >
          Dashboard
        </h1>
        <p
          style={{
            margin: "4px 0 0 0",
            fontSize: "clamp(12px, 2.5vw, 14px)",
            color: "#718096",
            wordBreak: "break-word",
          }}
        >
          Welcome back, admin@sab.com
        </p>
      </div>

      {/* Error banner */}
      {error && (
        <div
          style={{
            marginBottom: "20px",
            padding: "12px 16px",
            backgroundColor: "#FED7D7",
            border: "1px solid #FC8181",
            borderRadius: "8px",
            color: "#C53030",
            fontSize: "13px",
            fontWeight: "600",
          }}
        >
          {error}
        </div>
      )}

      {/* Stat Cards Grid — responsive auto-fit */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        <StatCard
          title="Total KYC"
          count={loading ? "…" : stats.total}
          icon="📄"
          color="#3182CE"
          bg="#EBF8FF"
        />
        <StatCard
          title="Pending"
          count={loading ? "…" : stats.pending}
          icon="⏳"
          color="#D69E2E"
          bg="#FEFCBF"
        />
        <StatCard
          title="Approved"
          count={loading ? "…" : stats.approved}
          icon="✅"
          color="#38A169"
          bg="#C6F6D5"
        />
        <StatCard
          title="Rejected"
          count={loading ? "…" : stats.rejected}
          icon="❌"
          color="#E53E3E"
          bg="#FED7D7"
        />
      </div>
    </div>
  );
};

const StatCard = ({ title, count, icon, color, bg }) => (
  <div
    style={{
      backgroundColor: "#FFF",
      padding: "clamp(16px, 2vw, 24px)",
      borderRadius: "12px",
      border: "1px solid #E2E8F0",
      boxShadow: "0 2px 4px rgba(0,0,0,0.02)",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "12px",
      minWidth: 0,
      boxSizing: "border-box",
    }}
  >
    <div style={{ minWidth: 0 }}>
      <p
        style={{
          margin: "0 0 8px 0",
          fontSize: "13px",
          color: "#718096",
          fontWeight: "600",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {title}
      </p>
      <h2
        style={{
          margin: 0,
          fontSize: "clamp(22px, 4vw, 28px)",
          color: "#1A202C",
        }}
      >
        {count}
      </h2>
    </div>
    <div
      style={{
        width: "45px",
        height: "45px",
        flexShrink: 0,
        backgroundColor: bg,
        color: color,
        borderRadius: "10px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "20px",
      }}
    >
      {icon}
    </div>
  </div>
);

export default AdminDashboard;
