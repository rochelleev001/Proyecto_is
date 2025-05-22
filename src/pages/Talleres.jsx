// src/pages/Talleres.jsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../index.css';

const Talleres = () => {
  const [talleres, setTalleres] = useState([]);

  // Simula llamada al backend
  useEffect(() => {
    // Aquí iría la llamada a tu API, como fetch('/api/talleres')...
    const fetchTalleres = async () => {
      const data = [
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
      setTalleres(data);
    };

    fetchTalleres();
  }, []);

  return (
    <div className="talleres-container">
      <h1 className="titulo-pagina">Talleres Disponibles</h1>
      <div className="talleres-grid">
        {talleres.map(taller => (
          <div key={taller.id} className="taller-card">
            <h2>{taller.title}</h2>
            <p><strong>Descripción:</strong> {taller.description}</p>
            <p><strong>Fecha:</strong> {taller.date}</p>
            <p><strong>Duración:</strong> {taller.duracion}</p>
            <p><strong>Instructor:</strong> {taller.instructor}</p>
            <p><strong>Precio:</strong> {taller.precio}</p>
            <Link to={`/taller/${taller.id}`} className="btn btn-pagar">Ver Detalle</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Talleres;
    