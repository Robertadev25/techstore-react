import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Home from './pages/Home';
import Carrinho from './pages/Carrinho';
import Contato from './pages/Contato';
import Sobre from './pages/Sobre';
import NotFound from './pages/NotFound';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      {/* Navbar fica FORA das Routes para aparecer em todas as páginas */}
      <Navbar />

      <div className="container-principal">
        <Routes>
          {/* Caminho "/" carrega a Home */}
          <Route path="/" element={<Home />} />

          {/* Caminho "/carrinho" carrega o Carrinho */}
          <Route path="/carrinho" element={<Carrinho />} />

          <Route path="/sobre" element={<Sobre />} />

          <Route path="/contato" element={<Contato />} />

          {/* Rota de erro 404 (Opcional, mas legal de mostrar) */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
