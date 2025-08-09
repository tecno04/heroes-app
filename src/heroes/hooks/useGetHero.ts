import { useQuery } from "@tanstack/react-query"
import { getHero } from "../actions/get-hero.action"

export const useGetHero = (idSlug: string) => {

    return useQuery({
        queryKey: ["get-hero", { idSlug }],
        queryFn: () => getHero(idSlug),
        staleTime: 1000 * 60 * 5,
        retry: false
    })

}