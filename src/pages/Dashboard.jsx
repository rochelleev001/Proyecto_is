import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
      navigate('/login');
    }
  }, [navigate]);

  const user = JSON.parse(localStorage.getItem('user'));

  return (
    <div className="dashboard">
      <h1>Bienvenido, {user?.name || 'Usuario'}</h1>
      <p>Aquí podrás ver y gestionar tus talleres inscritos.</p>
      <button 
        onClick={() => {
          localStorage.removeItem('user');
          navigate('/login');
        }}
        className="btn btn-danger"
      >
        Cerrar Sesión
      </button>
    </div>
  );
};

export default Dashboard;