import api from "../api/axios";

export async function loginUser(data) {
    const response = await api.post("/api/auth/login", data);
    // backend returns { success, access_token, user: { id, name, email, role } }
    return response.data;
}

export async function registerUser(data) {
    const response = await api.post("/api/auth/register", data);
    return response.data;
}
