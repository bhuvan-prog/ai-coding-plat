import api from "../api/axios";

export async function getProblems() {
    const res = await api.get("/api/problems");
    // backend returns raw list: [{ id, title, difficulty, tags }, ...]
    return Array.isArray(res.data) ? res.data : (res.data.problems ?? []);
}

export async function getProblem(id) {
    const res = await api.get(`/api/problems/${id}`);
    // backend returns { id, title, description, difficulty, tags, starter_code, test_cases }
    return res.data;
}
