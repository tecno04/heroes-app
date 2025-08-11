import { Heart, Eye, Zap, Brain, Gauge, Shield } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type { Hero } from '@/interfaces/heroes.response.interface';
import { BASE_URL_BASIC } from '@/constants/constants.app';
import { useNavigate } from 'react-router';
import { use } from 'react';
import { FavoriteHeroContext } from '../context/FavoriteHeroContext';

interface HProps {
  heroe: Hero
}

export const HeroGridCard = ({ heroe } : HProps) => {

  const { isFav, toggleFav } = use(FavoriteHeroContext)

  const navigate = useNavigate()

  const handleClick = (idSlug: string) => {
    return navigate(`/hero/${idSlug}`);
  }

  return (
    <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-white to-gray-50">
      <div className="relative h-64 overflow-hidden">
        <img
          src={`${BASE_URL_BASIC}/images/${heroe.id}.jpeg`}
          alt={`${heroe.name}`}
          className="object-cover transition-all duration-500 group-hover:scale-110 cursor-pointer"
          onClick={() => handleClick(heroe.slug)}
        />

        {/* Status indicator */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${heroe.status === "Active" ? "bg-green-500" : "bg-red-500" }`} />
          <Badge
            variant="secondary"
            className="text-xs bg-white/90 text-gray-700"
          >
            { heroe.status === "Active" ? "Activo" : "En Deceso" }
          </Badge>
        </div>

        {/* Universe badge */}
        <Badge className={`absolute top-3 right-3 text-xs ${heroe.universe === "DC" ? "bg-blue-600" : "bg-red-600" } text-white`}>
          { heroe.universe }
        </Badge>

        {/* Favorite button */}
        <Button
          size="sm"
          variant="ghost"
          className="absolute bottom-3 right-3 bg-white/90 hover:bg-white cursor-pointer"
          onClick={ () => toggleFav(heroe)}
        >
          <Heart className={`h-4 w-4 ${isFav(heroe) ? "fill-red-500 text-red-500" : "text-gray-500" }` } />
        </Button>

        {/* View details button */}
        <Button
          size="sm"
          variant="ghost"
          className="absolute bottom-3 left-3 bg-white/90 hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Eye className="h-4 w-4 text-gray-600" />
        </Button>
      </div>

      <CardHeader className="py-3 z-10 bg-gray-100/50 backdrop-blur-sm relative top-1 group-hover:top-[-10px] transition-all duration-300">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <h3 className="font-bold text-lg leading-tight">{ heroe.alias }</h3>
            <p className="text-sm text-gray-600">{ heroe.name }</p>
          </div>
          <Badge className="text-xs bg-green-100 text-green-800 border-green-200">
            { heroe.category }
          </Badge>
        </div>
        <Badge variant="outline" className="w-fit text-xs">
          { heroe.team }
        </Badge>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-gray-600 line-clamp-2">
          { heroe.description }
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-1">
              <Zap className="h-3 w-3 text-orange-500" />
              <span className="text-xs font-medium">Strength</span>
            </div>
            <Progress value={heroe.strength * 10} className="h-2" activeColor="bg-orange-500" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-1">
              <Brain className="h-3 w-3 text-blue-500" />
              <span className="text-xs font-medium">Intelligence</span>
            </div>
            <Progress value={heroe.intelligence * 10} className="h-2" activeColor="bg-blue-500" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-1">
              <Gauge className="h-3 w-3 text-green-500" />
              <span className="text-xs font-medium">Speed</span>
            </div>
            <Progress value={heroe.speed * 10} className="h-2" activeColor="bg-green-500" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-1">
              <Shield className="h-3 w-3 text-purple-500" />
              <span className="text-xs font-medium">Durability</span>
            </div>
            <Progress value={heroe.durability * 10} className="h-2" activeColor="bg-purple-500" />
          </div>
        </div>

        {/* Powers */}
        <div className="space-y-2">
          <h4 className="font-medium text-sm">Powers:</h4>
          <div className="flex flex-wrap gap-1">
            {
              heroe.powers.length >= 3 ? 
              (
                <>
                  <Badge variant="outline" className="text-xs">
                    { heroe.powers.join(", ").slice(0, 30) + "..." }
                  </Badge>
                  <Badge variant="outline" className="text-xs bg-gray-100">
                    +{ heroe.powers.length -3 }
                  </Badge>
                </>
                
              )
              :
              (
                <Badge variant="outline" className="text-xs">
                { heroe.powers.join(", ") }
              </Badge>
              )
            }
          </div>
        </div>

        <div className="text-xs text-gray-500 pt-2 border-t">
          First appeared: { heroe.firstAppearance }
        </div>
      </CardContent>
    </Card>
  );
};