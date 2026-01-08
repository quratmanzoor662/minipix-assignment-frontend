import axios from "axios";

export const apiClient = axios.create({
  baseURL: "http://localhost:8000",
  timeout: 10000  // Increased to 10 seconds for large payloads
});


apiClient.interceptors.response.use(
  (res) => res,
  (error) => {
    const message = error.response?.data?.detail ||
      error.message ||
      "Something went wrong";

    return Promise.reject(new Error(message))
  }
);