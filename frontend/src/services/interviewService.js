import api from "../api/axios";

export async function generateQuestions(data) {
    return (await api.post("/api/interview/generate", data)).data;
}

export async function evaluateAnswer(data) {
    return (await api.post("/api/interview/evaluate", data)).data;
}
