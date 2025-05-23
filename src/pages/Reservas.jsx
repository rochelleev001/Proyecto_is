import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../index.css';
import DetalleReservaModal from '../components/DetalleReservaModal';

const Reservas = () => {
  const [reservas, setReservas] = useState([]);
  const [talleres, setTalleres] = useState([]);
  const [filter, setFilter] = useState('todas');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [reservaSeleccionada, setReservaSeleccionada] = useState(null);

  // Simulamos la obtención de reservas del usuario
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        // 1. Obtenemos los talleres
        const talleresResponse = await fetch(
          'https://microservicio-taller-660835726359.northamerica-northeast1.run.app/talleres'
        );
        
        if (!talleresResponse.ok) {
          throw new Error(`Error al obtener talleres: ${talleresResponse.status}`);
        }
        
        const talleresData = await talleresResponse.json();
        setTalleres(talleresData);
        
        // 2. Simulamos las reservas del usuario
        const mockReservas = [
          {
            id: 1,
            tallerId: talleresData[0]?.id || 1,
            fecha: '2023-06-15',
            hora: '15:00',
            estadoPago: 'Pagado',
            estadoReserva: 'Confirmada',
            fechaPago: '2023-06-10'
          },
          {
            id: 2,
            tallerId: talleresData[1]?.id || 2,
            fecha: '2023-05-10',
            hora: '10:00',
            estadoPago: 'Pendiente',
            estadoReserva: 'Confirmada',
            fechaPago: null
          },
          {
            id: 3,
            tallerId: talleresData[2]?.id || 3,
            fecha: '2023-04-22',
            hora: '16:00',
            estadoPago: 'Pagado',
            estadoReserva: 'Completada',
            fechaPago: '2023-04-15'
          },
        ];
        
        setReservas(mockReservas);
      } catch (error) {
        console.error('Error al obtener datos:', error);
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Combinamos la información de reservas con talleres
  const reservasCompletas = reservas.map(reserva => {
    const taller = talleres.find(t => t.id === reserva.tallerId) || {};
    return {
      ...reserva,
      nombre: taller.nombre || 'Taller no disponible',
      categoria: taller.categoria,
      precio: taller.precio || 0,
      descripcion: taller.descripcion || 'Descripción no disponible',
      fecha_inicio: taller.fecha_inicio || 'No especificada',
      fecha_final: taller.fecha_final || 'No especificada',
      cupo_disponible: taller.cupo_disponible
    };
  });

  const filteredReservas = reservasCompletas.filter(reserva => {
    const filterMatch = 
      filter === 'todas' || 
      (filter === 'activas' && reserva.estadoReserva === 'Confirmada') ||
      (filter === 'pasadas' && reserva.estadoReserva === 'Completada') ||
      (filter === 'canceladas' && reserva.estadoReserva === 'Cancelada');
    
    const searchMatch = reserva.nombre.toLowerCase().includes(searchTerm.toLowerCase());
    
    return filterMatch && searchMatch;
  });

  const handleVerDetalle = (reserva) => {
    setReservaSeleccionada(reserva);
    setModalAbierto(true);
  };

  // Componente Skeleton para carga
  const ReservaSkeleton = () => (
    <div className="taller-card skeleton">
      <div className="skeleton-title"></div>
      <div className="skeleton-line"></div>
      <div className="skeleton-line"></div>
      <div className="skeleton-line"></div>
      <div className="skeleton-line"></div>
    </div>
  );

  if (error) {
    return (
      <div className="talleres-container">
        <h1 className="titulo-pagina">Mis Reservas</h1>
        <div className="error-message">
          <p>Ocurrió un error al cargar las reservas: {error}</p>
          <button onClick={() => window.location.reload()} className="btn btn-pagar">
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="talleres-container">
      <h1 className="titulo-pagina">Mis Reservas</h1>
      
      {/* Filtros y búsqueda */}
      <div className="filtros-container">
        <div className="search-box">
          <input
            type="text"
            placeholder="Buscar por nombre de taller..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="filtro-select"
          />
          <i className="fas fa-search"></i>
        </div>
        
        <div className="filter-buttons">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="filtro-select"
            disabled={isLoading}
          >
            <option value="todas">Todas las reservas</option>
            <option value="activas">Activas</option>
            <option value="pasadas">Pasadas</option>
            <option value="canceladas">Canceladas</option>
          </select>
        </div>
      </div>
      
      {/* Listado de reservas */}
      <div className="talleres-grid">
        {isLoading ? (
          [...Array(3)].map((_, index) => <ReservaSkeleton key={index} />)
        ) : filteredReservas.length === 0 ? (
          <div className="sin-talleres">
            <p>No tienes reservas {filter === 'todas' ? '' : ` ${filter}`}.</p>
            <Link to="/talleres" className="btn btn-pagar">Explorar talleres</Link>
          </div>
        ) : (
          filteredReservas.map(reserva => (
            <div 
              key={reserva.id} 
              className="taller-card reserva-card"
            >
              <h2>{reserva.nombre}</h2>
              <p><strong>Categoría:</strong> {reserva.categoria}</p>
              <p><strong>Fecha:</strong> {reserva.fecha} a las {reserva.hora}</p>
              
              <div className="reserva-status">
                <span className={`status-badge ${reserva.estadoPago.toLowerCase()}`}>
                  {reserva.estadoPago}
                </span>
                <span className={`status-badge ${reserva.estadoReserva.toLowerCase()}`}>
                  {reserva.estadoReserva}
                </span>
              </div>
              
              <p><strong>Precio:</strong> Q{reserva.precio.toFixed(2)}</p>
              <button 
                className="btn btn-pagar"
                onClick={() => handleVerDetalle(reserva)}
              >
                Ver detalles
              </button>
            </div>
          ))
        )}
      </div>

      {/* Modal de detalles */}
      {modalAbierto && (
        <DetalleReservaModal 
          reserva={reservaSeleccionada} 
          onClose={() => setModalAbierto(false)} 
        />
      )}
    </div>
  );
};

export default Reservas;