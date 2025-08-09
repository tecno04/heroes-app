import { Search } from "lucide-react"
import CustomHeader from "@/components/custom/CustomHeader"
import { HeroStats } from "../components/HeroStats"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { HeroGrid } from "../components/HeroGrid"
import { CustomPagination } from "@/components/custom/CustomPagination"
import { CustomBreadCrumbs } from "@/components/custom/CustomBreadCrumbs"
import { useQuery } from "@tanstack/react-query"
import { getHeroesByPageAction } from "../actions/get-heroes-by-page.action"
import { NotFoundData } from "../not-found/NotFound"
import { useSearchParams } from "react-router"
import { useMemo } from "react"

export default function HomePage() {

  const [searchParams, setSearchParams] = useSearchParams()

  const activeTab = searchParams.get('tab') || "tab";

  const selectTab = useMemo(() => {
    const validTab = ['all', 'favorites', 'villains', 'heroes'];
    return validTab.includes(activeTab) ? activeTab : 'all';
  }, [activeTab])

  const { data:heroesData } = useQuery({
    queryKey: ["heroes"],                     // LLave para mantener el caché, donde ademas, podemos poner si se actualiza en base a alguna variable
    queryFn: getHeroesByPageAction,           // Fn que va a llamar para traer los datos
    staleTime: 1000 * 60 * 5,                 // 5 minutos donde la info se mantiene "fresca", no se vuelve a hacer un fetching
    retry: false                              // establecemos que NO re-intente en caso de fallo
  })

  const TotalHeros = (type: string) => {
    const total_heros = heroesData?.heroes.map((hero) => hero.category === type);
    return total_heros?.length || 0;
    
  }

  if(!heroesData) return <NotFoundData />

  return (
    <>
      <>
        {/* Header */}
        <CustomHeader title="Universo de SuperHeroes" />

        {/* Componente que muestra como rutas de carpeta, a donde estas parado */}
        <CustomBreadCrumbs />

        {/* Stats Dashboard */}
        <HeroStats />

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {heroesData?.heroes.length} of {heroesData.total} heroes
          </p>
        </div>

        {/* Tabs */}
        <Tabs value={selectTab} className="mb-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all" onClick={() => setSearchParams((prev) => {
              prev.set('tab', 'all')
              return prev;
            })}>
              All Characters ({ heroesData.total || 0 })
            </TabsTrigger>
            <TabsTrigger
              value="favorites"
              className="flex items-center gap-2"
              onClick={() => setSearchParams((prev) => {
                prev.set('tab', 'favorites')
                return prev;
              })}
            >
              Favorites (3)
            </TabsTrigger>
            <TabsTrigger value="heroes" onClick={() => setSearchParams((prev) => {
              prev.set('tab', 'heroes')
              return prev;
            })}>
              Heroes ({ TotalHeros("Hero") })
            </TabsTrigger>
            <TabsTrigger
              value="villains"
              onClick={() => setSearchParams((prev) => {
                prev.set('tab', 'villains')
                return prev;
              })}
            >
              Villains ({ TotalHeros("Villain") })
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            {/* Mostrar todos los personajes */}
            <HeroGrid hero={heroesData?.heroes} />
          </TabsContent>
          <TabsContent value="favorites">
            {/* Mostrar todos los personajes favoritos */}
            <h1>Favoritos!!!</h1>
            {/* <HeroGrid /> */}
          </TabsContent>
          <TabsContent value="heroes">
            {/* Mostrar todos los héroes */}
            <h1>Héroes</h1>
            {/* <HeroGrid /> */}
          </TabsContent>
          <TabsContent value="villains">
            {/* Mostrar todos los Villanos */}
            <h1>Villanos</h1>
            {/* <HeroGrid /> */}
          </TabsContent>
        </Tabs>

        <CustomPagination totalPages={heroesData.total} />

        {/* No Results */}
        {heroesData.heroes.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-12 w-12 mx-auto" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No heroes found</h3>
            <p className="text-gray-600">Try adjusting your search terms or add a new hero to the database.</p>
          </div>
        )}
      </>
    </>
  )
}

