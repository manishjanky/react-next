import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://dummyjson.com/",
  headers: {
    "Content-Type": "application/json",
  },
  transformRequest:(data) => JSON.stringify(data),
});

axiosInstance.interceptors.request.use(
  (config) => {
    // You can add authorization headers or other custom headers here
    config.headers["Authorization"] = "Bearer YOUR_TOKEN";
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosInstance;
