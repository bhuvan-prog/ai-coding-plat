import api from "../api/axios";

export async function analyzeResume(formData) {
    const res = await api.post("/api/resume/analyze", formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
}

export async function getResumeHistory(userId) {
    const res = await api.get(`/api/resume/history/${userId}`);
    return Array.isArray(res.data) ? res.data : (res.data.history ?? []);
}
