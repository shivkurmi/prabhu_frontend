// storage.js
const SUBMISSIONS_KEY = "sab_submissions";
const ADMIN_KEY = "sab_admin_credentials";
const SMS_LOG_KEY = "sab_sms_log";

// ---------- Seed data (runs once) ----------
// NOTE: No demo KYC records are seeded anymore — only real user
// submissions (written via addSubmission) are stored.
const seed = () => {
  if (!localStorage.getItem(SUBMISSIONS_KEY)) {
    localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify([]));
  }

  if (!localStorage.getItem(ADMIN_KEY)) {
    localStorage.setItem(
      ADMIN_KEY,
      JSON.stringify({ email: "admin@sab.com", password: "admin123" }),
    );
  }

  if (!localStorage.getItem(SMS_LOG_KEY)) {
    localStorage.setItem(SMS_LOG_KEY, JSON.stringify([]));
  }
};
seed();

// ---------- Submissions ----------
export const getSubmissions = () => {
  try {
    return JSON.parse(localStorage.getItem(SUBMISSIONS_KEY)) || [];
  } catch {
    return [];
  }
};

export const saveSubmissions = (records) => {
  localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(records));
};

export const addSubmission = (record) => {
  const all = getSubmissions();
  const next = [record, ...all];
  saveSubmissions(next);
  return record;
};

export const updateSubmission = (id, patch) => {
  const all = getSubmissions();
  const next = all.map((r) => (r.id === id ? { ...r, ...patch } : r));
  saveSubmissions(next);
  return next.find((r) => r.id === id) || null;
};

export const deleteSubmission = (id) => {
  const next = getSubmissions().filter((r) => r.id !== id);
  saveSubmissions(next);
  return next;
};

// ---------- Admin credentials ----------
export const getAdminCredentials = () => {
  try {
    return JSON.parse(localStorage.getItem(ADMIN_KEY));
  } catch {
    return null;
  }
};

export const setAdminCredentials = (creds) => {
  localStorage.setItem(ADMIN_KEY, JSON.stringify(creds));
};

export const verifyAdmin = (email, password) => {
  const creds = getAdminCredentials();
  return !!creds && creds.email === email && creds.password === password;
};

// ---------- Session ----------
export const isAdminLoggedIn = () =>
  localStorage.getItem("admin_session") === "active";

export const setAdminSession = () =>
  localStorage.setItem("admin_session", "active");

export const clearAdminSession = () =>
  localStorage.removeItem("admin_session");

// ---------- SMS log (persisted) ----------
export const getSmsLog = () => {
  try {
    return JSON.parse(localStorage.getItem(SMS_LOG_KEY)) || [];
  } catch {
    return [];
  }
};

export const logSms = ({ recordId, to, message }) => {
  const entry = {
    id: `SMS-${Date.now()}`,
    recordId,
    to,
    message,
    sentAt: new Date().toISOString(),
  };
  const next = [entry, ...getSmsLog()];
  localStorage.setItem(SMS_LOG_KEY, JSON.stringify(next));
  return entry;
};

export const getSmsForRecord = (recordId) =>
  getSmsLog().filter((s) => s.recordId === recordId);