import type { Hero } from '@/interfaces/heroes.response.interface';
import { HeroGridCard } from './HeroGridCard';

interface Props {
  hero: Hero[] | undefined
}

export const HeroGrid = ({ hero } : Props ) => {

  if(!hero) return "<h1>No se encontraron resultados</h1>";

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
      {
        hero.map((h) =>  (
          <HeroGridCard heroe={h} key={h.id} />
        ))
      }
    </div>
  );
};