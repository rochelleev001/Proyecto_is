import { useState } from 'react';
import { useNavigate } from 'react-router-dom';


const AuthForm = ({ type }) => {

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: type === 'register' ? '' : undefined  // solo se usa en registro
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

    //  URL del microservicio backend según el tipo de formulario
    // ESTE ES EL PUNTO QUE CAMBIA SI MIGRA A LA NUBE
    const url = type === 'register'
      ? 'http://localhost:5001/register'
      : 'http://localhost:5001/login';

    // Construye el cuerpo JSON de la petición (sin nombre si es login)
    const payload = type === 'register'
      ? { name: formData.name, email: formData.email, password: formData.password }
      : { email: formData.email, password: formData.password };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message);

        // Si es login, guarda el token JWT y datos del usuario en localStorage
        if (type === 'login') {
          if (data.token) {
            localStorage.setItem('token', data.token); //Se guarda el token
          }
          if (data.user) {
            localStorage.setItem('user', JSON.stringify(data.user));
          }
        } else {
          // En registro, guarda el email como referencia
          localStorage.setItem('user', JSON.stringify({ email: formData.email }));
        }

        // Redirige al dashboard tras login o registro exitoso
        navigate('/dashboard');
      } else {
        alert(data.message || 'Ocurrió un error inesperado.');
      }

    } catch (error) {
      console.error('Error en la solicitud:', error);
      alert('Error al conectar con el servidor');
    }
  };

  return (
    <div className="auth-form">
      <h2>{type === 'login' ? 'Iniciar Sesión' : 'Registro'}</h2>
      <form onSubmit={handleSubmit}>
        {/* Campo adicional si es registro */}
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

        {/* Campo email */}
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

        {/* Campo contraseña */}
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
