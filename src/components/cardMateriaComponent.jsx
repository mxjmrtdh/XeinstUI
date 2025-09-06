import { useNavigate } from "react-router-dom"

export const CardMateriaComponent = ({ materia, rutaImagen, ruta }) => {
    const navigate = useNavigate()
    // const clickInButton = () => {
    //     navigate(ruta)
    // }
    return (
        <a className="group" href={ruta}>
            <div
                className="aspect-square rounded-xl overflow-hidden mb-3 shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                <img alt={materia}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    src={rutaImagen} />
            </div>
            <p className="text-center font-semibold text-[var(--text-primary)] text-lg">{materia}</p>
        </a>

    )
}