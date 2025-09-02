import { useNavigate } from "react-router-dom"

export const ButtonPrimaryComponent = ({ texto, ruta }) => {
    const navigate = useNavigate()
    const clickInButton = () => {
        navigate(ruta)
    }
    return (
        <div>
            <button onClick={clickInButton} className="button_primary w-full h-14 text-lg">
                <span className="truncate">{texto}</span>
            </button>
        </div>
    )
}