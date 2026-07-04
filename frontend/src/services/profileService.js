import api from "../api/axios";

export async function getProfile() {
    const response = await api.get("/api/auth/profile");
    // backend returns { success, user: { id, name, email, role, is_active } }
    return response.data;
}

export async function getResumeHistory(userId) {
    const response = await api.get(`/api/resume/history/${userId}`);
    return Array.isArray(response.data) ? response.data : (response.data.history ?? []);
}

export async function getSubmissions(userId) {
    const response = await api.get(`/api/submissions/user/${userId}`);
    return Array.isArray(response.data) ? response.data : (response.data.submissions ?? []);
}
