import { Card, CardContent } from "@/components/ui/card"
import { SearchX } from "lucide-react"

interface NotFoundDataProps {
    title?: string
    message?: string
    showRefreshButton?: boolean
    showBackButton?: boolean
    onRefresh?: () => void
    onBack?: () => void
    icon?: React.ReactNode
}

export function NotFoundData({
    title = "No se encontraron datos",
    message = "No pudimos encontrar la información que estás buscando en la base de datos.",
    icon,
}: NotFoundDataProps) {
    return (
        <div className="flex items-center justify-center min-h-[400px] p-4">
            <Card className="w-full max-w-md">
                <CardContent className="flex flex-col items-center text-center p-8">
                    <div className="mb-6">
                        {icon || (
                            <div className="w-16 h-16 mx-auto mb-4 text-muted-foreground">
                                <SearchX className="w-full h-full" />
                            </div>
                        )}
                    </div>

                    <h2 className="text-2xl font-semibold text-foreground mb-3">{title}</h2>

                    <p className="text-muted-foreground mb-6 leading-relaxed">{message}</p>

                </CardContent>
            </Card>
        </div>
    )
}
