import type { Hero } from "@/interfaces/heroes.response.interface";
import apiURL from "../api/heroes.api"
import { BASE_URL_BASIC } from "@/constants/constants.app";


export const getHero = async(idSlug: string) => {
    const { data } = await apiURL<Hero>(`/${idSlug}`);
    return {
        ...data,
        image: `${BASE_URL_BASIC}/images/${data.image}`
    }
}