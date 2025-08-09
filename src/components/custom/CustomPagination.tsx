import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../ui/button';
import { useSearchParams } from 'react-router';

interface Props {
    totalPages: number;
}

export const CustomPagination = ({ totalPages }: Props) => {

    //desestructuramos  los params del hook
    const [searchParams, setSearchParams] = useSearchParams()

    //guardamos en la variable, la obtencion del queryParameter de "page", en caso  de que no exista en la url, serà un 1.
    const queryPage = searchParams.get('page') || "1";

    //guardamos  en la variable, la validacion, de que si lo que hay en "queryPage" NO es un numero, devolvemos un integer  1, caso que  si sea number, devolvemos lo que tiene en su valor
    const page = isNaN(+queryPage) ? 1 : +queryPage;

    //fn  para cambiar las paginas del paginador, recibe un param del tipo number, que sera la pagina
    const handlePageChange = (page: number) => {

        //SI, la pagina recibida, es menor a 1, ó, es mayor al total de paginas recibidas en el componente, no hacemos nada
        if(page < 1 || page > totalPages) return;

        //seteamos con el metodo "set", el valor del queryParameter "page", con la pagina recibida, pero pasada a string (queryParameters si o si en strings)
        searchParams.set('page', page.toString());

        //finalmente , usamos el "setSearchParams" y le pasamos lo que almacene "searchParams" (como con los useState)
        setSearchParams(searchParams);

    }

    return (
        <div className="flex items-center justify-center space-x-2">
            <Button variant="outline" size="sm" disabled={page === 1} onClick={()=>handlePageChange(page -1)}>
                <ChevronLeft className="h-4 w-4" />
                Anteriores
            </Button>

            {Array.from({ length: totalPages }).map((_, index) => (
                <Button
                    className='cursor-pointer'
                    key={index}
                    variant={page === index + 1 ? 'default' : 'outline'}
                    size="sm"
                    onClick={ () => handlePageChange(index + 1) }
                >
                    {index + 1}
                </Button>
            ))}

            <Button variant="outline" size="sm" disabled={page === totalPages} onClick={ () => handlePageChange(page + 1) }>
                Siguientes
                <ChevronRight className="h-4 w-4" />
            </Button>
        </div>
    );
};