import './App.css'

import Navbar from './componentes/Navbar'
import Header from './componentes/Header'

import { Index as Inicio } from './componentes/INICIO/Index'
import { Index as Alta } from './componentes/ALTA/Index'
import { Index as Carrito } from './componentes/CARRITO/Index'
import { Index as Contacto } from './componentes/CONTACTO/Index'
import { Index as Nosotros } from './componentes/NOSOTROS/Index'

import Footer from './componentes/Footer'

import { BrowserRouter, HashRouter, Route, Routes } from 'react-router'

function App() {

  return (
    <>
      {/* <BrowserRouter> */}
      <HashRouter>
        <header>
            <Navbar />
            <Header />
        </header>

        <main>
          <Routes>
            {/* definición de componente para ruta raíz */}
            <Route index element={<Inicio />} />

            {/* definición de componentes para rutas de navegación */}
            <Route path="inicio" element={<Inicio />} />
            <Route path="alta" element={<Alta />} />
            <Route path="carrito" element={<Carrito />} />
            <Route path="contacto" element={<Contacto />} />
            <Route path="nosotros" element={<Nosotros />} />

            {/* definición de componente para rutas no existentes (componente default) */}
            <Route path='*' element={<Inicio />} />

          </Routes>
        </main>
      </HashRouter>

      <Footer/>
    </>
  )
}

export default App
