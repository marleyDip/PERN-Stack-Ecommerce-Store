import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "https://deep-store.onrender.com/api/v1",
  withCredentials: true,
});
