import { ButtonPrimaryComponent } from "../components/buttonPrimaryComponent.jsx"
import { ButtonSecundaryComponent } from "../components/buttonSecundaryComponent.jsx"

const LoginPage = () => {
  return (
    <div className="relative flex size-full min-h-screen flex-col justify-center items-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="typography_h1 mb-2">¡Bienvenido!</h1>
          <p className="typography_body">Tu aventura de aprendizaje comienza aquí.</p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
          <div>
            <label className="sr-only" htmlFor="username">Nombre de usuario</label>
            <input className="input" id="username" name="username" placeholder="Nombre de usuario" required=""
              type="text" />
          </div>
          <div>
            <label className="sr-only" htmlFor="password">Contraseña</label>
            <input className="input" id="password" name="password" placeholder="Contraseña" required=""
              type="password" />
          </div>
          <div className="space-y-4">
            <ButtonPrimaryComponent texto="Iniciar Sesión" ruta="/materias" />
            <ButtonSecundaryComponent texto="Crear Cuenta" ruta="/register" />
          </div>
        </div>
        <div className="text-center">
          <a className="font-medium text-[var(--primary-color)] hover:text-blue-600 typography_body" href="#">
            ¿Olvidaste tu contraseña?
          </a>
        </div>
      </div>
    </div>
  )
}

export default LoginPage