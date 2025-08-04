import { RouterProvider } from "react-router"
import { AppRouter } from "./router/app.router"

const HeroesApp = () => {
    return <RouterProvider router={AppRouter}/>
}

export default HeroesApp
