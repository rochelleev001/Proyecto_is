import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext'; 
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import videoFondo from './Pinterest.mp4';

function App() {
  // Obtiene el estado de autenticación del contexto
  const { isAuthenticated } = useAuth();

  return (
    <>
      {/* 
        Contenedor del video de fondo que se reproduce en loop
        - autoPlay: inicia automáticamente
        - loop: se repite continuamente
        - muted: silenciado para evitar problemas de autoplay
        - playsInline: evita modo pantalla completa en iOS
      */}
      <div className="video-background">
        <video autoPlay loop muted playsInline>
          <source src={videoFondo} type="video/mp4" />
        </video>
      </div>

      {/* 
        Contenedor principal del contenido que aparece sobre el video 
        - Separado en dos secciones principales:
          1. Navbar (siempre visible)
          2. Contenedor de rutas (cambia según navegación)
      */}
      <div className="content-wrapper">
        <div className="App">
          {/* Componente Navbar que muestra condicionalmente los enlaces según autenticación */}
          <Navbar />
          
          {/* Contenedor de las rutas principales */}
          <div className="container">
            <Routes>
              {/* 
                Ruta /login - Manejo condicional:
                - Si el usuario ESTÁ autenticado: redirige a /dashboard
                - Si el usuario NO está autenticado: muestra el componente Login
              */}
              <Route
                path="/login"
                element={
                  isAuthenticated ? <Navigate to="/dashboard" /> : <Login />
                }
              />

              {/* 
                Ruta /register - Misma lógica condicional que /login
                Previene acceso al registro si ya hay sesión activa
              */}
              <Route
                path="/register"
                element={
                  isAuthenticated ? <Navigate to="/dashboard" /> : <Register />
                }
              />

              {/* 
                Ruta raíz (/):
                - Siempre redirige a /login como punto de entrada principal
                - No necesita condicional porque es solo redirección
              */}
              <Route path="/" element={<Navigate to="/login" />} />

              {/* 
                Ruta protegida /dashboard:
                - Si el usuario ESTÁ autenticado: muestra el Dashboard
                - Si el usuario NO está autenticado: redirige a /login
                - Ejemplo de ruta protegida que requiere autenticación
              */}
              <Route
                path="/dashboard"
                element={
                  isAuthenticated ? <Dashboard /> : <Navigate to="/login" />
                }
              />
            </Routes>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;