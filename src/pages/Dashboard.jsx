import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Ajusta la ruta si es necesario

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();

  useEffect(() => {
    // Si el usuario no está autenticado, redirigir al login
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="dashboard">
      <h1>Bienvenido, {user?.name || user?.email || 'Usuario'}</h1>
      <p>Aquí podrás ver y gestionar tus talleres inscritos.</p>
      <button 
        onClick={logout}
        className="btn btn-danger"
      >
        Cerrar Sesión
      </button>
    </div>
  );
};

export default Dashboard;
