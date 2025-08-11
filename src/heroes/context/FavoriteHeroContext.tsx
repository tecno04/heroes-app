import type { Hero } from "@/interfaces/heroes.response.interface";
import { createContext, useEffect, useState, type PropsWithChildren } from "react";

interface FavoriteContextProps {

    favorites: Hero[];
    favoriteCount: number;

    toggleFav: (hero: Hero) => void;
    isFav: (hero: Hero) => boolean;

}

export const FavoriteHeroContext = createContext({} as FavoriteContextProps);

const getFavLS = ():Hero[] => {
    const favorite = localStorage.getItem('favorites');
    return favorite ? JSON.parse(favorite) : [];
}


const HeroContextProvider = ({children} : PropsWithChildren) => {

    const [favorites, setFavorite] = useState<Hero[]>(getFavLS())

    const toggleFavorites = (hero: Hero) => {

        const heroExists = favorites.some((fav) => fav.id === hero.id);

        console.log(heroExists);

        if(!heroExists){
            setFavorite([...favorites, hero]);
        }else{
            setFavorite(favorites.filter(h => h.id !== hero.id));
        }
        
    }

    const isFavorite = (hero: Hero) => {
        return favorites.some((h) => h.id === hero.id);
        //return favorites.includes(hero);
    }

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites])

    return (
        <FavoriteHeroContext value={{
            favorites: favorites,
            favoriteCount: favorites.length,
            toggleFav: toggleFavorites,
            isFav: isFavorite
        }}>
            {children}
        </FavoriteHeroContext>
    )

}

export default HeroContextProvider
