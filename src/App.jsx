import { useState } from 'react'
import './App.css'
import { ButtonPrimaryComponent } from './components/buttonPrimaryComponent.jsx'
import { Routes, Route } from 'react-router-dom'
import LoginPage from './pages/LoginPage.jsx'
import MateriasPage from './pages/materias/MateriasPage.jsx'

function HomePage() {
  const [count, setCount] = useState(0)

  return (
    <div
      className="relative flex size-full min-h-screen flex-col bg-[var(--background-color)] justify-between group/design-root overflow-x-hidden">
      <div className="flex flex-col items-center justify-center flex-grow pt-12 px-4 text-center">
        <div className="w-full max-w-sm">
          <img alt="Cute illustration of animals reading a book" className="w-full h-auto rounded-xl shadow-lg"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBb5hhOiHyviA46x7e5SXyv6cZMQkzSlB6zHOZlPca0ob8gVWIVSG2t-vE9cNZf6EN8Xtle6XXzWItNyZ-arpybxzx4XtQbgq3p_MALp8-7Flc-ubO5i3fCxmu6ej50vqDjiOOHUDeNa1SKeie96NF_ReVhv6VL-XozJt61CyvcWC831fR2WE_PyO86QSQt1mAwC1zZNacNtFc8EIsjXALrzoKrs8smTG5v0lweftjLmXxkqizGqhCjwMbtqZM-p9hRYKDzPDqhvro" />
        </div>
        <h1 className="typography_h1 mt-8">Compañeros de estudio</h1>
        <p className="typography_body mt-2 mb-8 max-w-xs">Explora un mundo de aprendizaje con lecciones divertidas. Nos divertiremos mucho</p>
      </div>
      <div className="px-6 pb-16">
        <ButtonPrimaryComponent texto="Get Started" ruta={"/login"} />
      </div>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/materias" element={<MateriasPage />} />
    </Routes>
  )
}

export default App
