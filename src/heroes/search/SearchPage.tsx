import CustomHeader from "@/components/custom/CustomHeader"
import { HeroStats } from "../components/HeroStats"
import SearchControls from "./ui/Controls"

const SearchPage = () => {
  return (
    <>
      <CustomHeader title="Búsqueda de SuperHeroes" />
      
      {/* Hero Stats Cards */}
      <HeroStats />
      
      {/* Search and Add Hero Section */}
      <SearchControls />
    </>
  )
}

export default SearchPage
