import logo from './logo.svg';
import './App.css';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';


function App() {
  return (
    <Router>  {/**Habilita la navegación en el proyecto */}

      <Navbar /> {/**Agregando el Navbar a todas las páginas */}
        <Routes>
          <Route path='/' element={<Home />}/> {/**Agregando ruta de Home */}
          <Route path='/nosotros' element={<About />}/> {/**Agregando ruta de Nosotros*/}
        </Routes>
      <Footer /> {/**Agregando el Footer */}

    </Router>
  );
}
export default App;// Permite queotros archivos puedan importar este componente
