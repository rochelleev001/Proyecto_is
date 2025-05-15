import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className="header-container">
      <h1 className="main-title">MasterCook Academy</h1>
      
      <nav className="navbar navbar-expand-lg navbar-dark">
        <div className="container">
          <div className="navbar-nav mx-auto"> {/* mx-auto para centrar */}
            <Link className="nav-link" to="/">Inicio</Link>
            <Link className="nav-link" to="/login">Iniciar Sesión</Link>
            <Link className="nav-link" to="/register">Registrarse</Link>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;