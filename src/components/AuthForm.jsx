import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthForm = ({ type }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: type === 'register' ? '' : undefined
  });
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Aquí iría la llamada al backend
    console.log('Datos enviados:', formData);
    
    // Simulamos una respuesta exitosa
    if (formData.email && formData.password) {
      localStorage.setItem('user', JSON.stringify(formData));
      navigate('/dashboard');
    }
  };

  return (
    <div className="auth-form">
      <h2>{type === 'login' ? 'Iniciar Sesión' : 'Registro'}</h2>
      <form onSubmit={handleSubmit}>
        {type === 'register' && (
          <div className="form-group">
            <label>Nombre completo</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
        )}
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Contraseña</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            minLength="6"
          />
        </div>
        <button type="submit" className="btn btn-primary">
          {type === 'login' ? 'Iniciar Sesión' : 'Registrarse'}
        </button>
      </form>
    </div>
  );
};

export default AuthForm;