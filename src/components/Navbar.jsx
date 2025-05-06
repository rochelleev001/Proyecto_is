import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">Escuela de Cocina</Link>
        <div className="navbar-nav">
          <Link className="nav-link" to="/">Inicio</Link>
          <Link className="nav-link" to="/login">Iniciar Sesión</Link>
          <Link className="nav-link" to="/register">Registrarse</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;