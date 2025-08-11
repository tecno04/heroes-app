import CustomHeader from "@/components/custom/CustomHeader"
import { HeroStats } from "../components/HeroStats"
import SearchControls from "./ui/Controls"
import { CustomBreadCrumbs } from "@/components/custom/CustomBreadCrumbs"
import { useSearchParams } from "react-router"
import { HeroGrid } from "../components/HeroGrid"
import { useGetHeroQuery } from "../hooks/useGetHeroQuery"

const SearchPage = () => {

  const [searchParams] = useSearchParams();

  const name = searchParams.get('name') ?? '';
  const strength = searchParams.get('strength') ?? '';

  const { data:heroSearch } = useGetHeroQuery({name, strength});

  return (
    <>
      <CustomHeader title="Búsqueda de SuperHeroes" />
      
      <CustomBreadCrumbs />

      {/* Hero Stats Cards */}
      <HeroStats />
      
      {/* Search and Add Hero Section */}
      <SearchControls />

      {/* Result of query search in input textbox */}
      <HeroGrid hero={heroSearch}/>

    </>
  )
}

export default SearchPage
