// src/components/ConfirmReserva.jsx
import { useNavigate } from 'react-router-dom';
import '../index.css';

const ConfirmReserva = ({ 
  tallerNombre,
  tallerId, // Nuevo prop para el ID del taller
  onCancel,
  isProcessing 
}) => {
  const navigate = useNavigate();

  const handleConfirm = () => {
    // Redirige a la página de pagos con el ID del taller
    navigate(`/pago/${tallerId}`);
  };

  return (
    <div className="modal-overlay">
      <div className="confirm-reserva-container">
        <h3>Confirmar Reservación</h3>
        <p>¿Estás seguro que deseas reservar el taller <strong>{tallerNombre}</strong>?</p>
        
        <div className="confirm-reserva-botones">
          <button 
            onClick={handleConfirm} // Usamos la nueva función handleConfirm
            className="btn btn-confirmar"
            disabled={isProcessing}
          >
            {isProcessing ? 'Procesando...' : 'Confirmar'}
          </button>
          <button 
            onClick={onCancel} 
            className="btn btn-cancelar"
            disabled={isProcessing}
          >
            Regresar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmReserva;