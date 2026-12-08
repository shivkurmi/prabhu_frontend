import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAllSubmissions, deleteSubmission } from "./api/api"; // 👈 your API file

const AdminPanel = () => {
  const navigate = useNavigate();

  const [records, setRecords] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting_id, setDeleting_id] = useState(null);
  const loadRecords = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getAllSubmissions();
      const list = Array.isArray(data) ? data : (data?.data ?? []);
      setRecords(list);
    } catch (err) {
      setError(err?.message || "Failed to load records.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecords();
  }, []);

  const handleDelete = async (e, _id) => {
    e.stopPropagation();
    if (!window.confirm(`Delete record ${_id}? This cannot be undone.`)) return;
    if (deleting_id) return;

    setDeleting_id(_id);
    try {
      await deleteSubmission(_id);
      setRecords((prev) => prev.filter((r) => r._id !== _id));
    } catch (err) {
      setError(err?.message || "Failed to delete record. Please try again.");
    } finally {
      setDeleting_id(null);
    }
  };

  const handleView = (_id) => {
    navigate(`/admin/records/${_id}`);
  };

  // ---- Filtering ----
  const filtered = records.filter((r) => {
    const matchesStatus =
      statusFilter === "All" || (r.status || "Pending") === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      (r._id || "").toLowerCase().includes(q) ||
      (r.accountName || "").toLowerCase().includes(q) ||
      (r.mobileNumber || "").toLowerCase().includes(q) ||
      (r.fatherName || "").toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const statusBadge = (status) => {
    const s = status || "Pending";
    const bg =
      s === "Approved" ? "#C6F6D5" : s === "Rejected" ? "#FED7D7" : "#FEFCBF";
    const color =
      s === "Approved" ? "#276749" : s === "Rejected" ? "#9B2C2C" : "#744210";
    return (
      <span
        style={{
          padding: "4px 12px",
          borderRadius: "20px",
          fontSize: "12px",
          fontWeight: "700",
          backgroundColor: bg,
          color,
          whiteSpace: "nowrap",
        }}
      >
        {s}
      </span>
    );
  };

  return (
    <div style={pageStyle} className="admin-panel-page">
      {/* Header */}
      <div style={headerStyle} className="admin-panel-header">
        <div>
          <h2 style={{ margin: 0, fontSize: "22px", color: "#1A202C" }}>
            KYC Records
          </h2>
          <p
            style={{ margin: "4px 0 0 0", fontSize: "13px", color: "#718096" }}
          >
            {loading
              ? "Loading…"
              : `${filtered.length} of ${records.length} record${
                  records.length !== 1 ? "s" : ""
                }`}
          </p>
        </div>
      </div>

      {/* Error banner */}
      {error && (
        <div
          style={{
            marginBottom: "16px",
            padding: "12px 16px",
            backgroundColor: "#FED7D7",
            border: "1px sol_id #FC8181",
            borderRadius: "8px",
            color: "#C53030",
            fontSize: "13px",
            fontWeight: "600",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <span>{error}</span>
          <button
            onClick={() => {
              setError("");
              loadRecords();
            }}
            style={{
              background: "none",
              border: "1px sol_id #C53030",
              color: "#C53030",
              padding: "4px 12px",
              borderRadius: "6px",
              fontSize: "12px",
              fontWeight: "700",
              cursor: "pointer",
            }}
          >
            Retry
          </button>
        </div>
      )}

      {/* Filters */}
      <div style={filterBarStyle} className="admin-panel-filters">
        <input
          type="text"
          placeholder="Search by _id, name, mobile…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={searchInputStyle}
          className="admin-search-input"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={selectStyle}
          className="admin-status-select"
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* Table */}
      <div style={cardStyle} className="admin-panel-card">
        {loading ? (
          <div style={{ padding: "40px 20px", textAlign: "center" }}>
            <div
              style={{
                w_idth: 32,
                height: 32,
                border: "3px sol_id #E2E8F0",
                borderTop: "3px sol_id #F8B800",
                borderRadius: "50%",
                margin: "0 auto 12px",
                animation: "spin 0.8s linear infinite",
              }}
            />
            <p style={{ fontSize: "14px", color: "#4A5568", margin: 0 }}>
              Loading records…
            </p>
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ padding: "40px 20px", textAlign: "center" }}>
            <p style={{ fontSize: "15px", color: "#4A5568", margin: 0 }}>
              No records found.
            </p>
            <p style={{ fontSize: "13px", color: "#A0AEC0", marginTop: "6px" }}>
              Try adjusting your search or filter.
            </p>
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={tableStyle} className="admin-table">
              <thead>
                <tr>
                  <th style={thStyle}>_id</th>
                  <th style={thStyle}>Name</th>
                  <th style={thStyle}>Mobile</th>
                  <th style={thStyle}>Father's Name</th>
                  <th style={thStyle}>Status</th>
                  <th style={thStyle}>Submitted</th>
                  <th style={{ ...thStyle, textAlign: "right" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr
                    key={r._id}
                    onClick={() => handleView(r._id)}
                    style={trStyle}
                    className="admin-table-row"
                  >
                    <td style={tdStyle}>
                      <span style={{ fontWeight: "600", color: "#2D3748" }}>
                        {r._id}
                      </span>
                    </td>
                    <td style={tdStyle}>{r.accountName || "N/A"}</td>
                    <td style={tdStyle}>{r.mobileNumber || "N/A"}</td>
                    <td style={tdStyle}>{r.fatherName || "N/A"}</td>
                    <td style={tdStyle}>{statusBadge(r.status)}</td>
                    <td style={tdStyle}>
                      {r.submittedAt
                        ? new Date(r.submittedAt).toLocaleDateString()
                        : "N/A"}
                    </td>
                    <td style={{ ...tdStyle, textAlign: "right" }}>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleView(r._id);
                        }}
                        style={btnViewStyle}
                      >
                        View
                      </button>
                      <button
                        onClick={(e) => handleDelete(e, r._id)}
                        disabled={deleting_id === r._id}
                        style={{
                          ...btnDeleteStyle,
                          opacity: deleting_id === r._id ? 0.6 : 1,
                          cursor: deleting_id === r._id ? "wait" : "pointer",
                        }}
                      >
                        {deleting_id === r._id ? "Deleting…" : "Delete"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Responsive CSS */}
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        .admin-table-row {
          cursor: pointer;
          transition: background-color 0.15s ease;
        }
        .admin-table-row:hover {
          background-color: #F7FAFC;
        }
        .admin-search-input:focus,
        .admin-status-select:focus {
          border-color: #F8B800 !important;
          box-shadow: 0 0 0 3px rgba(248,184,0,0.2) !important;
          background-color: #FFFFFF !important;
        }
        @media (max-w_idth: 768px) {
          .admin-panel-page { padding: 16px !important; }
          .admin-panel-filters { flex-direction: column; }
          .admin-search-input,
          .admin-status-select { w_idth: 100% !important; }
          .admin-panel-card { padding: 0 !important; }
          .admin-table th,
          .admin-table td {
            padding: 10px 12px !important;
            font-size: 13px !important;
          }
        }
        @media (max-w_idth: 380px) {
          .admin-panel-page { padding: 12px !important; }
        }
      `}</style>
    </div>
  );
};

// ---------------- STYLES (unchanged) ----------------
const pageStyle = {
  padding: "30px",
  fontFamily: "'Inter', system-ui, sans-serif",
  backgroundColor: "#F8FAFC",
  minHeight: "100vh",
  boxSizing: "border-box",
  w_idth: "100%",
};

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "20px",
  gap: "12px",
  flexWrap: "wrap",
};

const filterBarStyle = {
  display: "flex",
  gap: "12px",
  marginBottom: "20px",
  flexWrap: "wrap",
};

const searchInputStyle = {
  flex: 1,
  minW_idth: "220px",
  padding: "12px 14px",
  border: "1px sol_id #E2E8F0",
  borderRadius: "8px",
  fontSize: "14px",
  color: "#2D3748",
  backgroundColor: "#FFFFFF",
  outline: "none",
  boxSizing: "border-box",
  fontFamily: "inherit",
};

const selectStyle = {
  padding: "12px 14px",
  border: "1px sol_id #E2E8F0",
  borderRadius: "8px",
  fontSize: "14px",
  color: "#2D3748",
  backgroundColor: "#FFFFFF",
  outline: "none",
  cursor: "pointer",
  fontFamily: "inherit",
  minW_idth: "160px",
};

const cardStyle = {
  backgroundColor: "#FFF",
  borderRadius: "12px",
  border: "1px sol_id #E2E8F0",
  boxShadow: "0 4px 6px rgba(0,0,0,0.02)",
  overflow: "h_idden",
  w_idth: "100%",
};

const tableStyle = {
  w_idth: "100%",
  borderCollapse: "collapse",
  fontSize: "14px",
};

const thStyle = {
  textAlign: "left",
  padding: "14px 16px",
  fontSize: "11px",
  fontWeight: "700",
  color: "#A0AEC0",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  borderBottom: "1px sol_id #E2E8F0",
  backgroundColor: "#F8FAFC",
  whiteSpace: "nowrap",
};

const tdStyle = {
  padding: "14px 16px",
  borderBottom: "1px sol_id #EDF2F7",
  color: "#4A5568",
  fontSize: "13px",
  verticalAlign: "m_iddle",
};

const trStyle = {};

const btnViewStyle = {
  padding: "6px 12px",
  marginRight: "8px",
  backgroundColor: "#EBF8FF",
  border: "1px sol_id #BEE3F8",
  borderRadius: "6px",
  color: "#2B6CB0",
  fontWeight: "600",
  fontSize: "12px",
  cursor: "pointer",
  whiteSpace: "nowrap",
};

const btnDeleteStyle = {
  padding: "6px 12px",
  backgroundColor: "#FFF5F5",
  border: "1px sol_id #FEB2B2",
  borderRadius: "6px",
  color: "#C53030",
  fontWeight: "600",
  fontSize: "12px",
  cursor: "pointer",
  whiteSpace: "nowrap",
};

export default AdminPanel;
