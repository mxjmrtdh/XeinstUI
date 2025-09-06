import { CardMateriaComponent } from "../../components/cardMateriaComponent.jsx"

const MateriasPage = () => {
    return (
        <div className="relative flex size-full min-h-screen flex-col justify-between group/design-root overflow-x-hidden">
            <main className="flex-grow">
                <header className="bg-white shadow-sm sticky top-0 z-10">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-3">
                        <div className="w-12"></div>
                        <h1 className="text-xl font-bold text-[var(--text-primary)]">Estudio Divertido</h1>
                        <div className="w-12 flex justify-end">
                            <button className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                                <svg fill="currentColor" height="28" viewBox="0 0 256 256" width="28"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z">
                                    </path>
                                </svg>
                            </button>
                        </div>
                    </div>
                </header>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <h2 className="typography_h2 text-center mb-8">¿Qué quieres aprender hoy?</h2>
                    <div className="grid grid-cols-2 gap-6">
                        {/* Card de Matemáticas */}
                        <CardMateriaComponent materia="Matemáticas" rutaImagen="#" ruta=""/>
                        <CardMateriaComponent materia="Ciencias" rutaImagen="https://lh3.googleusercontent.com/aida-public/AB6AXuC-WxcZj4QUgz8g5ZuSbYGiqge4-aS_CmrYDV4tprIgnIAqFx9e-OTBsPi63jSEncmHhNzHVGbBkOiEcwSnzDqzzL_i5CckvN58xTT4_yzxWruORC_NRqsNB8zkwsw-yK_UnHv-S8cmTR77BRll372-br9Ao2MIn7UUeySEZ_AuirqPvIGTJo79AMZQ3eWzYRodaulqmoGXZHggbwqgCcSQz_SLJOJxgdOjnPaNNflmUDDPlc4xw1sqxa6CWxvVuo-ma1L4D0uX-DM" ruta=""/>
                        <CardMateriaComponent materia="Historia" rutaImagen="https://lh3.googleusercontent.com/aida-public/AB6AXuADuzHqD_WHgCj-sKgD0kcGdJoEDzOLE-Yg8hX3cK1xNMXNcq2BGqU9A-HbJ6NExGJB8789tnUpN4g9FsYjtq8tGTgY_J4932m5lc0K5qUMLdRpLDlyuMBMC4CZP6YD7d_tfTzOWrzPkxhovhgfnuuTTjnLrgcvvujC_KDaMfjFX_NXUNp0B7DT7rA4gP8HHAWy_mhls4VbxzGnxqielEZSuMip-gl7daH_4BkY_FFWS89A-9aYPDXLRknLRwfeZmK5_ysHBlcXXMk" ruta=""/>
                        <CardMateriaComponent materia="Idiomas" rutaImagen="https://lh3.googleusercontent.com/aida-public/AB6AXuADrJCzXfll6_Oiqg-Q1eP3JHCIzClRQeM9uJ34ptw0rCQ33rftwfWCwhmJpQ7YV2qJV3xbJgC37my4ryIM2_Erlbg5Fq0Dw7Sgfe5yfAgzAk-YT9uTNIltZv0ZzhTTyT5M1ldJe62G6ELB0CPySLgeNTgyswdd4qgrdafMtCBHP3WKn-1dvGgVbq_3jLXtKKeXEy6a3hXD0s6Vzc5IdR8c16G6Ue8iqyc7lSG8J0Jeh5d2EqbHcpaQ2USy0Bh12h2JGPzOPk1AtL8" ruta=""/>
                    </div>
                </div>
            </main>
            <footer className="bg-white shadow-t sticky bottom-0 z-10 border-t border-gray-200">
                <nav className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-around py-2">
                    <a className="flex flex-col items-center justify-center gap-1 text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors"
                        href="#">
                        <svg fill="currentColor" height="24" viewBox="0 0 256 256" width="24"
                            xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M218.83,103.77l-80-75.48a1.14,1.14,0,0,1-.11-.11,16,16,0,0,0-21.53,0l-.11.11L37.17,103.77A16,16,0,0,0,32,115.55V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V160h32v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V115.55A16,16,0,0,0,218.83,103.77ZM208,208H160V160a16,16,0,0,0-16-16H112a16,16,0,0,0-16,16v48H48V115.55l.11-.1L128,40l79.9,75.43.11.1Z">
                            </path>
                        </svg>
                        <span className="text-xs font-medium">Inicio</span>
                    </a>
                    <a className="flex flex-col items-center justify-center gap-1 text-[var(--primary-color)] transition-colors"
                        href="#">
                        <svg fill="currentColor" height="24" viewBox="0 0 256 256" width="24"
                            xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M240,64V192a16,16,0,0,1-16,16H160a24,24,0,0,0-24,24,8,8,0,0,1-16,0,24,24,0,0,0-24-24H32a16,16,0,0,1-16-16V64A16,16,0,0,1,32,48H88a32,32,0,0,1,32,32v88a8,8,0,0,0,16,0V80a32,32,0,0,1,32-32h56A16,16,0,0,1,240,64Z">
                            </path>
                        </svg>
                        <span className="text-xs font-medium">Materias</span>
                    </a>
                    <a className="flex flex-col items-center justify-center gap-1 text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors"
                        href="#">
                        <svg fill="currentColor" height="24" viewBox="0 0 256 256" width="24"
                            xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0v94.37L90.73,98a8,8,0,0,1,10.07-.38l58.81,44.11L218.73,90a8,8,0,1,1,10.54,12l-64,56a8,8,0,0,1-10.07.38L96.39,114.29,40,163.63V200H224A8,8,0,0,1,232,208Z">
                            </path>
                        </svg>
                        <span className="text-xs font-medium">Progreso</span>
                    </a>
                    <a className="flex flex-col items-center justify-center gap-1 text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors"
                        href="#">
                        <svg fill="currentColor" height="24" viewBox="0 0 256 256" width="24"
                            xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z">
                            </path>
                        </svg>
                        <span className="text-xs font-medium">Ajustes</span>
                    </a>
                </nav>
            </footer>
        </div>
    )
}

export default MateriasPage