// src/pages/Talleres.jsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../index.css';

const Talleres = () => {
  const [talleres, setTalleres] = useState([]);
  const [filtroCategoria, setFiltroCategoria] = useState('Todas'); // <-- AQUÍ SE COLOCA

  // Simula llamada al backend
  useEffect(() => {
    const fetchTalleres = async () => {
      const data = [
        {
          id: 0,
          title: "Taller de Pasta Italiana",
          description: "Aprende a hacer pasta italiana auténtica desde cero.",
          date: "15 de junio, 2025",
          precio: "Q500.00",
          duracion: "4 horas",
          instructor: "Chef Giovanni",
          categoria: "Cocina Internacional"
        },
        {
          id: 1,
          title: "Cocina Mexicana Tradicional",
          description: "Aprende a preparar auténticos tacos al pastor, mole poblano y guacamole.",
          date: "10 de julio, 2025",
          precio: "Q600.00",
          duracion: "5 horas",
          instructor: "Chef María",
          categoria: "Cocina Internacional"
        },
        {
          id: 2,
          title: "Creación de Chocolate Artesanal",
          description: "Desde el tostado de granos de cacao hasta la creación de barras y trufas.",
          date: "5 de agosto, 2025",
          precio: "Q700.00",
          duracion: "6 horas",
          instructor: "Chef Carlos",
          categoria: "Repostería Creativa"
        },
        {
          id: 3,
          title: "Cocina Vegetariana Saludable",
          description: "Aprende a preparar platillos nutritivos y deliciosos.",
          date: "20 de agosto, 2025",
          precio: "Q550.00",
          duracion: "3 horas",
          instructor: "Chef Ana",
          categoria: "Alimentación Saludable"
        }
      ];
      setTalleres(data);
    };

    fetchTalleres();
  }, []);

  return (
    <div className="talleres-container">
      <h1 className="titulo-pagina">Talleres Disponibles</h1>
      
      {/* Selector de categorías */}
      <div className="filtros-container">
        <label htmlFor="categoria-filtro">Filtrar por categoría:</label>
        <select 
          id="categoria-filtro"
          value={filtroCategoria}
          onChange={(e) => setFiltroCategoria(e.target.value)}
          className="filtro-select"
        >
          <option value="Todas">Todas las categorías</option>
          <option value="Cocina Internacional">Cocina Internacional</option>
          <option value="Repostería Creativa">Repostería Creativa</option>
          <option value="Alimentación Saludable">Alimentación Saludable</option>
        </select>
      </div>

      {/* Listado de talleres filtrados */}
      <div className="talleres-grid">
        {talleres
          .filter(taller => 
            filtroCategoria === 'Todas' || 
            taller.categoria === filtroCategoria
          )
          .map(taller => (
            <div key={taller.id} className="taller-card">
              <h2>{taller.title}</h2>
              <p><strong>Categoría:</strong> {taller.categoria}</p>
              <p><strong>Descripción:</strong> {taller.description}</p>
              <p><strong>Fecha:</strong> {taller.date}</p>
              <p><strong>Duración:</strong> {taller.duracion}</p>
              <p><strong>Instructor:</strong> {taller.instructor}</p>
              <p><strong>Precio:</strong> {taller.precio}</p>
              <Link to={`/taller/${taller.id}`} className="btn btn-pagar">Ver Detalle</Link>
            </div>
          ))
        }

        {/* Mensaje cuando no hay talleres */}
        {talleres.filter(taller => 
          filtroCategoria === 'Todas' || 
          taller.categoria === filtroCategoria
        ).length === 0 && (
          <div className="sin-talleres">
            <p>No hay talleres disponibles en la categoría seleccionada.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Talleres;