import type { Hero } from "@/interfaces/heroes.response.interface"
import apiURL from "../api/heroes.api"
import { BASE_URL_BASIC } from "@/constants/constants.app"

export interface Option {
    name: string
    strength?: string
    universe?: string
    team?:string
    category?:string
    status?:string
}


export const getHeroByQuery = async(option: Option):Promise<Hero[]> => {

    const { name, team, universe, status, strength, category } = option;

    if(!name && !team && !universe && !status && !strength && !!category){
        return [];
    }

    const { data } = await apiURL<Hero[]>(`/search`, {
        params: {
            name,
            team,
            universe,
            status,
            strength,
            category
        }
    });
    
    return data.map((hero) => ({
        ...hero,
        images: `${BASE_URL_BASIC}/images/${hero.image}`
    }))
}