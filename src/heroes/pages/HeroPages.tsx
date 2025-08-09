import { useParams } from "react-router"

export default function HeroPages(){

  const { idSlug } = useParams();

  console.log({idSlug})

  return (
    <div>
        <h1>HeroPages</h1>
    </div>
  )
}