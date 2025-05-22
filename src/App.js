import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext'; 
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import TallerDetalle from './pages/TallerDetalle'; // Importa el componente TallerDetalle
import Home from './pages/Home'; // Importa el componente Home si lo usas
import videoFondo from './Pinterest.mp4';
import './index.css'; // Importa los estilos globales

function App() {
  const { isAuthenticated } = useAuth();

  return (
    <>
      <div className="video-background">
        <video autoPlay loop muted playsInline>
          <source src={videoFondo} type="video/mp4" />
        </video>
      </div>

      <div className="content-wrapper">
        <div className="App">
          <Navbar />
          <div className="container">
            <Routes>
              {/* Redirige la ruta raíz a /home o /login según prefieras */}
              <Route path="/" element={<Navigate to="/home" />} />
              
              {/* Ruta para la página de inicio */}
              <Route path="/home" element={<Home />} />
              
              {/* Rutas de autenticación */}
              <Route 
                path="/login" 
                element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login />} 
              />
              <Route 
                path="/register" 
                element={isAuthenticated ? <Navigate to="/dashboard" /> : <Register />} 
              />
              
              {/* Ruta protegida del dashboard */}
              <Route 
                path="/dashboard" 
                element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} 
              />
              
              {/* Nueva ruta para los detalles del taller */}
              <Route path="/taller/:id" element={<TallerDetalle />} />
              
              {/* Ruta comodín para páginas no encontradas */}
              <Route path="*" element={<h1>404 - Página no encontrada</h1>} />
            </Routes>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;