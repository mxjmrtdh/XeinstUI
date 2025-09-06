import { useNavigate } from "react-router-dom"

export const ButtonSecundaryComponent = ({ texto, ruta }) => {
    const navigate = useNavigate()
    const clickInButton = () => {
        navigate(ruta)
    }
    return (
        <div>
            <button onClick={clickInButton} className="button_secondary">
                <span className="truncate">{texto}</span>
            </button>
        </div>
    )
}