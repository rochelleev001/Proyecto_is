import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import '../index.css';

const Pago = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pagoCompletado, setPagoCompletado] = useState(false);
  const [datosTarjeta, setDatosTarjeta] = useState({
    numero: '',
    vencimiento: '',
    cvv: '',
    direccion: '' // Nuevo campo añadido
  });

  // Datos de ejemplo del taller
  const talleres = [
    {
      id: 0,
      title: "Taller de Pasta Italiana",
      date: "15 de junio, 2025",
      precio: "Q500.00",
      instructor: "Chef Giovanni"
    },
    // ... otros talleres
  ];

  const taller = talleres.find(t => t.id === parseInt(id));

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDatosTarjeta(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validación mejorada
    if (datosTarjeta.numero.length !== 16 || 
        datosTarjeta.cvv.length !== 3 || 
        !datosTarjeta.vencimiento ||
        !datosTarjeta.direccion) { // Validación del nuevo campo
      alert('Por favor complete todos los campos correctamente');
      return;
    }
    setPagoCompletado(true);
  };

  if (!taller) {
    return <div className="taller-no-encontrado">Taller no encontrado</div>;
  }

  if (pagoCompletado) {
    return (
      <div className="resumen-pago">
        <h2>¡Pago Completado!</h2>
        <div className="resumen-detalle">
          <h3>Resumen de la transacción</h3>
          <p><strong>Taller:</strong> {taller.title}</p>
          <p><strong>Instructor:</strong> {taller.instructor}</p>
          <p><strong>Fecha:</strong> {taller.date}</p>
          <p><strong>Monto:</strong> {taller.precio}</p>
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
        <h3>{taller.title}</h3>
        <p><strong>Instructor:</strong> {taller.instructor}</p>
        <p><strong>Fecha:</strong> {taller.date}</p>
        <p><strong>Total a pagar:</strong> {taller.precio}</p>
      </div>

      <form onSubmit={handleSubmit} className="formulario-pago">
        <h3>Información de pago</h3>
        
        {/* Nuevo campo de dirección */}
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