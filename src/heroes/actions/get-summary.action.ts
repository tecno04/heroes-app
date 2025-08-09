import type { SummaryResponse } from "@/interfaces/summary.response.interface";
import apiURL from "../api/heroes.api"

export const getSummary = async():Promise<SummaryResponse> => {
    const { data } = await apiURL<SummaryResponse>('/summary');
    return data;
}