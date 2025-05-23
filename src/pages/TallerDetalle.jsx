// src/pages/TallerDetalle.jsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../index.css';

const TallerDetalle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [taller, setTaller] = useState(null);
  const [error, setError] = useState(null);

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

  if (error) {
    return <div className="taller-no-encontrado">{error}</div>;
  }

  if (!taller) {
    return <div className="cargando">Cargando...</div>;
  }

  return (
    <div className="taller-detalle-wrapper">
      <div className="taller-detalle-card">
        <h1>{taller.nombre}</h1>
        <p><strong>Descripción:</strong> {taller.descripcion}</p>
        <p><strong>Fecha de inicio:</strong> {taller.fecha_inicio}</p>
        <p><strong>Fecha de finalización:</strong> {taller.fecha_final}</p>
        <p><strong>Capacidad:</strong> {taller.capacidad}</p>
        <p><strong>Cupo disponible:</strong> {taller.cupo_disponible ? 'Sí' : 'No'}</p>
        <p><strong>Categoría:</strong> {taller.categoria}</p>
        <p><strong>Precio:</strong> Q{taller.precio}</p>

        <div className="botones-container">
          <button onClick={() => navigate(-1)} className="btn btn-regresar">
            Regresar
          </button>
          <button onClick={() => navigate(`/pago/${taller.id}`)} className="btn btn-pagar">
            Reservar
          </button>
        </div>
      </div>
    </div>
  );
};

export default TallerDetalle;
