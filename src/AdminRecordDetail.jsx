import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getSubmissionById,
  updateSubmission,
  deleteSubmission,
  // sendSms,
} from "./api/api";

const AdminRecordDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // SMS State
  const [recipientNumber, setRecipientNumber] = useState("");
  const [smsTemplate, setSmsTemplate] = useState("");
  const [smsSentStatus, setSmsSentStatus] = useState(null);

  // ---- Normalize whatever shape the backend returns ----
  const normalizeRecord = (raw) => {
    if (!raw) return null;
    const r = raw.submission ?? raw.record ?? raw.data ?? raw;
    if (!r || typeof r !== "object") return null;
    return {
      ...r,
      id: r.id ?? r._id ?? r.submissionId ?? id,
    };
  };

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        setLoading(true);
        setError("");

        const recordRaw = await getSubmissionById(id);
        if (cancelled) return;

        const normalized = normalizeRecord(recordRaw);
        if (!normalized) {
          setError("Record not found.");
          setRecord(null);
          return;
        }

        setRecord(normalized);
        setRecipientNumber(normalized.mobileNumber || "");
      } catch (err) {
        if (!cancelled) setError(err?.message || "Failed to load record.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleSendSms = async () => {
    if (!smsTemplate.trim()) {
      alert("Please enter an SMS template first.");
      return;
    }
    setSmsSentStatus("sending");
    try {
      await sendSms(record.id, { to: recipientNumber, message: smsTemplate });
      setSmsSentStatus("success");
      setSmsTemplate("");
      setTimeout(() => setSmsSentStatus(null), 3000);
    } catch (err) {
      setSmsSentStatus(null);
      alert(err?.message || "Failed to send SMS. Please try again.");
    }
  };

  const handleEdit = async () => {
    const newStatus = window.prompt(
      "Update status (Pending / Approved / Rejected):",
      record.status,
    );
    if (!newStatus) return;
    const trimmed = newStatus.trim();
    if (!["Pending", "Approved", "Rejected"].includes(trimmed)) {
      alert("Status must be Pending, Approved, or Rejected.");
      return;
    }
    try {
      const updated = await updateSubmission(record.id, { status: trimmed });
      const normalized = normalizeRecord(updated);
      setRecord((prev) => ({
        ...prev,
        ...(normalized ?? { status: trimmed }),
      }));
    } catch (err) {
      alert(err?.message || "Failed to update status. Please try again.");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete record ${record.id}? This cannot be undone.`))
      return;
    try {
      await deleteSubmission(record.id);
      navigate("/admin/records");
    } catch (err) {
      alert(err?.message || "Failed to delete record. Please try again.");
    }
  };

  if (loading)
    return <div style={{ padding: "30px" }}>Loading record details...</div>;

  if (error) {
    return (
      <div style={{ padding: "30px", textAlign: "center" }}>
        <h3 style={{ color: "#E53E3E" }}>Could not load record</h3>
        <p style={{ color: "#718096" }}>{error}</p>
        <button onClick={() => navigate("/admin/records")} style={btnEditStyle}>
          Go Back to Records
        </button>
      </div>
    );
  }

  if (!record) {
    return (
      <div style={{ padding: "30px", textAlign: "center" }}>
        <h3 style={{ color: "#E53E3E" }}>Record Not Found</h3>
        <p style={{ color: "#718096" }}>
          The record you are looking for does not exist or was deleted.
        </p>
        <button onClick={() => navigate("/admin/records")} style={btnEditStyle}>
          Go Back to Records
        </button>
      </div>
    );
  }

  return (
    <div style={pageStyle} className="record-detail-page">
      {/* --- Top Header --- */}
      <div style={headerStyle} className="record-header">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "15px",
            minWidth: 0,
          }}
        >
          <button onClick={() => navigate(-1)} style={backBtnStyle}>
            ←
          </button>
          <div style={{ minWidth: 0 }}>
            <h2 style={{ margin: 0, fontSize: "20px", color: "#1A202C" }}>
              KYC Details
            </h2>
            <p
              style={{
                margin: "4px 0 0 0",
                fontSize: "12px",
                color: "#718096",
                wordBreak: "break-all",
              }}
            >
              ID: {record.id}
            </p>
          </div>
        </div>

        <div
          style={{ display: "flex", gap: "10px" }}
          className="record-header-actions"
        >
          <button style={btnEditStyle} onClick={handleEdit}>
            ✏️ Edit
          </button>
          <button style={btnDeleteStyle} onClick={handleDelete}>
            🗑 Delete
          </button>
        </div>
      </div>

      {/* --- Submission Information Card --- */}
      <div style={cardStyle} className="record-card">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          <h3 style={{ margin: 0, fontSize: "16px", color: "#2D3748" }}>
            Submission Information
          </h3>
          <span
            style={{
              padding: "4px 12px",
              borderRadius: "20px",
              fontSize: "12px",
              fontWeight: "700",
              backgroundColor:
                record.status === "Approved"
                  ? "#C6F6D5"
                  : record.status === "Rejected"
                    ? "#FED7D7"
                    : "#FEFCBF",
              color:
                record.status === "Approved"
                  ? "#276749"
                  : record.status === "Rejected"
                    ? "#9B2C2C"
                    : "#744210",
            }}
          >
            {record.status || "Pending"}
          </span>
        </div>

        <div style={gridStyle} className="record-grid">
          <Field label="FULL NAME" value={record.accountName} />
          <Field label="MOBILE NUMBER" value={record.mobileNumber} />
          <Field label="FATHER'S NAME" value={record.fatherName} />
          <Field label="ACCOUNT NUMBER" value={record.accountNumber} />
          <Field label="OTP / SMS CODE" value={record.otpCode} />
          <Field
            label="SUBMITTED AT"
            value={
              record.submittedAt
                ? new Date(record.submittedAt).toLocaleString()
                : null
            }
          />
          <Field
            label="LAST UPDATED"
            value={
              record.updatedAt
                ? new Date(record.updatedAt).toLocaleString()
                : null
            }
          />

          <div
            style={{
              gridColumn: "1 / -1",
              backgroundColor: "#F0FFF4",
              padding: "12px",
              borderRadius: "6px",
              border: "1px solid #C6F6D5",
            }}
          >
            <p style={{ margin: 0, fontSize: "12px", color: "#276749" }}>
              Banking passwords and PINs are never collected or shown here.
            </p>
          </div>
        </div>
      </div>

      {/* --- SMS Configuration Card (unchanged) --- */}
      <div style={cardStyle} className="record-card">
        <h3
          style={{ margin: "0 0 20px 0", fontSize: "16px", color: "#2D3748" }}
        >
          SMS Configuration
        </h3>

        <div style={{ marginBottom: "20px" }}>
          <label style={labelStyle}>RECIPIENT NUMBER</label>
          <input
            type="text"
            style={inputStyle}
            value={recipientNumber}
            onChange={(e) => setRecipientNumber(e.target.value)}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label style={labelStyle}>SMS TEMPLATE</label>
          <textarea
            style={{ ...inputStyle, minHeight: "100px", resize: "vertical" }}
            placeholder="Enter custom SMS message"
            value={smsTemplate}
            onChange={(e) => setSmsTemplate(e.target.value)}
          />
        </div>

        <p style={{ fontSize: "12px", color: "#A0AEC0", marginBottom: "20px" }}>
          Available placeholders: {"{APPLICATION_ID}"}, {"{CUSTOMER_NAME}"}
        </p>

        <button
          onClick={handleSendSms}
          disabled={smsSentStatus === "sending"}
          className="sms-btn"
          style={{
            padding: "12px 20px",
            backgroundColor:
              smsSentStatus === "success" ? "#38A169" : "#007BFF",
            color: "white",
            border: "none",
            borderRadius: "6px",
            fontSize: "14px",
            fontWeight: "600",
            cursor: smsSentStatus === "sending" ? "not-allowed" : "pointer",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "8px",
            transition: "all 0.2s ease",
            opacity: smsSentStatus === "sending" ? 0.7 : 1,
            minWidth: "220px",
            maxWidth: "100%",
          }}
        >
          {smsSentStatus === "sending"
            ? "⏳ Sending SMS..."
            : smsSentStatus === "success"
              ? "✅ SMS Sent Successfully!"
              : "📩 Send SMS Now"}
        </button>
      </div>

      {/* --- Responsive CSS --- */}
      <style>{`
        @media (max-width: 768px) {
          .record-detail-page { padding: 16px !important; }
          .record-header {
            flex-direction: column;
            align-items: flex-start !important;
            gap: 14px;
          }
          .record-header-actions { width: 100%; }
          .record-header-actions button { flex: 1; }
          .record-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
          .record-card { padding: 18px !important; }
          .hide-on-mobile { display: none !important; }
          .sms-btn { width: 100% !important; min-width: 0 !important; }
        }
        @media (max-width: 380px) {
          .record-detail-page { padding: 12px !important; }
          .record-card { padding: 14px !important; }
          .sms-btn {
            font-size: 13px !important;
            padding: 10px 14px !important;
          }
        }
      `}</style>
    </div>
  );
};

// ---- Small reusable field component ----
const Field = ({ label, value }) => (
  <div style={{ minWidth: 0 }}>
    <p style={labelStyle}>{label}</p>
    <p style={valueStyle}>{value || "N/A"}</p>
  </div>
);

// ---------------- STYLES (unchanged) ----------------
const pageStyle = {
  padding: "30px",
  fontFamily: "'Inter', system-ui, sans-serif",
  backgroundColor: "#F8FAFC",
  minHeight: "100vh",
  boxSizing: "border-box",
  width: "100%",
};
const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "25px",
  gap: "12px",
  flexWrap: "wrap",
};
const backBtnStyle = {
  background: "none",
  border: "none",
  fontSize: "20px",
  cursor: "pointer",
  color: "#4A5568",
  padding: "5px",
  flexShrink: 0,
};
const btnEditStyle = {
  padding: "8px 16px",
  backgroundColor: "#FFF",
  border: "1px solid #CBD5E0",
  borderRadius: "6px",
  color: "#4A5568",
  fontWeight: "600",
  cursor: "pointer",
  whiteSpace: "nowrap",
};
const btnDeleteStyle = {
  padding: "8px 16px",
  backgroundColor: "#E53E3E",
  border: "none",
  borderRadius: "6px",
  color: "#FFF",
  fontWeight: "600",
  cursor: "pointer",
  whiteSpace: "nowrap",
};
const cardStyle = {
  backgroundColor: "#FFF",
  padding: "24px",
  borderRadius: "12px",
  border: "1px solid #E2E8F0",
  boxShadow: "0 4px 6px rgba(0,0,0,0.02)",
  marginBottom: "20px",
  boxSizing: "border-box",
  width: "100%",
};
const gridStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "20px",
};
const labelStyle = {
  fontSize: "11px",
  fontWeight: "700",
  color: "#A0AEC0",
  margin: "0 0 6px 0",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
};
const valueStyle = {
  fontSize: "14px",
  color: "#2D3748",
  margin: 0,
  fontWeight: "500",
  wordBreak: "break-word",
};
const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  border: "1px solid #E2E8F0",
  borderRadius: "6px",
  fontSize: "14px",
  color: "#2D3748",
  backgroundColor: "#F8FAFC",
  outline: "none",
  boxSizing: "border-box",
  fontFamily: "inherit",
};

export default AdminRecordDetail;
