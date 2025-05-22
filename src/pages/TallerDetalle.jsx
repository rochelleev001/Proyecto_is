// src/pages/TallerDetalle.jsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../index.css';

const TallerDetalle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [taller, setTaller] = useState(null);

  useEffect(() => {
    // Simulación de datos desde un "backend"
    const fetchTaller = async () => {
      const talleres = [
        {
          id: 0,
          title: "Taller de Pasta Italiana",
          description: "Aprende a hacer pasta italiana auténtica desde cero.",
          date: "15 de junio, 2025",
          precio: "Q500.00",
          duracion: "4 horas",
          instructor: "Chef Giovanni"
        },
        {
          id: 1,
          title: "Cocina Mexicana Tradicional",
          description: "Aprende a preparar auténticos tacos al pastor, mole poblano y guacamole.",
          date: "10 de julio, 2025",
          precio: "Q600.00",
          duracion: "5 horas",
          instructor: "Chef María"
        },
        {
          id: 2,
          title: "Creación de Chocolate Artesanal",
          description: "Desde el tostado de granos de cacao hasta la creación de barras y trufas.",
          date: "5 de agosto, 2025",
          precio: "Q700.00",
          duracion: "6 horas",
          instructor: "Chef Carlos"
        }
      ];

      const encontrado = talleres.find(t => t.id === parseInt(id));
      setTaller(encontrado);
    };

    fetchTaller();
  }, [id]);

  if (!taller) {
    return <div className="taller-no-encontrado">Taller no encontrado</div>;
  }

  return (
    <div className="taller-detalle-wrapper">
      <div className="taller-detalle-card">
        <h1>{taller.title}</h1>
        <p><strong>Descripción:</strong> {taller.description}</p>
        <p><strong>Fecha:</strong> {taller.date}</p>
        <p><strong>Duración:</strong> {taller.duracion}</p>
        <p><strong>Instructor:</strong> {taller.instructor}</p>
        <p><strong>Precio:</strong> {taller.precio}</p>

        <div className="botones-container">
          <button onClick={() => navigate(-1)} className="btn btn-regresar">
            Regresar
          </button>
          <button onClick={() => navigate(`/pago/${taller.id}`)} className="btn btn-pagar">
            Pagar
          </button>
        </div>
      </div>
    </div>
  );
};

export default TallerDetalle;
