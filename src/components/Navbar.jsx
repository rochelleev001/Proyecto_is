import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Importa el contexto de autenticación
import LogoMastercook from '../LogoMastercook.png'; 

const Navbar = () => {
  // Obtiene el estado de autenticación y funciones del contexto
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <div className="header-container">
              <div className="logo-container">
                <img 
                  src={LogoMastercook} 
                  alt="MasterCook Academy" 
                  className="navbar-logo"
                />
              </div>
      {/* Barra de navegación principal */}
      <nav className="navbar navbar-expand-lg navbar-dark">
        <div className="container">
          <div className="navbar-nav mx-auto">
            {/*
              Renderizado condicional basado en el estado de autenticación
              Cuando isAuthenticated es true, muestra los enlaces para usuarios logueados
              Cuando es false, no muestra ningún enlace (fragmento vacío <></>)
            */}
            {isAuthenticated ? (
              // BLOQUE PARA USUARIO AUTENTICADO
              <>
                {/* Enlace a la página principal */}
                <Link className="nav-link" to="/">Inicio</Link>
                
                {/* Enlace para explorar talleres */}
                <Link className="nav-link" to="/workshops">Explorar Talleres</Link>
                
                {/* Enlace a las reservas del usuario */}
                <Link className="nav-link" to="/my-bookings">Mis Reservas</Link>
                
                {/* Botón para cerrar sesión */}
                <button 
                  className="nav-link btn btn-link" 
                  onClick={logout} // Ejecuta la función logout del contexto
                  style={{cursor: 'pointer'}}
                >
                  Cerrar Sesión
                </button>
              </>
            ) : (
              // BLOQUE PARA USUARIO NO AUTENTICADO
              // Fragmento vacío: no muestra ningún enlace cuando no hay sesión
              <></>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;