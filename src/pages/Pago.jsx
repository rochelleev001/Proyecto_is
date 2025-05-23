import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import '../index.css';

const Pago = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pagoCompletado, setPagoCompletado] = useState(false);
  const [taller, setTaller] = useState(null);
  const [error, setError] = useState(null);
  const [datosTarjeta, setDatosTarjeta] = useState({
    numero: '',
    vencimiento: '',
    cvv: '',
    direccion: ''
  });

  useEffect(() => {
    const fetchTaller = async () => {
      try {
        const response = await fetch(`https://microservicio-taller-660835726359.northamerica-northeast1.run.app/talleres/${id}`);
        if (!response.ok) {
          throw new Error('Taller no encontrado');
        }
        const data = await response.json();
        setTaller(data);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchTaller();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDatosTarjeta(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (datosTarjeta.numero.length !== 16 || 
        datosTarjeta.cvv.length !== 3 || 
        !datosTarjeta.vencimiento ||
        !datosTarjeta.direccion) {
      alert('Por favor complete todos los campos correctamente');
      return;
    }

    try {
      // Aquí podrías hacer una petición POST para procesar el pago
      // await fetch('tu-endpoint-de-pagos', { method: 'POST', ... });
      
      setPagoCompletado(true);
    } catch (err) {
      setError('Error al procesar el pago');
    }
  };

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  if (!taller) {
    return <div className="loading">Cargando...</div>;
  }

  if (pagoCompletado) {
    return (
      <div className="resumen-pago">
        <h2>¡Pago Completado!</h2>
        <div className="resumen-detalle">
          <h3>Resumen de la transacción</h3>
          <p><strong>Taller:</strong> {taller.nombre}</p>
          <p><strong>Fecha:</strong> {taller.fecha_inicio}</p>
          <p><strong>Monto:</strong> Q{taller.precio}</p>
          <p><strong>Dirección de cobro:</strong> {datosTarjeta.direccion}</p>
          <p><strong>N° de Tarjeta:</strong> **** **** **** {datosTarjeta.numero.slice(-4)}</p>
          <p><strong>Fecha de transacción:</strong> {new Date().toLocaleDateString()}</p>
        </div>
        <button onClick={() => navigate('/dashboard')} className="btn btn-confirmar">
          Volver al inicio
        </button>
      </div>
    );
  }

  return (
    <div className="pago-container">
      <h2>Confirmación de Pago</h2>
      
      <div className="info-taller">
        <h3>{taller.nombre}</h3>
        <p><strong>Fecha:</strong> {taller.fecha_inicio}</p>
        <p><strong>Total a pagar:</strong> Q{taller.precio}</p>
      </div>

      <form onSubmit={handleSubmit} className="formulario-pago">
        <h3>Información de pago</h3>
        
        <div className="form-group">
          <label>Dirección de cobro</label>
          <input
            type="text"
            name="direccion"
            value={datosTarjeta.direccion}
            onChange={handleChange}
            placeholder="Calle, número, ciudad, código postal"
            required
          />
        </div>

        <div className="form-group">
          <label>Número de tarjeta</label>
          <input
            type="text"
            name="numero"
            value={datosTarjeta.numero}
            onChange={handleChange}
            placeholder="1234 5678 9012 3456"
            maxLength="16"
            required
          />
        </div>

        <div className="form-group">
          <label>Fecha de vencimiento (MM/AA)</label>
          <input
            type="text"
            name="vencimiento"
            value={datosTarjeta.vencimiento}
            onChange={handleChange}
            placeholder="MM/AA"
            maxLength="5"
            required
          />
        </div>

        <div className="form-group">
          <label>CVV</label>
          <input
            type="text"
            name="cvv"
            value={datosTarjeta.cvv}
            onChange={handleChange}
            placeholder="123"
            maxLength="3"
            required
          />
        </div>

        <div className="botones-pago">
          <button 
            type="button" 
            onClick={() => navigate(-1)}
            className="btn btn-cancelar"
          >
            Cancelar
          </button>
          <button 
            type="submit" 
            className="btn btn-confirmar"
          >
            Confirmar Pago
          </button>
        </div>
      </form>
    </div>
  );
};

export default Pago;