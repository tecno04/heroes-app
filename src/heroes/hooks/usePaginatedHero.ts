import { useQuery } from "@tanstack/react-query"
import { getHeroesByPageAction } from "../actions/get-heroes-by-page.action"


export const usePaginatedHero = (page: number, limit: number = 6, category: string = 'all') => {

    return useQuery({
        queryKey: ["heroes", { page, limit, category }],                     // LLave para mantener el caché, donde ademas, podemos poner si se actualiza en base a alguna variable, sumamos "page, limit" dentro de un objeto, para que cuando cambie, react query actualice el caché
        queryFn: () => getHeroesByPageAction(+page, +limit, category),      // Fn que va a llamar para traer los datos
        staleTime: 1000 * 60 * 5,                                // 5 minutos donde la info se mantiene "fresca", no se vuelve a hacer un fetching
        retry: false                                             // establecemos que NO re-intente en caso de fallo
    })

}