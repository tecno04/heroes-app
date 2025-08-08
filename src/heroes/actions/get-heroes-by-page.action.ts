import apiURL from "../api/heroes.api"


export const getHeroesByPageAction = async () => {
    const { data } = await apiURL.get("/");
    console.log({data});
    return data;
}