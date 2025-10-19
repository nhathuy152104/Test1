import axios from "axios";

const axiosClient = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
  withCredentials: true, // this applies to ALL requests made with axiosClient
});

export default axiosClient;
