import api from "../api/axios";

export async function executeCode(data) {

    const response = await api.post(
        "/api/execute",
        data
    );

    return response.data;

}