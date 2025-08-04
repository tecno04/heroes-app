interface Props {
    title: string
    subtitle?: string
}

const CustomHeader = ({ title, subtitle } : Props) => {
    return (
        <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">{ title }</h1>
            <p className="text-gray-600">{ subtitle ? subtitle : "Descubre tus Heroes Favoritos y sus Habilidades" }</p>
        </div>
    )
}

export default CustomHeader
