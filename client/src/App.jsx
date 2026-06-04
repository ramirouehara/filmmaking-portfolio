import { BrowserRouter, Routes, Route } from 'react-router-dom';

/*
Browser Router es un componente, TODO es un Componente en React
El tema es que este componente no muestra nada de ui, solo es logica

BrowserRouter:
Es el que conecta React con la URL del navegador. 
Sin él, React no sabe qué URL está mirando. Va por afuera de todo porque todo lo demás depende de él.


Routes:
Routes es el que toma la URL actual y la compara contra todas las Route que tiene adentro.
Funciona como un switch — revisa una por una y cuando encuentra la que coincide, renderiza ese 
componente y se detiene. 
No ejecuta las demás.

Route:
son las rutas en si con su path

*/

import Home from './pages/Home'
import About from './pages/About'
import VideoOpen from './pages/VideoOpen'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'



function App() {
  return (

  <BrowserRouter>
    <div className="layout">
      <Navbar />
        <div className="content">
          <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/videoOpen' element={<VideoOpen />} />
          <Route path='/contact' element={<Contact />} />
          </Routes>
        </div>
    </div>
  </BrowserRouter>

  );
}

export default App;
