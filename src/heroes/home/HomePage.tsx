import { Search } from "lucide-react"
import CustomHeader from "@/components/custom/CustomHeader"
import { HeroStats } from "../components/HeroStats"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { HeroGrid } from "../components/HeroGrid"
import { CustomPagination } from "@/components/custom/CustomPagination"
import { CustomBreadCrumbs } from "@/components/custom/CustomBreadCrumbs"
import { NotFoundData } from "../not-found/NotFound"
import { useSearchParams } from "react-router"
import { use, useMemo } from "react"
import { useSummary } from "../hooks/useSummary"
import { usePaginatedHero } from "../hooks/usePaginatedHero"
import { FavoriteHeroContext } from "../context/FavoriteHeroContext"

export default function HomePage() {

  const [searchParams, setSearchParams] = useSearchParams()
  const { favoriteCount, favorites } = use(FavoriteHeroContext)

  const activeTab = searchParams.get('tab') || "tab";
  const page = searchParams.get('page') || "1";
  const limit = searchParams.get('limit') || "6";
  const category = searchParams.get('category') || "all";

  const selectTab = useMemo(() => {
    const validTab = ['all', 'favorites', 'villains', 'heroes'];
    return validTab.includes(activeTab) ? activeTab : 'all';
  }, [activeTab])

  const { data: heroesData } = usePaginatedHero(+page, +limit, category);

  const { summary } = useSummary();

  if (!heroesData) return <NotFoundData />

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
            Showing {heroesData.heroes.length} of {heroesData.total} heroes
          </p>
        </div>

        {/* Tabs */}
        <Tabs value={selectTab} className="mb-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all" onClick={() => setSearchParams((prev) => {
              prev.set('tab', 'all')
              return prev;
            })}>
              All Characters ({heroesData.total || 0})
            </TabsTrigger>
            <TabsTrigger
              value="favorites"
              className="flex items-center gap-2"
              onClick={() => setSearchParams((prev) => {
                prev.set('tab', 'favorites')
                return prev;
              })}
            >
              Favorites ({ favoriteCount })
            </TabsTrigger>
            <TabsTrigger value="heroes" onClick={() => setSearchParams((prev) => {
              prev.set('tab', 'heroes')
              prev.set('category', 'hero')
              prev.set('page', '1');
              return prev;
            })}>
              Heroes ({summary?.totalHeroes || "NAN"})
            </TabsTrigger>
            <TabsTrigger
              value="villains"
              onClick={() => setSearchParams((prev) => {
                prev.set('tab', 'villains')
                prev.set('category', 'villain')
                prev.set('page', '1');
                return prev;
              })}
            >
              Villains ({summary?.villainCount || "NAN"})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            {/* Mostrar todos los personajes */}
            <HeroGrid hero={heroesData.heroes} />
          </TabsContent>
          <TabsContent value="favorites">
            {/* Mostrar todos los personajes favoritos */}
            <h1>Favoritos</h1>
            <HeroGrid hero={favorites} />
          </TabsContent>
          <TabsContent value="heroes">
            {/* Mostrar todos los héroes */}
            <h1>Héroes</h1>
            <HeroGrid hero={heroesData.heroes} />
          </TabsContent>
          <TabsContent value="villains">
            {/* Mostrar todos los Villanos */}
            <h1>Villanos</h1>
            <HeroGrid hero={heroesData.heroes} />
          </TabsContent>
        </Tabs>

        { selectTab !== 'favorites' && <CustomPagination totalPages={heroesData.pages} /> }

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

