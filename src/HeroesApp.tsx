import { RouterProvider } from "react-router"
import { AppRouter } from "./router/app.router"

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import HeroContextProvider from "./heroes/context/FavoriteHeroContext";


// Create a client
const queryClient = new QueryClient()

const HeroesApp = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <HeroContextProvider>
            <RouterProvider router={AppRouter} />
            <ReactQueryDevtools initialIsOpen={false} />
            </HeroContextProvider>
        </QueryClientProvider>
    )
}

export default HeroesApp
