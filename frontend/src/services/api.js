import axios from "axios";

const api = axios.create({
  baseURL: "https://it-helpdesk-system-31c9.onrender.com/api/",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT access token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export default api;
