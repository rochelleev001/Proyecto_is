const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Mock data para talleres
const talleres = [
  { 
    id: 1, 
    nombre: 'Taller de Pizza Italiana', 
    instructor: 'Chef Mario', 
    precio: 50, 
    duracion: '2 horas',
    descripcion: 'Aprende a hacer auténtica pizza italiana desde cero',
    imagen: '/img/pizza.jpg'
  },
  { 
    id: 2, 
    nombre: 'Taller de Sushi Japonés', 
    instructor: 'Chef Akio', 
    precio: 80, 
    duracion: '3 horas',
    descripcion: 'Domina el arte del sushi tradicional japonés',
    imagen: '/img/sushi.jpg'
  },
  { 
    id: 3, 
    nombre: 'Taller de Postres Franceses', 
    instructor: 'Chef Pierre', 
    precio: 60, 
    duracion: '2.5 horas',
    descripcion: 'Crema pastelera, macarons y éclairs profesionales',
    imagen: '/img/postres.jpg'
  }
];

// Routes - Simulan tu backend real
app.post('/api/auth/login', (req, res) => {
  console.log('🔐 Login attempt:', req.body.email);
  res.json({ 
    success: true, 
    token: 'mock-jwt-token-12345', 
    user: { 
      id: 1, 
      name: 'Rochelle Vargas', 
      email: req.body.email 
    }
  });
});

app.post('/api/auth/register', (req, res) => {
  console.log('👤 Register attempt:', req.body.name, req.body.email);
  res.json({ 
    success: true, 
    message: 'Usuario registrado exitosamente',
    user: { 
      id: Date.now(), 
      name: req.body.name, 
      email: req.body.email 
    }
  });
});

app.get('/api/talleres', (req, res) => {
  console.log('📚 Fetching talleres');
  res.json(talleres);
});

app.get('/api/talleres/:id', (req, res) => {
  const taller = talleres.find(t => t.id === parseInt(req.params.id));
  if (taller) {
    res.json(taller);
  } else {
    res.status(404).json({ error: 'Taller no encontrado' });
  }
});

app.post('/api/reservas', (req, res) => {
  console.log('📅 Reserva attempt - Taller:', req.body.tallerId, 'Usuario:', req.body.usuarioId);
  res.json({ 
    success: true, 
    reservaId: Date.now(),
    message: 'Reserva creada exitosamente',
    fecha: new Date().toISOString()
  });
});

app.get('/api/reservas/usuario/:userId', (req, res) => {
  console.log('📋 Fetching reservas for user:', req.params.userId);
  res.json([
    { id: 1, taller: talleres[0], fecha: '2025-11-15', estado: 'confirmada' },
    { id: 2, taller: talleres[1], fecha: '2025-11-20', estado: 'pendiente' }
  ]);
});

// Iniciar servidor
const PORT = 4000;
app.listen(PORT, () => {
  console.log('🚀 Backend Mock ejecutándose en http://localhost:4000');
  console.log('📚 Endpoints disponibles:');
  console.log('   POST /api/auth/login');
  console.log('   POST /api/auth/register'); 
  console.log('   GET  /api/talleres');
  console.log('   GET  /api/talleres/:id');
  console.log('   POST /api/reservas');
  console.log('   GET  /api/reservas/usuario/:userId');
  console.log('');
  console.log('💡 Ahora puedes ejecutar tus tests de Playwright!');
});