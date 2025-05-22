import { useParams, useNavigate } from 'react-router-dom';
import '../index.css';

const TallerDetalle = () => {
  const { id } = useParams(); // Obtiene el ID del taller desde la URL
  const navigate = useNavigate();

  // Datos de ejemplo (en un proyecto real, esto vendría de una API)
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

  const taller = talleres.find(t => t.id === parseInt(id));

  if (!taller) {
    return <div>Taller no encontrado</div>;
  }

  return (
    <div className="taller-detalle-container">
      <h1>{taller.title}</h1>
      <p><strong>Descripción:</strong> {taller.description}</p>
      <p><strong>Fecha:</strong> {taller.date}</p>
      <p><strong>Duración:</strong> {taller.duracion}</p>
      <p><strong>Instructor:</strong> {taller.instructor}</p>
      <p><strong>Precio:</strong> {taller.precio}</p>

      <div className="botones-container">
        <button 
          onClick={() => navigate(-1)} 
          className="btn btn-regresar"
        >
          Regresar
        </button>
        <button 
          onClick={() => navigate(`/pago/${taller.id}`)} 
          className="btn btn-pagar"
        >
          Pagar
        </button>
      </div>
    </div>
  );
};

export default TallerDetalle;