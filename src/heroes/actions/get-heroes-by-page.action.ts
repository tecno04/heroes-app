import type { HeroesResponse } from "@/interfaces/heroes.response.interface";
import apiURL from "../api/heroes.api"


export const getHeroesByPageAction = async ():Promise<HeroesResponse> => {
    const { data } = await apiURL<HeroesResponse>("/");
    return data;
}