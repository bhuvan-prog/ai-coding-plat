import api from "../api/axios";

export async function getContests() {
    const response = await api.get("/api/contest");
    // backend returns { success, contests: [...] }
    return response.data.contests ?? response.data;
}

export async function getContest(id) {
    const response = await api.get(`/api/contest/${id}`);
    return response.data.contest ?? response.data;
}

export async function registerContest({ contest_id, user_id }) {
    const response = await api.post(`/api/contest/${contest_id}/register`, { user_id });
    return response.data;
}

export async function getLeaderboard(id) {
    const response = await api.get(`/api/contest/${id}/leaderboard`);
    return response.data;
}
