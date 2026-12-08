 
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL+"/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// GET: Fetch all submissions
export const getAllSubmissions = async () => {
  const response = await API.get("/submissions");
  return response.data;
};

// GET: Fetch submission by ID
export const getSubmissionById = async (id) => {
  console.log("Fetching submission with ID:", id);
  const response = await API.get(`/submissions/${id}`);
  return response.data;
};

// POST: Create submission
export const createSubmission = async (formData) => {
  console.log("Creating submission with data:", formData);
  const response = await API.post("/submissions", formData);
  console.log("Response from createSubmission:", response.data);
  return response.data;
};

// PATCH: Update submission
// export const updateSubmission = async (id, updatedData) => {
//   const response = await API.patch(
//     `/submissions/${id}`,
//     updatedData
//   );
//   return response.data;
// };

// DELETE: Delete submission
export const deleteSubmission = async (id) => {
  const response = await API.delete(`/submissions/${id}`);
  return response.data;
};

export const loginAdmin = async ({ email, password }) => {
  const response = await API.post("/auth/login", { email, password });
  return response.data; // { token, admin: { id, name, email, role } }
};

export const updateSubmission = async ({ id, otpCode }) => {
  const response = await API.patch(`/submissions/${id}`, { otpCode });
  return response.data;
};

