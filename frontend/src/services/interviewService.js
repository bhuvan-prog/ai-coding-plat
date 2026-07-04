import api from "../api/axios";

export async function generateQuestions({ company, role, level }) {
    const res = await api.post("/api/interview/generate", { company, role, level });
    // backend returns { success, questions: "..." or [...] }
    const data = res.data;
    // questions may be a JSON string or array — normalize to string for display
    if (typeof data.questions === "object") {
        return { questions: JSON.stringify(data.questions, null, 2) };
    }
    return data;
}

export async function evaluateAnswer({ question, answer }) {
    const res = await api.post("/api/interview/evaluate", { question, answer });
    const data = res.data;
    // evaluation may be JSON string or object
    if (typeof data.evaluation === "object") {
        return { evaluation: JSON.stringify(data.evaluation, null, 2) };
    }
    return data;
}
