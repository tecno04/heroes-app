import { useQuery } from "@tanstack/react-query"
import { getHeroByQuery, type Option} from "../actions/get-hero-by-query.action"


export const useGetHeroQuery = ({ name, strength }: Option) => {

    return useQuery({
        queryKey: ["search-hero", { name, strength }],
        queryFn: () => getHeroByQuery({name, strength}),
        retry: false,
        staleTime: 1000 * 60 * 1
    })

}