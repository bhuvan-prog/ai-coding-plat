import api from "../api/axios";

export async function getHint(problem, code) {
    const res = await api.post("/api/ai/hint", { problem, code });
    return res.data;
}

export async function reviewCode(problem, code) {
    const res = await api.post("/api/ai/review", { problem, code });
    return res.data;
}

export async function explainCode(code) {
    const res = await api.post("/api/ai/explain", { code });
    return res.data;
}

export async function analyzeComplexity(code) {
    const res = await api.post("/api/ai/complexity", { code });
    return res.data;
}

export async function debugCode(code) {
    const res = await api.post("/api/ai/debug", { code });
    return res.data;
}

export async function optimizeCode(code) {
    const res = await api.post("/api/ai/optimize", { code });
    return res.data;
}
