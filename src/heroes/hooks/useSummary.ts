import { useQuery } from "@tanstack/react-query"
import { getSummary } from "../actions/get-summary.action"


export const useSummary = () => {

    const { data: summary, isLoading, isError } = useQuery({
        queryKey: ["summary"],
        queryFn: getSummary,
        staleTime: 1000 * 60 * 5,
        retry: false
    })

    return { summary, isLoading, isError }

}