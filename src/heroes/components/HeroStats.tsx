import { Heart, Trophy, Users, Zap } from "lucide-react"
import HeroStatCard from "./HeroStatCard"
import { Badge } from "@/components/ui/badge"


export const HeroStats = () => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 p-4">

            <HeroStatCard title="Total Characters" icon={<Users className="h-4 2-4 text-muted-foreground" />}>
                <div className="text-2xl font-bold">25</div>
                <div className="flex gap-1 mt-2">
                    <Badge variant="secondary" className="text-xs">
                        25 Heroes
                    </Badge>
                    <Badge variant="destructive" className="text-xs">
                        3 Villains
                    </Badge>
                </div>
            </HeroStatCard>

            <HeroStatCard
                title="Favoritos"
                icon={<Heart className="h-4 w-4 text-muted-foreground" />}
            >
                <div className="text-2xl font-bold text-red-600">3</div>
                <p className="text-xs text-muted-foreground">
                    18.8% of total
                </p>
            </HeroStatCard>

            <HeroStatCard
                title="Fuerte"
                icon={<Zap className='h-4 w-4 text-muted-foreground' />}
            >
                <div className="text-lg font-bold">Superman</div>
                <p className="text-xs text-muted-forstatseground">Strength: 10/10</p>
            </HeroStatCard>

            <HeroStatCard title="Inteligente" icon={<Trophy className="h-4 w-4 text-muted-foreground" />}>
                <div className="text-lg font-bold">Batman</div>
                <p className="text-xs text-muted-foreground">Intelligence: 7/10</p>
            </HeroStatCard>

        </div>

    )
}
