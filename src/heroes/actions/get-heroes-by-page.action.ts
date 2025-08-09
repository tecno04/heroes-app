import type { HeroesResponse } from "@/interfaces/heroes.response.interface";
import apiURL from "../api/heroes.api"


export const getHeroesByPageAction = async (page: number, limit: number = 6, category:string = 'all'):Promise<HeroesResponse> => {

    if(isNaN(page)){
        page = 1;
    }

    if(isNaN(limit)){
        limit = 6;
    }

    const { data } = await apiURL<HeroesResponse>("/", {
        params: {
            limit,
            offset: (page - 1) * limit,
            category
        }
    });
    return data;
}