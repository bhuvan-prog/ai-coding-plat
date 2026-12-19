import axios from "axios";

const api = axios.create({

    baseURL: import.meta.env.VITE_API_URL || "",
    timeout: 160000,

});

api.interceptors.request.use((config) => {

    const token = localStorage.getItem("token");

    if (token) {

        config.headers.Authorization = `Bearer ${token}`;

    }

    return config;

});

api.interceptors.response.use(response => response, error => {
    if (error.response?.status === 401 && error.config?.headers?.Authorization &&
        !["/login", "/register"].includes(location.pathname)) {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        location.replace("/login");
    }
    return Promise.reject(error);
});
export default api;