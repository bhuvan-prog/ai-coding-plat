import api from "../api/axios";

export async function submitCode(data) {
    const response = await api.post("/api/submissions", data);
    return response.data;
}

export async function getUserSubmissions(userId) {
    const response = await api.get(`/api/submissions/user/${userId}`);
    return Array.isArray(response.data) ? response.data : (response.data.submissions ?? []);
}
