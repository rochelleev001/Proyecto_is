import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext'; 
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import TallerDetalle from './pages/TallerDetalle';
import Pago from './pages/Pago'; // 1. Importa el nuevo componente
import videoFondo from './Pinterest.mp4';
import Talleres from './pages/Talleres'; // 👈 Nuevo componente de talleres
import Reservas from './pages/Reservas'; 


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
              <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login />} />
              <Route path="/register" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Register />} />
              <Route path="/" element={<Navigate to="/login" />} />
              <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
              <Route 
                path="/workshops" 
                element={isAuthenticated ? <Talleres /> : <Navigate to="/login" />} 
              />
              <Route path="/taller/:id" element={<TallerDetalle />} />

            
              
              {/* 2. Nueva ruta de pagos protegida */}
              <Route 
                path="/pago/:id" 
                element={isAuthenticated ? <Pago /> : <Navigate to="/login" />} 
              />
              <Route 
                path="/my-bookings" 
                element={isAuthenticated ? <Reservas /> : <Navigate to="/login" />} 
              />
              
              {/* 3. Ruta comodín para manejar páginas no encontradas */}
              <Route path="*" element={<h1>404 - Página no encontrada</h1>} />
            </Routes>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
