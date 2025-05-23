import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Ajusta la ruta si es necesario
import font from '../font.jfif'; 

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
      <h1>Bienvenido a MasterCook Academy, {user?.name || user?.email || 'Usuario'}</h1>
      <p style={{ marginTop: '10px', fontStyle: 'italic' }}>Tu plataforma de aprendizaje culinario donde chefs 
          profesionales y entusiastas de la cocina se unen para compartir conocimiento. 
          </p>
      <p style={{ marginTop: '10px', fontStyle: 'italic' }}>Ofrecemos talleres especializados, cursos interactivos y una comunidad 
          apasionada por la gastronomía.</p>
        <div style={{ margin: '25px 0' }}>
          <img 
            src={font} 
            alt="font"
            style={{ 
              maxWidth: '100%',
              height: 'auto',
              borderRadius: '8px',
              boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
              maxHeight: '300px'  
            }}
          />
          <p style={{ marginTop: '10px', fontStyle: 'italic' }}>
            Nuestros chefs en acción
          </p>
        </div>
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
