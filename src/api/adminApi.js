import axios from "axios";

const adminAPI = axios.create({
  baseURL: import.meta.env.VITE_API_URL+"/api/admin",
  withCredentials: true,
});

export const adminLogin = async (credentials) => {
  console.log("Logging in with credentials:", credentials);
  const response = await adminAPI.post("/login", credentials);
   if (response.data.success) {
        localStorage.setItem("isLoggedIn", "true");
    }
  return response.data;
};

export const getAdminProfile = async () => {
  
  const response = await adminAPI.get("/profile");
  return response.data;
};

export const adminLogout = async () => {
  // const response = await adminAPI.post("/logout");
  // return response.data;
  localStorage.setItem("isLoggedIn", "false");

    // Navigate to login page
    navigate("/login");
};

export default adminAPI;